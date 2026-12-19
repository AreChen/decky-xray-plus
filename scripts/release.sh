#!/usr/bin/env bash
set -euo pipefail

version=$(jq -er '.version' package.json)
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?$ ]] || exit 1
tag="v$version"

case "${1:-}" in
  plan)
    publish=false
    if [[ "$GITHUB_EVENT_NAME" == push && "$GITHUB_REF" == refs/tags/* ]]; then
      if [[ "$GITHUB_REF" != "refs/tags/$tag" ]]; then
        echo "::error::Pushed tag does not match $tag"
        exit 1
      fi
      publish=true
    elif [[ "$GITHUB_EVENT_NAME" == push && "$GITHUB_REF" == refs/heads/master &&
            "$BEFORE" != 0000000000000000000000000000000000000000 ]]; then
      previous=$(git show "$BEFORE:package.json" | jq -er '.version')
      if [[ "$previous" != "$version" ]]; then publish=true; fi
    fi
    if ! grep -Fq "## [$version]" CHANGELOG.md; then
      echo "::error::Missing CHANGELOG entry for $version"
      exit 1
    fi
    printf 'tag=%s\npublish=%s\n' "$tag" "$publish" >>"$GITHUB_OUTPUT"
    ;;
  publish)
    [[ "$TAG" == "$tag" && "$(git rev-parse HEAD)" == "$GITHUB_SHA" ]] || exit 1
    asset="release/xray-decky-$tag.zip"
    test -f "$asset"
    # A retry can find the annotated tag from a previous partial run.
    if git show-ref --verify --quiet "refs/tags/$tag"; then
      if [[ "$(git rev-parse "refs/tags/$tag^{commit}")" != "$GITHUB_SHA" ]]; then
        echo "::error::$tag already points at another commit"
        exit 1
      fi
    else
      git -c user.name='github-actions[bot]' \
          -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
          tag -a "$tag" "$GITHUB_SHA" -m "Release $tag"
      git push origin "refs/tags/$tag"
    fi
    if state=$(gh release view "$tag" --json isDraft,assets \
        --jq 'if .isDraft then "draft" elif any(.assets[]; .name == "'"$(basename "$asset")"'" and .state == "uploaded") then "published" else "incomplete" end'); then
      if [[ "$state" == published ]]; then
        echo "$tag already published, leaving the release unchanged."
        exit 0
      fi
      echo "::error::Inspect the existing $state release for $tag before retrying."
      exit 1
    fi
    args=(--verify-tag --title "Decky Xray Plus $tag" --generate-notes)
    if [[ "$tag" == *-* ]]; then
      args+=(--prerelease --notes "Pre-release build for testing. Back up your settings before installing.")
    fi
    gh release create "$tag" "$asset" "${args[@]}"
    ;;
  *) echo "Usage: $0 plan|publish" >&2; exit 2 ;;
esac
