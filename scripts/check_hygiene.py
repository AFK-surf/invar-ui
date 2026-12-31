"""Check publishable files and commit messages for private infrastructure."""
import argparse
import os
from pathlib import Path
import re
import subprocess

private = re.compile(
    r"/(?:Users|home)/[A-Za-z0-9_.-]+/|file[:]//|\.agents?/skills/|"
    r"-----BEGIN [A-Z ]*PRIVATE KEY-----|"
    r"\b(?:ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}|"
    r"\b(?:sk|rk)_live_[A-Za-z0-9]{16,}|"
    r"\b(?:10\.\d{1,3}|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b",
    re.I | re.A,
)
trailer = re.compile(r"^(?:co-authored-by|generated-by|assisted-by|signed-off-by:.*\[bot\])\s*:?", re.I | re.M | re.A)


email = re.compile(r"(?<![\w.+%-])[\w.+%-]+@([\w.-]+\.[a-z]{2,})\b", re.I | re.A)
internal_host = re.compile(
    r"(?<![a-z0-9-])(?:[a-z0-9]+-)+(?:office|pool|studio|host)-[a-z0-9-]+\b|"
    r"(?<![a-z0-9.-])[a-z0-9.-]+\.(?:internal|corp|lan|local)\b(?![.-][a-z0-9-])", re.I | re.A
)

# Historical tip of AFK-surf/invar-mobile merged into this monorepo. Only ancestors of this commit may carry the
# historical pre-Lucide open-source stub (`"open"`) in `packages/mobile_icon_pack/src/pack.pion`; all non-ancestors
# (including every PR commit under GitHub's refs/pull/N/merge) and index/HEAD strictly require `"lucide"`.
LEGACY_MOBILE_TIP = "49e020e958bc29ab90542dc712bd0abc6afeb4ca"

# GitHub adds co-authors when squashing. Reject agent authors before merging and allow only human
# GitHub noreply addresses in the trailers GitHub adds to the history.
AGENT_DOMAINS = ("@anthropic.com",)
GITHUB_COMMITTER = "noreply" + "@github.com"
GITHUB_COAUTHOR = re.compile(
    r"Co-authored-by:\s+[^<>\s][^<>]*<\d+\+[a-z0-9-]+@users\.noreply\.github\.com>\s*", re.I | re.A
)
AGENT_NAME = re.compile(r"\[bot\]|claude|codex|copilot|gemini|anthropic|openai", re.I | re.A)
# The agent trailer in #496 is already on `main`. Its message cannot change.
LANDED_WITH_TRAILER = {"552e8f7091e76944621d0dfef17b8de74d21f8f3"}


def has_disallowed_trailer(message, *, allow_github_squash_human=False):
    if not allow_github_squash_human:
        return bool(trailer.search(message))
    return any(
        not GITHUB_COAUTHOR.fullmatch(line) or AGENT_NAME.search(line)
        for line in message.split("\n") if trailer.match(line)
    )


_PRIVATE_NON_IP_MARKERS = (
    "/users/", "/home/", "file:" + "//", ".agent" + "/skills/", ".agents" + "/skills/",
    "private key-----", "ghp_", "gho_", "ghs_", "github_pat_", "sk_live_", "rk_live_",
)
_PRIVATE_IP_RE = re.compile(
    r"\b(?:10\.\d{1,3}|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b",
    re.A,
)
_HOST_MARKERS = ("-office-", "-pool-", "-studio-", "-host-", ".internal", ".corp", ".lan", ".local")


def private_reference(line):
    low = line.lower()
    if any(m in low for m in _PRIVATE_NON_IP_MARKERS) and private.search(line):
        return True
    if ("10." in line or "192.168." in line or "172." in line) and _PRIVATE_IP_RE.search(line):
        return True
    if any(m in low for m in _HOST_MARKERS) and internal_host.search(line):
        return True
    if "@" in line:
        for domain in email.findall(line):
            if domain.lower() not in {"example.com", "example.org", "example.net", "users.noreply.github.com"}:
                return True
    terms = os.getenv("HYGIENE_PRIVATE_TERMS", "").split()
    if terms:
        return any(token.lower() in low for token in terms)
    return False


DESKTOP_ICON_PACK_FILES = (
    "packages/desktop_icon_pack/src/data_lucide.pion",
    "packages/desktop_icon_pack/src/pack.pion",
)
DESKTOP_EXTRA_ICON_PACK_FILES = (
    "packages/desktop_icon_pack/src/pack.pion",
    "packages/desktop_icon_pack/src/data_tabler.pion",
    "packages/desktop_icon_pack/src/data_phosphor.pion",
    "packages/desktop_icon_pack/src/data_remix.pion",
)
MOBILE_ICON_PACK = "packages/mobile_icon_pack/src/pack.pion"

# (the name the pack's one `pack_name()` declaration returns, read with comments taken out so a comment naming a pack
# or holding a declaration never counts)
PACK_NAME = re.compile(rb'^pub\s+fn\s+pack_name\s*\(\s*\)\s*->\s*String\s*\{\s*"([^"]+)"\s*\}', re.M)
COMMENT = re.compile(rb'/\*.*?\*/|//[^\n]*', re.S)


def pack_name(source):
    matches = PACK_NAME.findall(COMMENT.sub(b"", source))
    return matches[0] if len(matches) == 1 else None


def git(*args):
    return subprocess.check_output(["git", *args])


def batch_cat_blobs(specs):
    """Fetch many `<rev>:<path>` blobs in a single `git cat-file --batch` invocation.

    Returns dict mapping spec -> bytes (for existing blobs only).
    """
    if not specs:
        return {}
    proc = subprocess.Popen(
        ["git", "cat-file", "--batch"],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
    )
    payload = ("\n".join(specs) + "\n").encode("utf-8")
    out, _ = proc.communicate(payload)
    if proc.returncode != 0:
        raise RuntimeError(f"git cat-file --batch failed (rc={proc.returncode})")

    blobs = {}
    pos = 0
    n = len(out)
    for spec in specs:
        nl = out.find(b"\n", pos)
        if nl == -1:
            break
        header = out[pos:nl].decode("utf-8", errors="replace")
        pos = nl + 1
        if header.endswith(" missing") or header.endswith(" ambiguous"):
            continue
        parts = header.split()
        if len(parts) < 3:
            continue
        obj_type, size = parts[1], int(parts[2])
        content = out[pos : pos + size]
        pos += size
        if pos < n and out[pos : pos + 1] == b"\n":
            pos += 1
        if obj_type == "blob":
            blobs[spec] = content
    return blobs


def fetch_missing_blobs(revision, paths):
    """Bring what a clone without blobs lacks of `paths` over `revision` in one go: git would ask for each on its own."""
    raw = git("log", "--full-history", "-m", "--raw", "--no-renames", "--no-abbrev", "--format=", revision, "--", *paths)
    names = sorted({line.split()[3] for line in raw.splitlines() if line.startswith(b":")} - {b"0" * 40})
    known = subprocess.run(
        ["git", "cat-file", "--batch-check"],
        input=b"".join(n + b"\n" for n in names),
        env={**os.environ, "GIT_NO_LAZY_FETCH": "1"},
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
    ).stdout
    missing = b"".join(line.split()[0] + b"\n" for line in known.splitlines() if line.endswith(b" missing"))
    if missing:
        # (what does not come this way is asked for as it is read, as ever)
        subprocess.run(
            ["git", "-c", "fetch.negotiationAlgorithm=noop", "fetch", "origin", "--quiet", "--no-tags",
             "--no-write-fetch-head", "--recurse-submodules=no", "--filter=blob:none", "--stdin"],
            input=missing,
        )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--commits", metavar="BASE")
    parser.add_argument(
        "--legacy-mobile-tip",
        metavar="SHA",
        default=LEGACY_MOBILE_TIP,
        help="Commit whose ancestors are allowed to carry the historical pre-Lucide mobile 'open' stub.",
    )
    args = parser.parse_args()
    failed = False
    for name in git("ls-files", "-co", "--exclude-standard", "-z").split(b"\0"):
        if not name:
            continue
        path = Path(name.decode())
        if private_reference(str(path)):
            print(f"{path}: private path")
            failed = True
        if path.is_file():
            text = path.read_text(errors="replace")
            if private_reference(text):
                for i, line in enumerate(text.splitlines(), 1):
                    if private_reference(line):
                        print(f"{path}:{i}: private reference")
                        failed = True

    commits = []
    head_sha = ""
    legacy_ancestors = set()
    if subprocess.run(["git", "rev-parse", "--verify", "--quiet", "HEAD"], stdout=subprocess.DEVNULL).returncode == 0:
        revision = f"{args.commits}..HEAD" if args.commits else "HEAD"
        head_sha = git("rev-parse", "HEAD").decode().strip()

        # Fetch all commit SHAs and messages in a single git log invocation.
        log_out = git("log", "--format=%H%x1f%ae%x1f%ce%x1f%B%x1e", revision).decode("utf-8", errors="replace")
        for rec in log_out.split("\x1e"):
            rec = rec.lstrip("\n")
            if not rec or "\x1f" not in rec:
                continue
            sha, author, committer, message = rec.split("\x1f", 3)
            sha = sha.strip()
            if not sha:
                continue
            commits.append(sha)
            if args.commits and author.strip().lower().endswith(AGENT_DOMAINS):
                print(f"{sha}: authored by an agent; amend it with your own name (git commit --amend --reset-author)")
                failed = True
            if args.commits is None and sha in LANDED_WITH_TRAILER:
                continue
            github_squash = args.commits is None and committer.strip().lower() == GITHUB_COMMITTER
            if private_reference(message) or has_disallowed_trailer(message, allow_github_squash_human=github_squash):
                print(f"{sha}: private reference or disallowed trailer")
                failed = True

        if args.commits and args.legacy_mobile_tip:
            tip_check = subprocess.run(
                ["git", "cat-file", "-e", f"{args.legacy_mobile_tip}^{{commit}}"],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            if tip_check.returncode == 0:
                legacy_ancestors = set(git("rev-list", args.legacy_mobile_tip).decode().splitlines())

    # Batch-fetch all icon pack blobs across index and commits in a single git cat-file --batch call.
    all_pack_paths = list(dict.fromkeys((*DESKTOP_ICON_PACK_FILES, *DESKTOP_EXTRA_ICON_PACK_FILES, MOBILE_ICON_PACK)))
    revs = [""] + commits
    specs = [f"{where}:{p}" for where in revs for p in all_pack_paths]
    if commits:
        fetch_missing_blobs(revision, all_pack_paths)
    blobs = batch_cat_blobs(specs)

    for where in revs:
        found = None
        for icon_pack in DESKTOP_ICON_PACK_FILES:
            content = blobs.get(f"{where}:{icon_pack}")
            if content is not None:
                found = (icon_pack, content)
                break
        if found is not None:
            icon_pack, stdout = found
            name = pack_name(stdout)
            if name not in (b"lucide",) or b"iconists" in stdout.lower():
                print(f"{icon_pack} ({where or 'index'}): not the committed Lucide icon pack")
                failed = True
        for extra in DESKTOP_EXTRA_ICON_PACK_FILES:
            content = blobs.get(f"{where}:{extra}")
            if content is not None and b"iconists" in content.lower():
                print(f"{extra} ({where or 'index'}): licensed icon reference not allowed in committed pack")
                failed = True

        # Mobile icon pack:
        #   - Index and HEAD always strictly require "lucide".
        #   - Under `--commits BASE`, only exact ancestors of the merged invar-mobile tip may hold the historical
        #     "open" stub; every other commit in BASE..HEAD (including PR commits under refs/pull/N/merge) strictly
        #     requires "lucide".
        #   - Without `--commits` (full-history scan), pre-HEAD commits may hold "open".
        #   - "iconists" is forbidden across all history with zero exceptions.
        mcontent = blobs.get(f"{where}:{MOBILE_ICON_PACK}")
        if mcontent is not None:
            mname = pack_name(mcontent)
            if where == "" or where == head_sha:
                allowed = (b"lucide",)
            elif args.commits:
                allowed = (b"lucide", b"open") if where in legacy_ancestors else (b"lucide",)
            else:
                allowed = (b"lucide", b"open")
            if mname not in allowed or b"iconists" in mcontent.lower():
                print(
                    f"{MOBILE_ICON_PACK} ({where or 'index'}): not the committed Lucide icon pack; "
                    f"INVAR_MOBILE_ICONS=lucide bash scripts/deps_mobile_icons.sh"
                )
                failed = True

    if not failed:
        print("Repository hygiene passed.")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
