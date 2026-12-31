"""Validate Pion's workspace and Playground test selection, the snapshot main saves and what main takes from a pull request."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time


def digest(path):
    try:
        raw = path.read_bytes()
        snap = json.loads(raw)
    except (OSError, ValueError, RecursionError):
        return None
    if (isinstance(snap, dict) and snap.get("format") == "reach-snap-v2"
            and snap.get("verified") is True and snap.get("packages")):
        return hashlib.sha256(raw).hexdigest()
    return None


def baseline(root, prefix, key):
    path = root / "pion-reach.json"
    match = re.fullmatch(re.escape(prefix) + r"[0-9a-f]{40}-([0-9a-f]{64})", key)
    if match and digest(path) == match[1]:
        return path
    if key:
        print("[gates] unusable test snapshot, running every candidate", file=sys.stderr)
    # An empty answer tells gates.sh to pass a missing path in its fresh temporary directory.
    return ""


def report(result):
    selection = result["selection"]
    if selection["mode"] != "affected":
        raise SystemExit("Unexpected test selection")
    candidates = selected = 0
    for p in selection["packages"]:
        reasons = p["reasons"]
        if (any(type(n) is not int or n < 0 for n in
                (p["selected"], p["skipped"], p["candidates"], reasons["changed"], reasons["added"], reasons["fallback"]))
                or p["selected"] + p["skipped"] != p["candidates"]
                or reasons["changed"] + reasons["added"] + reasons["fallback"] != p["selected"]
                or (p["fallback_reason"] and p["skipped"])):
            raise SystemExit("Inconsistent test selection")
        candidates += p["candidates"]
        selected += p["selected"]
        print(f'  {p["package"]}: selected={p["selected"]}/{p["candidates"]} skipped={p["skipped"]} '
              f'changed={reasons["changed"]} added={reasons["added"]} fallback={p["fallback_reason"] or "none"}')
    if not candidates or selected != result["total"] or len(result["tests"]) != selected:
        raise SystemExit("Inconsistent workspace test count")
    print(f"  selected={selected}/{candidates} skipped={candidates - selected} (unchanged)")


def publish(root, result):
    candidate = root / "pion-reach-next.json"
    sha = digest(candidate)
    if not sha or result.get("isolated_reruns", 0) != 0:
        print("[gates] no clean, verified test snapshot to save")
        return
    candidate.replace(root / "pion-reach.json")
    with open(os.environ["GITHUB_OUTPUT"], "a") as out:
        print(f"reach={sha}", file=out)


def passed_as_now(now, snaps):
    """Of the tests as they stand (`now`, a snapshot no run verified), those one of `snaps` saw pass by that very
    fingerprint: what main need not run again. A package is of one environment and pure-init digest, so of the pair most
    of them passed in, the first of `snaps` where two are even; Pion runs all of it where that is not this run's."""
    packages = []
    for package in now["packages"]:
        want = {t["name"]: t["fp"] for t in package["tests"]}
        passed = {}
        for snap in snaps:
            for theirs in snap["packages"]:
                if theirs["stable_id"] == package["stable_id"]:
                    key = (theirs["env_fp"], theirs["pure_inits_fp"])
                    passed.setdefault(key, {}).update(
                        (t["name"], t["fp"]) for t in theirs["tests"] if want.get(t["name"]) == t["fp"])
        (env, pure_inits), tests = max(passed.items(), key=lambda of: len(of[1]), default=(("", ""), {}))
        if tests:
            packages.append(dict(
                package,
                env_fp=env,
                pure_inits_fp=pure_inits,
                tests=[dict(name=n, fp=fp) for n, fp in tests.items()],
            ))
    return dict(now, verified=True, packages=packages)


def asker(seconds):
    """`gh` with so many seconds for all it is asked: main's job has its tests to run after it."""
    end = time.monotonic() + seconds

    def ask(*args):
        left = end - time.monotonic()
        if left <= 0:
            raise subprocess.TimeoutExpired(["gh", *args], seconds)
        return subprocess.run(["gh", *args], check=True, capture_output=True, text=True, timeout=min(left, 8)).stdout
    return ask


def merged_since(sha, root="."):
    """What main got since `sha`, a merge as one commit, newest first, ten at most; its last alone with no `sha`."""
    span = ["-n", "10", f"{sha}..HEAD"] if sha else ["-n", "1", "HEAD"]
    return subprocess.run(["git", "rev-list", "--first-parent", *span], cwd=root, check=True, capture_output=True,
                          text=True, timeout=8).stdout.split()


def pull_heads(repo, commit, ask):
    """The last commit of the pull request, a branch of this repository, that `commit` merged into main."""
    for pull in json.loads(ask("api", f"repos/{repo}/commits/{commit}/pulls")):
        source = pull["head"]["repo"]
        if (pull["merged_at"] and pull["merge_commit_sha"] == commit and pull["base"]["ref"] == "main"
                and source and source["id"] == pull["base"]["repo"]["id"]):
            yield pull["head"]["sha"]


# The step of both workflows that keeps a clean run's snapshot, by the name its record has.
KEEPS = "Keep the snapshot of this run for main"


def kept_one(repo, run, attempt, ask):
    """Whether that attempt of the run kept its snapshot, which it does only once every test in it has passed."""
    jobs = json.loads(ask("api", f"repos/{repo}/actions/runs/{run}/attempts/{attempt}/jobs"))["jobs"]
    return any(step["name"] == KEEPS and step["conclusion"] == "success" for job in jobs for step in job["steps"])


def snapshot_of(root, repo, name, head, workflow, ask):
    """The snapshot that a green run of `workflow` on `head`, of this repository's own pull request, kept as `name`, or None.

    Of a run started again each attempt must have kept one, the last too: that one is green as well where a test passed only
    when run once more by itself, and the snapshot found may be an earlier attempt's.
    """
    for artifact in json.loads(ask("api", f"repos/{repo}/actions/artifacts?name={name}&per_page=10"))["artifacts"]:
        origin = artifact["workflow_run"]
        # A fork's run keeps its artifacts here too.
        if (artifact["name"] != name or artifact["expired"] or origin["head_sha"] != head
                or origin["head_repository_id"] != origin["repository_id"]):
            continue
        run = json.loads(ask("api", f"repos/{repo}/actions/runs/{origin['id']}"))
        if (run["event"], run["status"], run["conclusion"], run["path"]) != ("pull_request", "completed", "success", workflow):
            continue
        attempts = run["run_attempt"]
        if type(attempts) is not int or attempts < 1:
            continue
        if attempts != 1 and not all(kept_one(repo, origin["id"], attempt, ask) for attempt in range(1, attempts + 1)):
            continue
        with tempfile.TemporaryDirectory(dir=root) as into:
            ask("run", "download", str(origin["id"]), "--repo", repo, "--name", name, "--dir", into)
            path = Path(into) / "pion-reach.json"
            if digest(path):
                print(f"[gates] a pull request's run {origin['id']} is looked at beside main's own")
                return json.loads(path.read_text())
    return None


def tested(root, repo, prefix, key, name, workflow, ask, since=merged_since):
    """Make main's baseline of what passed as it is now, in its own snapshot or in a run of a pull request merged since,
    and answer the baseline's key; None where no pull request adds to main's own, which then stands as it was.

    None of it is trusted halfway: what is missing or unlike what it should be only leaves main more tests to run.
    """
    path = baseline(root, prefix, key)
    ours = [json.loads(path.read_text())] if path else []
    theirs = []
    made = None
    try:
        now = json.loads((root / "pion-reach-now.json").read_text())
        commits = since(key[len(prefix):][:40] if path else "")
        for commit in commits:
            for head in pull_heads(repo, commit, ask):
                snap = snapshot_of(root, repo, name + head, head, workflow, ask)
                if snap:
                    theirs.append(snap)
                    # Main's own last: a runner or a pin newer than it is the pull requests' already.
                    made = passed_as_now(now, theirs + ours)
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as error:
        print(f"[gates] could not ask what every pull request ran: {type(error).__name__}")
    if not made or not made["packages"]:
        print("[gates] no pull request's run adds to it: main compares with its own snapshot")
        return None
    path = root / "pion-reach.json"
    path.write_text(json.dumps(made))
    return f"{prefix}{commits[0]}-{digest(path)}"


if __name__ == "__main__":
    args = Path(os.environ["RUNNER_TEMP"]), os.environ["REACH_PREFIX"], os.environ.get("REACH_KEY", "")
    if sys.argv[1:] == ["--tested"]:
        root, prefix, key = args
        repo = os.environ["GITHUB_REPOSITORY"]
        # This run's own workflow, `.github/workflows/...`: what passed in another is of another machine.
        workflow = os.environ["GITHUB_WORKFLOW_REF"].split("@")[0].removeprefix(repo + "/")
        key = tested(root, repo, prefix, key, os.environ["TESTED_PREFIX"], workflow, asker(20))
        if key:
            with open(os.environ["GITHUB_OUTPUT"], "a") as out:
                print(f"key={key}", file=out)
        sys.exit()
    print(baseline(*args))
