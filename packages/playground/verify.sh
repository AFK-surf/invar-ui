#!/usr/bin/env bash
# The playground's whole gate on macOS arm64, from the repository root:
#   bash packages/playground/verify.sh [out_dir]
# The playground's own tests (native check, wasm32 check, every test of its own: the packages it shows are tested by
# scripts/gates.sh), the web storage / deploy tests, the WebGPU build, a release published by deploy.py, and real Chrome
# on WebGPU against it (webgpu_smoke.mjs, r17_verify.mjs). Leaves the site to publish in <out_dir>/site and every log in
# <out_dir>. DEPS=1 also runs the workspace mobile packages' own tests. Node and Chrome for Testing are fetched into
# ~/.cache/invar-ui-tools when they are not on the machine (CHROME / a node on PATH win).
set -euo pipefail
cd "$(dirname "$0")/../.."
D=packages/playground
out=$(mkdir -p "${1:-target/verify}" && cd "${1:-target/verify}" && pwd)
INVAR_REV=5c14a0df010c484fc23dab9eefb56a99bc4f7931
tools=$HOME/.cache/invar-ui-tools
mkdir -p "$tools"
step() { printf '\n== %s (%s)\n' "$1" "$(date -u +%H:%M:%S)"; }

. $D/pion-env.sh

# Node (>= 22: the Chrome scripts use its global WebSocket)
if ! command -v node > /dev/null 2>&1 || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 22 ]; then
  if [ ! -x "$tools/node/bin/node" ]; then
    step "fetch node"
    sums=$(curl -fsSL https://nodejs.org/dist/latest-v24.x/SHASUMS256.txt)
    name=$(printf '%s\n' "$sums" | awk '/darwin-arm64\.tar\.gz$/ { print $2 }')
    curl -fsSL "https://nodejs.org/dist/latest-v24.x/$name" -o "$tools/node.tgz"
    (cd "$tools" && printf '%s\n' "$sums" | grep " $name\$" | sed "s# $name\$# node.tgz#" | shasum -a 256 -c -)
    rm -rf "$tools/node" && mkdir "$tools/node" && tar -xzf "$tools/node.tgz" --strip-components=1 -C "$tools/node"
    rm -f "$tools/node.tgz"
  fi
  export PATH="$tools/node/bin:$PATH"
fi
node --version

# esbuild (the web build minifies its JS, deploy.py its boot script)
if [ -z "${INVAR_ESBUILD:-}" ] && ! command -v esbuild > /dev/null 2>&1; then
  if [ ! -x "$tools/esbuild/node_modules/.bin/esbuild" ]; then
    step "fetch esbuild"
    npm install --silent --no-audit --no-fund --prefix "$tools/esbuild" esbuild@0.25.12 > /dev/null
  fi
  export INVAR_ESBUILD="$tools/esbuild/node_modules/.bin/esbuild"
fi

# Chrome (the system's Google Chrome, else Chrome for Testing: the same browser, built for automation-free CDP use)
if [ -z "${CHROME:-}" ]; then
  if [ -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ]; then
    CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  else
    CHROME="$tools/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing"
    if [ ! -x "$CHROME" ]; then
      step "fetch Chrome for Testing"
      url=$(curl -fsSL https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions-with-downloads.json |
        node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const j=JSON.parse(s);console.log(j.channels.Stable.downloads.chrome.find(x=>x.platform==="mac-arm64").url)})')
      curl -fsSL "$url" -o "$tools/chrome.zip"
      rm -rf "$tools/chrome-mac-arm64" && ditto -x -k "$tools/chrome.zip" "$tools" && rm -f "$tools/chrome.zip"
    fi
  fi
fi
export CHROME
"$CHROME" --version

# The pinned Invar checkout (web host files, the invar CLI, the wasm delta tool)
INVAR_ROOT=$tools/invar-$INVAR_REV
if [ ! -f "$INVAR_ROOT/.done" ]; then
  step "fetch invar $INVAR_REV"
  rm -rf "$INVAR_ROOT" && git init -q "$INVAR_ROOT"
  git -C "$INVAR_ROOT" fetch -q --depth 1 https://github.com/AFK-surf/invar.git "$INVAR_REV"
  git -C "$INVAR_ROOT" -c advice.detachedHead=false checkout -q FETCH_HEAD
  touch "$INVAR_ROOT/.done"
fi
export INVAR_ROOT

# Mobile packages live in this repository (test_deploy.cjs reads mobile_tokens' palette from it)
INVAR_MOBILE_ROOT="${INVAR_MOBILE_ROOT:-$PWD}"
export INVAR_MOBILE_ROOT

step "format"
bash $D/tool.sh fmtcheck 2>&1 | tee "$out/fmt.log" | tail -3
grep -q '^exit=0$' "$out/fmt.log"
step "check (native)"
bash $D/tool.sh check 2>&1 | tee "$out/check.log" | tail -3
grep -q '^exit=0$' "$out/check.log"
$PIONC check --json packages/playground_window > "$out/check_window.json" || { python3 $D/report.py "$out/check_window.json"; exit 1; }
step "check (wasm32)"
bash $D/tool.sh checkw 2>&1 | tee "$out/checkw.log" | tail -3
grep -q '^exit=0$' "$out/checkw.log"
step "unit tests"
$PIONC test --json --only-pkg $D > "$out/test.json" || true
python3 $D/report.py "$out/test.json" > "$out/test.log"
tail -1 "$out/test.log"
python3 -c 'import json,sys; r=json.load(open(sys.argv[1])); sys.exit(0 if r.get("ok") and r.get("failed")==0 and r.get("total",0)>0 else 1)' "$out/test.json"

step "storage_test.cjs"
node $D/storage_test.cjs 2>&1 | tee "$out/storage_test.log" | tail -2
step "test_deploy.cjs"
node $D/test_deploy.cjs "$INVAR_ROOT" 2>&1 | tee "$out/test_deploy.log" | tail -2
step "test_deploy_webgpu.py"
python3 $D/test_deploy_webgpu.py 2>&1 | tee "$out/test_deploy_webgpu.log" | tail -3

step "web.sh (WebGPU build)"
rm -rf target/playground-web
bash $D/web.sh target/playground-web > "$out/web_build.log" 2>&1 || { tail -40 "$out/web_build.log"; exit 1; }
tail -12 "$out/web_build.log"

step "deploy.py (a release)"
root=target/pg-root
rm -rf "$root" && mkdir -p "$root/tools/scripts" "$root/tools/web"
cp "$INVAR_ROOT/scripts/wasm-delta.mjs" "$root/tools/scripts/"
cp "$INVAR_ROOT/web/wasm-delta.mjs" "$root/tools/web/"
version=$(date -u +%Y%m%d%H%M%S)-${PG_COMMIT:-$(git rev-parse --short=12 HEAD 2> /dev/null || echo local)}
PG_DEPLOY_ROOT="$PWD/$root" python3 $D/deploy.py --from-dir target/playground-web "$version" 2>&1 | tee "$out/deploy.log"
rm -rf "$out/site" && mkdir -p "$out/site"
cp -RL "$root/current/." "$out/site/"
touch "$out/site/.nojekyll"
# (the page of the icons is served beside it, at icons/: a site published without it would take that page down)
(cd npm/icons && npm ci --silent --no-fund --no-audit && npm run site && node test/site.mjs) > "$out/icons_site.log" 2>&1 || { tail -40 "$out/icons_site.log"; exit 1; }
cp -R npm/icons/site/dist "$out/site/icons"
# (what the two sites published last are made of stays beside it, for the pages that stand open)
python3 $D/deploy.py --keep-published "$out/site" "${PG_PUBLISHED:-https://github.com/AFK-surf/invar-ui.git}" 2>&1 | tee -a "$out/deploy.log"
du -sh "$out/site" | tee -a "$out/deploy.log"

step "real Chrome on WebGPU"
serve=target/pg-serve
rm -rf "$serve" && mkdir -p "$serve" && ln -s "$out/site" "$serve/invar-ui"
port=$(python3 -c 'import socket; s=socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1])')
# (`http.server` alone keeps 5 connections waiting and resets the rest: a page of photographs on a busy machine asks for more)
python3 - "$port" "$serve" > "$out/http.log" 2>&1 <<'PY' &
import functools, http.server, sys
http.server.ThreadingHTTPServer.request_queue_size = 128
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=sys.argv[2])
http.server.ThreadingHTTPServer(("127.0.0.1", int(sys.argv[1])), handler).serve_forever()
PY
server=$!
trap 'kill "$server" 2> /dev/null || true' EXIT
sleep 1
base="http://127.0.0.1:$port/invar-ui/"
# (home's first screen pictured from this very site, for the boot page to show at once)
node $D/shell_shots.mjs "$base" target/pg-shell 2>&1 | tee "$out/shell_shots.log"
PG_DEPLOY_ROOT="$PWD/$root" python3 $D/deploy.py --shell target/pg-shell 2>&1 | tee -a "$out/shell_shots.log"
rm -rf "$out/site/shell" && cp -R "$root/current/shell" "$out/site/shell"
cp "$root"/current/index.html* "$root"/current/manifest.json* "$out/site/"
node $D/webgpu_smoke.mjs "$base" "$out/webgpu" 2>&1 | tee "$out/webgpu_smoke.log"
node $D/r17_verify.mjs "$base" "$out/r17" 2>&1 | tee "$out/r17_verify.log"

if [ "${DEPS:-0}" = 1 ]; then
  step "the workspace mobile packages' own tests"
  for p in mobile_tokens mobile_icon_pack mobile_ui mobile_pages mobile_audit; do
    $PIONC test --json "$INVAR_MOBILE_ROOT/packages/$p" > "$out/deps_$p.json" || true
    python3 $D/report.py "$out/deps_$p.json" > "$out/deps_$p.log"
    printf '%s: %s\n' "$p" "$(tail -1 "$out/deps_$p.log")"
    python3 -c 'import json,sys; r=json.load(open(sys.argv[1])); sys.exit(0 if r.get("ok") and r.get("failed")==0 else 1)' "$out/deps_$p.json"
  done
fi
printf '\nverify: all passed (%s)\n' "$out"
