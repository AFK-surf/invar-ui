# Sourced by tool.sh and verify.sh: the Pion toolchain this repository's CI builds with, fetched once
# into ~/.cache (SHA-256 verified), and PIONC / PION_QBE / PION_RT_LIB exported for it.
export PION_SHA=${PION_SHA:-4d1d8fb4171066188bf86517be669b2a2e3d7888}
case "$(uname -s)-$(uname -m)" in
  Darwin-arm64) pion_platform=darwin-arm64 ;;
  Linux-x86_64) pion_platform=linux-x86_64 ;;
  *) echo "unsupported host $(uname -s)-$(uname -m)" >&2; return 2 ;;
esac
pion_dir=$HOME/.cache/pion-toolchain-$PION_SHA
[ -x "$pion_dir/bin/pionc" ] || bash "$(dirname "${BASH_SOURCE[0]}")/fetch-pion.sh" "$pion_platform" "$pion_dir" > /dev/null
export PIONC=$pion_dir/bin/pionc PION_QBE=$pion_dir/bin/qbe PION_RT_LIB=$pion_dir/lib/libpionrt.a
