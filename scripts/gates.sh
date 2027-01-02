#!/usr/bin/env bash
# The one list of gates for invar-ui (Desktop + Mobile + Playground), run before every commit and by CI.
#
# usage: bash scripts/gates.sh [--commits BASE] [--native-only] [--scope all|desktop|mobile|playground] [--changed-from BASE] [--print-scope]
#   --commits BASE       also look over the commits since BASE (scripts/check_hygiene.py --commits), and that no icon BASE has lost its name.
#   --native-only        only what the full run on Linux leaves out: the native checks and the playground's own tests. The
#                        macOS job runs this, so that each test runs in CI once: on main, and on a pull request that
#                        changes the playground, scripts, .github or a pion.toml / pion.lock (.github/workflows/macos.yml).
#   --scope SCOPE        limit compiler checks/tests to all (default), desktop, mobile, or playground; all Python
#                        static gates and selftests always run in full (non-native-only mode).
#   --changed-from BASE  derive the minimal safe scope from `git diff --name-only --no-renames BASE...HEAD` (fail-open to all).
#   --print-scope        print the resolved scope and exit 0 (useful for testing scope derivation).
#
# The playground's own tests run on macOS alone, whatever the scope (every scope is something it shows). Elsewhere they are
# said to be skipped. `--only-pkg`: what the playground depends on is tested on its own (in CI by the Linux job: those tests ask the
# system for nothing, a Tester playing its host, and are the same on every machine). A pull request that changes
# components and not the playground has them run by nobody but you: run this on macOS before pushing it.
set -euo pipefail
cd "$(dirname "$0")/.."

# On main, CI saves the compiled objects between these two steps, and looks at what passed in the merged pull requests.
# The first step runs all checks and builds the tests. Only the second runs them, and beside them the guide, where it is
# run whole (task_guide). With --native-only: the macOS job's.
ci_phase=""
native_only=0
scope=""
changed_from=""
print_scope=0
hygiene=()

while [ "$#" -gt 0 ]; do
  case "$1" in
    --ci-prepare|--ci-test) ci_phase="$1"; shift ;;
    --native-only) native_only=1; shift ;;
    --print-scope) print_scope=1; shift ;;
    --commits)
      [ "$#" -ge 2 ] || { echo "gates.sh: --commits needs a base" >&2; exit 2; }
      hygiene+=(--commits "$2"); shift 2 ;;
    --commits=*) hygiene+=("$1"); shift ;;
    --scope)
      [ "$#" -ge 2 ] || { echo "gates.sh: --scope needs a value" >&2; exit 2; }
      scope="$2"; shift 2 ;;
    --scope=*) scope="${1#--scope=}"; shift ;;
    --changed-from)
      [ "$#" -ge 2 ] || { echo "gates.sh: --changed-from needs a base" >&2; exit 2; }
      changed_from="$2"; shift 2 ;;
    --changed-from=*) changed_from="${1#--changed-from=}"; shift ;;
    *) echo "gates.sh: unknown argument $1" >&2; exit 2 ;;
  esac
done

if [ "$native_only" = 1 ] && [ "${#hygiene[@]}" -gt 0 ]; then
  echo "gates.sh: --commits is a script gate, not run with --native-only" >&2
  exit 2
fi

if [ -n "$scope" ]; then
  case "$scope" in
    all|desktop|mobile|playground) ;;
    *) echo "gates.sh: invalid --scope '$scope' (expected all|desktop|mobile|playground)" >&2; exit 2 ;;
  esac
fi

derive_scope() {
  local base="$1"
  local files
  if ! files="$(git diff --name-only --no-renames "${base}...HEAD" 2>/dev/null)"; then
    echo "all"
    return
  fi
  if [ -z "$files" ]; then
    echo "all"
    return
  fi
  local has_desktop=0 has_mobile=0 has_playground=0 force_all=0
  while IFS= read -r f; do
    [ -n "$f" ] || continue
    case "$f" in
      packages/desktop_*|website|website/*|skills/invar-desktop|skills/invar-desktop/*|skills/invar-icons|skills/invar-icons/*|docs/desktop|docs/desktop/*)
        has_desktop=1 ;;
      packages/mobile_*|skills/invar-mobile|skills/invar-mobile/*|docs/mobile|docs/mobile/*)
        has_mobile=1 ;;
      # (the guide and `ui.py` are held by `task_guide`, whatever the scope: any that looks over the workspace will do)
      packages/invar_guide|packages/invar_guide/*|skills/invar-ui|skills/invar-ui/*)
        has_desktop=1 ;;
      packages/playground|packages/playground/*|packages/playground_window|packages/playground_window/*)
        has_playground=1 ;;
      *)
        force_all=1 ;;
    esac
  done <<< "$files"
  if [ "$force_all" = 1 ]; then
    echo "all"
  elif [ "$has_desktop" = 1 ] && [ "$has_mobile" = 1 ]; then
    echo "all"
  elif [ "$has_desktop" = 1 ]; then
    echo "desktop"
  elif [ "$has_mobile" = 1 ]; then
    echo "mobile"
  elif [ "$has_playground" = 1 ]; then
    echo "playground"
  else
    echo "all"
  fi
}

if [ -z "$scope" ]; then
  if [ -n "$changed_from" ]; then
    scope="$(derive_scope "$changed_from")"
    if [ "$print_scope" = 0 ]; then
      echo "[gates] derived scope from ${changed_from}...HEAD: ${scope}"
    fi
  else
    scope="all"
  fi
fi

if [ "$print_scope" = 1 ]; then
  echo "$scope"
  exit 0
fi

compiler="${PIONC:-pionc}"
TOTAL_START="$(date +%s)"
tmpdir="$(mktemp -d)"
trap 'rm -rf "$tmpdir"' EXIT

# Of the frames a motion paints alone, Invar's Tester builds again whole and compares the first, every such one after it and
# the last: here and nowhere else, so a run on a machine and in CI is the same. INVAR_LOOKS_EVERY=1 compares every frame.
looks_every="${INVAR_LOOKS_EVERY:-4}"

gate() {
  if [ "$1" = test ]; then
    shift
    set -- test -D "INVAR_LOOKS_EVERY=$looks_every" "$@"
  fi
  local out
  out="$(mktemp)"
  local rc=0
  local only_pkg=0
  local arg
  for arg in "$@"; do
    if [ "$arg" = "--only-pkg" ]; then
      only_pkg=1
    fi
  done
  local reach=off
  if [ "$1" = test ] && { [ "$only_pkg" = 0 ] || [ "$native_only" = 1 ]; } && [ -n "${REACH_PREFIX:-}" ] && [ -n "${RUNNER_TEMP:-}" ]; then
    local base
    base="$(python3 -B scripts/ci_reach.py)"
    set -- "$@" --affected-from "${base:-$tmpdir/missing}"
    reach=read
    # REACH_FOR_MAIN: ci.yml and macos.yml say it of a pull request of this repository to main, which looks at what
    # passed in it, whatever its scope. Main's own snapshot is of the whole workspace.
    if [ "${REACH_FOR_MAIN:-}" = true ] ||
        { [ "$scope" = all ] && [ "${GITHUB_EVENT_NAME:-}" = push ] && [ "${GITHUB_REF:-}" = refs/heads/main ]; }; then
      reach=write
      set -- "$@" --write-reach "$RUNNER_TEMP/pion-reach-next.json"
    fi
  fi
  echo "+ pionc $*"
  "$compiler" "$@" > "$out" || rc=$?
  local py_rc=0
  python3 -B - "$1" "$out" "$rc" "$only_pkg" "$reach" <<'PY' || py_rc=$?
import json
import os
from pathlib import Path
import re
import sys
with open(sys.argv[2]) as stream:
    raw = stream.read()
try:
    result = json.loads(raw)
except ValueError:
    sys.exit("Compiler gate printed no JSON:\n" + raw[-4000:])
printed = False
for d in result.get("diagnostics", []):
    printed = True
    print(f"  {d.get('file', '')}:{d.get('line')}: {d.get('code')} {d.get('message', '')[:400]}")
for t in result.get("tests", []):
    if not t.get("ok"):
        printed = True
        print(f"  FAIL {t.get('name')}\n{t.get('output', '')[:3000]}")
for key in ("error", "message", "stderr"):
    val = result.get(key)
    if val:
        printed = True
        print(f"  {key}: {str(val)[:3000]}")
rc = int(sys.argv[3])
if result.get("ok") is not True or rc != 0:
    if not printed:
        print(raw[-4000:])
    sys.exit(f"Compiler gate failed (exit={rc}, ok={result.get('ok')})")
with open("pion.toml") as manifest:
    invar_revs = set(re.findall(r'AFK-surf/invar\.git",\s*rev\s*=\s*"([0-9a-f]{40})"', manifest.read()))
if len(invar_revs) != 1:
    sys.exit(f"Expected one pinned AFK-surf/invar rev in pion.toml, found {sorted(invar_revs)}")
invar_rev12 = next(iter(invar_revs))[:12]
# The pinned Invar facades import their namesakes from pion-packages.
facade_revisions = {"dmath": "0b95a828c11f", "utf16": "c0d083591233"}
for warning in result.get("warnings", []):
    if warning.get("code") != "W_DUPLICATE_PACKAGE":
        continue
    package = warning.get("package")
    if package not in facade_revisions:
        sys.exit(f"Unexpected duplicate package {package}")
    expected = [
        f"git https://github.com/AFK-surf/invar.git@{invar_rev12} (subdir packages/{package})",
        f"git https://github.com/AFK-surf/pion-packages.git@{facade_revisions[package]} (subdir packages/{package})",
    ]
    if sorted(warning.get("sources", [])) != sorted(expected):
        sys.exit(f"Unexpected duplicate sources for {package}")
if sys.argv[1] == "test":
    print("  tests " + " ".join(f"{key}={result.get(key)}" for key in ("passed", "failed", "deps_skipped", "total")))
timings = result.get("timings")
if timings:
    # (where a run's time goes: the build, the run, and the tests that take the most of it)
    print(f"  build {timings['build_ms'] / 1000:.1f}s, run {timings['run_ms'] / 1000:.1f}s, tests {timings['tests_us'] / 1e6:.1f}s in all")
    for p in sorted(timings.get("packages", []), key=lambda p: -p["tests_us"])[:4]:
        print(f"  {p['tests_us'] / 1e6:6.1f}s {p['package']} ({p['tests']} tests)")
    for t in sorted(result.get("tests", []), key=lambda t: -t.get("duration_us", 0))[:20]:
        print(f"  {t.get('duration_us', 0) / 1e6:6.2f}s {t.get('pkg')}: {t.get('name', '')[:120]}")
only_pkg = len(sys.argv) > 4 and sys.argv[4] == "1"
if sys.argv[5] != "off":
    from scripts import ci_reach
    ci_reach.report(result)
elif sys.argv[1] == "test" and not result.get("total"):
    sys.exit("No test was run")
if sys.argv[1] == "test" and (result.get("failed") != 0 or (not only_pkg and result.get("deps_skipped") != 0) or result.get("passed") != result.get("total")):
    sys.exit("Workspace has failing or skipped tests")
if sys.argv[5] == "write":
    ci_reach.publish(Path(os.environ["RUNNER_TEMP"]), result)
PY
  rm -f "$out"
  return "$py_rc"
}

P_PIDS=()
P_LOGS=()
P_NAMES=()

spawn_task() {
  local name="$1"
  shift
  local log="$tmpdir/task_${#P_PIDS[@]}.log"
  (
    # Leave the workspace build and tests at normal priority. In a Bash subshell
    # $$ is still the parent, so ask a child for this shell's PID even on Bash 3.2.
    if [ "$native_only" = 0 ]; then
      sh -c 'exec renice -n 5 -p "$PPID"' > /dev/null 2>&1 || true
    fi
    "$@"
  ) > "$log" 2>&1 &
  P_PIDS+=("$!")
  P_LOGS+=("$log")
  P_NAMES+=("$name")
}

wait_tasks() {
  local failed=0
  local i
  for i in "${!P_PIDS[@]}"; do
    local rc=0
    wait "${P_PIDS[$i]}" || rc=$?
    if [ -s "${P_LOGS[$i]}" ]; then
      cat "${P_LOGS[$i]}"
    fi
    if [ "$rc" -ne 0 ]; then
      echo "[gates] FAILED task: ${P_NAMES[$i]} (exit=$rc)" >&2
      failed=1
    fi
  done
  P_PIDS=()
  P_LOGS=()
  P_NAMES=()
  if [ "$failed" -ne 0 ]; then
    exit 1
  fi
}

check_glass_and_blur() {
  if grep -rn --include='*.pion' -E 'import "lg"|import "glass"' packages/; then
    echo "lg or glass package imported by the library" >&2
    return 1
  fi
  if grep -rn --include='*.pion' -E 'Glass::|\.glass\(' packages/mobile_* | grep -v '^packages/mobile_ui/src/a_liquid_glass\.pion:'; then
    echo "glass drawn outside packages/mobile_ui/src/a_liquid_glass.pion" >&2
    return 1
  fi
  if grep -rn --include='*.pion' -E '\.blur\(' packages/mobile_* | grep -v -E '_test\.pion:|^packages/mobile_ui/src/(a_backdrop_blur|a_run_screen|amount_display)\.pion:|^packages/mobile_pages/'; then
    echo "blur outside a_backdrop_blur.pion, a_run_screen.pion and amount_display.pion" >&2
    return 1
  fi
}

# The packages whose tests a scope runs, for `pionc`: nothing is all of them.
tested=()
case "$scope" in
  desktop)
    tested=(-p invar_icons -p invar_icons_color -p invar_avatars -p invar_long -p invar_audit -p desktop_tokens -p desktop_icon_pack -p desktop_ui -p desktop_audit)
    if [ -d packages/desktop_pages ]; then
      tested+=(-p desktop_pages)
    fi
    ;;
  mobile)
    tested=(-p invar_icons -p invar_icons_color -p invar_avatars -p invar_long -p invar_audit -p mobile_tokens -p mobile_icon_pack -p mobile_ui -p mobile_audit -p mobile_pages)
    ;;
esac

# The tests' programs and what each test reaches, made and not run. The snapshot is unverified: it dies with the temporary
# directory, or on CI's `main` says which of the tests passed somewhere as they stand (scripts/ci_reach.py --tested).
build_tests() {
  local started
  started="$(date +%s)"
  set -- test -D "INVAR_LOOKS_EVERY=$looks_every" --no-run --write-reach "${RUNNER_TEMP:-$tmpdir}/pion-reach-now.json" "$@"
  echo "+ pionc $*"
  local rc=0
  "$compiler" "$@" || rc=$?
  echo "[gates] test build: $(( $(date +%s) - started ))s"
  return "$rc"
}

task_desktop_wasm() {
  gate check --target wasm32 --json "${tested[@]}"
}

task_desktop_tools() {
  gate check --json packages/desktop_shots
  gate check --json packages/desktop_bench
}

task_mobile_wasm() {
  gate check --target wasm32 --json "${tested[@]}"
}

task_mobile_tools() {
  gate check --json packages/mobile_shots
  gate check --json packages/mobile_bench
  gate check --json packages/mobile_films
  gate check --target wasm32 --json packages/mobile_films
}

# All Python static gates and all 3 selftest suites always run regardless of --scope so no PR can bypass
# cross-paradigm, glass/blur, layer/arch, hygiene, or monorepo selftest checks.
# `check_cross_paradigm.py` already runs in batch-1 for every non-native-only scope, and `check_icon_ir.py`
# runs in its own parallel batch-2 task because it dominates static check wall time.
task_static_fast() {
  check_glass_and_blur
  python3 scripts/check_layers.py --scope all
  python3 scripts/check_color.py
  python3 scripts/check_real_components.py
  python3 scripts/check_playground_waits.py
  python3 scripts/check_showcase.py
}

# The guide for app authors, the two apps it begins with and the commands of `ui.py`: their code compiled, whatever changed,
# so that what a change to a component breaks in them shows.
task_guide_types() { PIONC="$compiler" python3 scripts/check_guide.py --types; }

# And all of it run, in its place, where one of them, its check or this script is what changed; `scripts/release_tests.sh`
# does so before a pin is raised. It is a minute of four cores, so a drawing's script asks for none of it. Once the tests are built, beside them: what it makes is of the same library, and begun beside that build
# each would make it for itself.
task_guide() { PIONC="$compiler" python3 scripts/check_guide.py; }

guide_changed() {
  local base="$changed_from"
  if [ -z "$base" ] && [ -n "$ci_phase" ]; then base="HEAD^"; fi
  [ -z "$base" ] && return 0
  base="$(git merge-base "$base" HEAD 2> /dev/null)" || return 0
  local files
  files="$(git diff --name-only "$base" -- packages/invar_guide skills/invar-ui packages/{desktop,mobile}_ui/{guide,start} \
    scripts/{check_guide.py,gates.sh} 'scripts/guide_*' 2> /dev/null)" || return 0
  [ -z "$files" ] && return 1
  if [ "$files" = "packages/invar_guide/pion.toml" ]; then
    local rc=0
    python3 -c '
import re, subprocess, sys
base, path = sys.argv[1], "packages/invar_guide/pion.toml"
pin_re = re.compile(rb"# PION_SHA: [0-9a-f]{40}[ \t]*")
def ls_mode(rev):
    out = subprocess.check_output(["git", "ls-tree", rev, "--", path])
    return out.split(b" ", 1)[0] if out else b""
try:
    if ls_mode(base) != b"100644" or ls_mode("HEAD") != b"100644":
        sys.exit(0)
    if subprocess.check_output(["git", "diff", "HEAD", "--", path]):
        sys.exit(0)
    old = subprocess.check_output(["git", "cat-file", "-p", f"{base}:{path}"]).split(b"\n")
    new = subprocess.check_output(["git", "cat-file", "-p", f"HEAD:{path}"]).split(b"\n")
    if len(old) != len(new):
        sys.exit(0)
    diffs = [(a, b) for a, b in zip(old, new) if a != b]
    if len(diffs) == 1 and pin_re.fullmatch(diffs[0][0]) and pin_re.fullmatch(diffs[0][1]):
        sys.exit(10)
except Exception:
    pass
sys.exit(0)
' "$base" 2> /dev/null || rc=$?
    [ "$rc" -eq 10 ] && return 1
    return 0
  fi
  return 0
}

# On its own: with a cold compiler cache it builds the tokens (seconds), so it runs beside the script gates.
task_doc_colors() {
  python3 scripts/check_doc_colors.py
}

task_playground_checks_only() {
  if [ -f packages/playground/registry.py ]; then
    echo "+ python3 packages/playground/registry.py"
    python3 packages/playground/registry.py
  fi
  gate check --target wasm32 --json packages/playground
}

task_playground_checks_all() {
  if [ -f packages/playground/registry.py ]; then
    echo "+ python3 packages/playground/registry.py"
    python3 packages/playground/registry.py
  fi
  gate fmt --check --json packages/playground/src/*.pion packages/playground_window/src/*.pion
  gate check --json packages/playground
  gate check --json packages/playground_window
  gate check --target wasm32 --json packages/playground
}

task_playground_tests() {
  if [ ! -d packages/playground ]; then
    return 0
  fi
  if [ "$(uname -s)" != Darwin ]; then
    echo "[gates] playground tests: skipped on $(uname -s): run them on macOS before pushing a change of a component"
    return 0
  fi
  local t
  t="$(date +%s)"
  gate test --json --timings --only-pkg packages/playground
  echo "[gates] playground-test: $(( $(date +%s) - t ))s"
}

# invar.style (`website`): the app and its bundler, whose tests ask the system for nothing.
task_website() {
  gate fmt --check --json website/src/*.pion website/app/src/*.pion
  gate check --target wasm32 --json website/app
  gate test --json --only-pkg website
  gate test --json --only-pkg website/app
}

# The native checks a scope asks for, the packages of their own side by side once the workspace is through.
task_native_checks() {
  local t
  t="$(date +%s)"
  # (tasks of its own: those of the caller are not its to wait for)
  tmpdir="$(mktemp -d "$tmpdir/checks.XXXXXX")"
  P_PIDS=()
  P_LOGS=()
  P_NAMES=()
  if [ "$scope" != playground ]; then
    gate check --json
  fi
  local tools=() p
  case "$scope" in
    all) tools=(desktop_shots desktop_bench mobile_shots mobile_bench mobile_films) ;;
    desktop) tools=(desktop_shots desktop_bench) ;;
    mobile) tools=(mobile_shots mobile_bench mobile_films) ;;
  esac
  if [ -d packages/playground ]; then
    tools+=(playground playground_window)
  fi
  for p in ${tools[@]+"${tools[@]}"}; do
    spawn_task "$p" gate check --json "packages/$p"
  done
  wait_tasks
  echo "[gates] native-check: $(( $(date +%s) - t ))s"
}

# The playground's app linked whole, and one picture drawn by it: its tests link neither the system's windows nor the
# native renderer. On CI's `main`, before the compiled objects are saved.
task_playground_window() {
  local t out="$tmpdir/window"
  t="$(date +%s)"
  mkdir "$out"
  echo "+ pionc build -o $out/playground packages/playground_window"
  "$compiler" build -o "$out/playground" packages/playground_window
  echo "[gates] playground window: linked in $(( $(date +%s) - t ))s"
  PG_SHOTS="$out" PG_ONLY=icons_light "$out/playground"
  if [ ! -s "$out/icons_light.png" ]; then
    echo "playground window: no picture was drawn" >&2
    return 1
  fi
  echo "[gates] playground window: linked and drawn in $(( $(date +%s) - t ))s"
}

if [ -n "$ci_phase" ]; then
  ci_system=Linux
  if [ "$native_only" = 1 ]; then
    ci_system=Darwin
  fi
  if [ "$scope" != all ] || [ "$(uname -s)" != "$ci_system" ]; then
    echo "CI test phases need the whole workspace, on Linux or, with --native-only, on macOS" >&2
    exit 2
  fi
  if [ "$ci_phase" = --ci-test ]; then
    if [ "$native_only" = 0 ]; then
      # (the guide beside the tests, as on a pull request: run after the cache is saved, it leaves no core idle before them)
      # Only skip full check_guide when guide_changed is false AND (no RUNNER_TEMP, or --ci-prepare recorded guide-types-ok for this HEAD).
      skip_guide=0
      if ! guide_changed; then
        if [ -z "${RUNNER_TEMP:-}" ]; then
          skip_guide=1
        else
          head_sha="$(git rev-parse HEAD 2> /dev/null || true)"
          if [ -n "$head_sha" ] && [ -f "$RUNNER_TEMP/guide-types-ok" ] && [ "$(cat "$RUNNER_TEMP/guide-types-ok" 2> /dev/null || true)" = "$head_sha" ]; then
            skip_guide=1
          fi
        fi
      fi
      if [ "$skip_guide" = 0 ]; then spawn_task "guide" task_guide; fi
      tests=0
      gate test --json --timings || tests=$?
      wait_tasks
      if [ "$tests" -ne 0 ]; then exit "$tests"; fi
    fi
    task_playground_tests
    exit 0
  fi
fi

if [ "$native_only" = 1 ]; then
  # Side by side, as each leaves cores idle: the checks, and the build of the tests. Each says all it had to say, and
  # one that fails fails the run.
  spawn_task "native_checks" task_native_checks
  if [ "$ci_phase" = --ci-prepare ]; then
    spawn_task "test_build" build_tests --only-pkg packages/playground
    spawn_task "playground_window" task_playground_window
  else
    spawn_task "playground_tests" task_playground_tests
  fi
  wait_tasks
  echo "[gates] total (native-only, scope=${scope}): $(( $(date +%s) - TOTAL_START ))s"
  exit 0
fi

# --- Batch 1: fast preflight (format, invar rev, cross-paradigm, native workspace check) ---
t1="$(date +%s)"
if [ "$scope" = "playground" ]; then
  python3 scripts/check_invar_rev.py
  python3 scripts/check_cross_paradigm.py
  if [ -d packages/playground ]; then
    gate fmt --check --json packages/playground/src/*.pion packages/playground_window/src/*.pion
    gate check --json packages/playground
    gate check --json packages/playground_window
  fi
else
  gate fmt --check --json
  python3 scripts/check_invar_rev.py
  python3 scripts/check_cross_paradigm.py
  gate check --json
fi
echo "[gates] batch-1 (preflight, scope=${scope}): $(( $(date +%s) - t1 ))s"

# --- Batch 2: parallel read-only gates (full static python gates + scoped wasm32/tool/playground checks) ---
t2="$(date +%s)"
if [ "$ci_phase" = --ci-prepare ] && [ -n "${RUNNER_TEMP:-}" ]; then
  rm -f "$RUNNER_TEMP/guide-types-ok"
fi
# Evaluate guide_changed once per invocation so guide_types and full guide cannot both be skipped by a transient git error.
guide_run_full=1
if ! guide_changed; then guide_run_full=0; fi
# The tests are built beside them, and run once they are built, whatever the checks have left to do then. The build is the
# longest line of work that no second core can take over, so the checks give way to it.
built=
if [ "$scope" != playground ]; then
  build_tests ${tested[@]+"${tested[@]}"} > "$tmpdir/build.log" 2>&1 &
  built=$!
fi
spawn_task "doc_colors" task_doc_colors
if [ "$guide_run_full" = 0 ]; then spawn_task "guide_types" task_guide_types; fi
spawn_task "icon_treeshake" python3 scripts/check_icon_treeshake.py
spawn_task "selftest_desktop" python3 scripts/selftest_gates.py --suite desktop
spawn_task "logos" python3 scripts/gen_invar_logos.py --check
spawn_task "icon_ir" python3 scripts/check_icon_ir.py --strict ${hygiene[@]+"${hygiene[@]}"}
spawn_task "color_icons" python3 scripts/gen_color_icons.py --check
spawn_task "static_fast" task_static_fast
spawn_task "hygiene" python3 scripts/check_hygiene.py ${hygiene[@]+"${hygiene[@]}"}
spawn_task "doc_names" python3 scripts/check_doc_names.py
spawn_task "snippets" python3 scripts/check_snippets.py
spawn_task "selftest_unified" python3 scripts/selftest_gates.py --suite unified
spawn_task "arch_desktop" python3 scripts/check_arch.py --scope all --part desktop
spawn_task "selftest_mobile" python3 scripts/selftest_gates.py --suite mobile
spawn_task "arch_mobile" python3 scripts/check_arch.py --scope all --part mobile
case "$scope" in
  all)
    spawn_task "mobile_tools" task_mobile_tools
    spawn_task "desktop_tools" task_desktop_tools
    spawn_task "workspace_wasm" gate check --target wasm32 --json
    spawn_task "website" task_website
    if [ -d packages/playground ]; then
      spawn_task "playground_checks_all" task_playground_checks_all
    fi
    ;;
  desktop)
    spawn_task "desktop_tools" task_desktop_tools
    spawn_task "desktop_wasm" task_desktop_wasm
    spawn_task "website" task_website
    if [ -d packages/playground ]; then
      spawn_task "playground_checks_all" task_playground_checks_all
    fi
    ;;
  mobile)
    spawn_task "mobile_tools" task_mobile_tools
    spawn_task "mobile_wasm" task_mobile_wasm
    if [ -d packages/playground ]; then
      spawn_task "playground_checks_all" task_playground_checks_all
    fi
    ;;
  playground)
    if [ -d packages/playground ]; then
      spawn_task "playground_checks_only" task_playground_checks_only
    fi
    ;;
esac

tests=0
if [ -n "$built" ]; then
  wait "$built" || tests=$?
  cat "$tmpdir/build.log"
fi
# (on CI's main the guide goes beside the tests, in the next step: the cache is saved after this one, with what they are made of)
if [ "$ci_phase" != --ci-prepare ] && [ "$guide_run_full" = 1 ]; then spawn_task "guide" task_guide; fi
if [ "$ci_phase" != --ci-prepare ] && [ -n "$built" ] && [ "$tests" -eq 0 ]; then
  gate test --json --timings ${tested[@]+"${tested[@]}"} || tests=$?
  echo "[gates] tests over: $(( $(date +%s) - t2 ))s"
fi
wait_tasks
if [ "$tests" -ne 0 ]; then exit "$tests"; fi
if [ "$ci_phase" = --ci-prepare ] && [ "$guide_run_full" = 0 ] && [ -n "${RUNNER_TEMP:-}" ]; then
  git rev-parse HEAD > "$RUNNER_TEMP/guide-types-ok"
fi
if [ "$ci_phase" != --ci-prepare ]; then task_playground_tests; fi
echo "[gates] batch-2 (checks and tests side by side, scope=${scope}): $(( $(date +%s) - t2 ))s"
echo "[gates] total (scope=${scope}): $(( $(date +%s) - TOTAL_START ))s"
