#!/usr/bin/env bash
# Exercise the release gate and retries against a disposable local remote.
set -euo pipefail
script="$PWD/scripts/release.sh"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
git init -q --bare "$tmp/remote"
git init -q -b master "$tmp/repo"
cd "$tmp/repo"
git config user.name test
git config user.email test@example.org
git remote add origin "$tmp/remote"
export GITHUB_REF=refs/heads/master GITHUB_EVENT_NAME=push GITHUB_OUTPUT="$tmp/output"
commit_version() {
  printf '{"version":"%s"}\n' "$1" >package.json
  printf '## [%s] - 2026-01-01\n' "$1" >CHANGELOG.md
  git add .
  git commit -qm "version $1" --allow-empty
}
plan() {
  : >"$GITHUB_OUTPUT"
  bash "$script" plan
  grep -Fxq "publish=$1" "$GITHUB_OUTPUT"
}
commit_version 1.0.0
export BEFORE
BEFORE=$(git rev-parse HEAD)
commit_version 1.0.0
plan false
commit_version 1.1.0
plan true
GITHUB_EVENT_NAME=workflow_dispatch plan false
GITHUB_REF=refs/tags/v1.1.0 plan true
if GITHUB_REF=refs/tags/v1.0.0 bash "$script" plan; then exit 1; fi
BEFORE=0000000000000000000000000000000000000000 plan false
: >CHANGELOG.md
if bash "$script" plan; then exit 1; fi
git restore CHANGELOG.md

# No GitHub API calls, even in CI. First simulate a failure after pushing the tag.
cat >"$tmp/gh" <<'EOF'
#!/usr/bin/env bash
set -eu
case "$2" in
  view) test -e published && echo published ;;
  create)
    test "$3" = v1.1.0
    test ! -e published
    test -e retry
    touch published ;;
  *) exit 1 ;;
esac
EOF
chmod +x "$tmp/gh"
export PATH="$tmp:$PATH" TAG=v1.1.0 GITHUB_SHA
GITHUB_SHA=$(git rev-parse HEAD)
mkdir release
touch release/xray-decky-v1.1.0.zip
if bash "$script" publish; then exit 1; fi
test "$(git --git-dir="$tmp/remote" rev-parse 'v1.1.0^{}')" = "$GITHUB_SHA"
touch retry
bash "$script" publish
test -f published
bash "$script" publish
git commit --allow-empty -qm unrelated
GITHUB_SHA=$(git rev-parse HEAD)
if bash "$script" publish; then exit 1; fi
echo 'Release checks passed'
