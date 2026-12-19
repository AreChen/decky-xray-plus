# Release Process

This document describes how to create a release of xray-decky. The project uses [Semantic Versioning](https://semver.org/) and [Keep a Changelog](https://keepachangelog.com/).

## How the Release Workflow Works

[Auto Release](../.github/workflows/auto-release.yml) handles version bumps, manual tags and validation in one workflow run. The build job verifies the pinned Xray archive, stages the plugin and uploads a ZIP. The release job checks its SHA-256 before it can create a tag or publish.

## Pre-Release Checklist

Before creating a release tag:

1. **Update `CHANGELOG.md`**
   - Move entries from `[Unreleased]` to a new version section
   - Use date in `YYYY-MM-DD` format
   - Follow [Keep a Changelog](https://keepachangelog.com/) format

2. **Update version in `package.json`**
   - Ensure `version` matches the release (e.g. `"1.0.0"`)

3. **Commit and push** all changes to the default branch
   - Ensure CI passes
   - Ensure the commit you're tagging is the one you want released

4. **(Optional) Update the xray-core pin** in `py_modules/backend/src/xray_version.json` if a new core release is available (the release workflow bundles whatever is pinned there)

## Creating a Release

### The automated way (default)

Releases are fully automated by `.github/workflows/auto-release.yml`:

1. Run `scripts/prepare-release.sh <version>` (e.g. `2.0.0-alpha.1`) — it bumps
   `package.json` and rolls the `[Unreleased]` CHANGELOG entries into a new
   dated version section in one step. Review the diff and open a PR.
2. Merge it to `master`.

CI refuses a `package.json` version that has no matching CHANGELOG section
(unless that version is already tagged), so a release can't ship without its
changelog slice. Pre-release versions (`-alpha`/`-beta`/`-rc`) additionally
get a prominent work-in-progress warning on top of the GitHub release notes.

A push to `master` publishes only when the version changes. The workflow compares the previous and current versions, validates the changelog, builds the ZIP and tags that exact commit. Versions containing a hyphen (for example `2.4.1-beta.1`) are marked as pre-releases.

### Validate or retry

- Use **Actions → Auto Release → Run workflow** to build and verify the ZIP without publishing. Changes to the workflow or its release scripts also run this check when the package version is unchanged.
- To recover from a failed release, use **Re-run failed jobs** on the original push run. A matching tag on the same commit is reused. An existing published ZIP is left untouched. A different commit, draft or missing release asset requires review.
- Run `bash tests/release.sh` locally to test the release decisions against a disposable Git repository and a simulated GitHub CLI.

### The manual way (still works)

```bash
# Replace 1.0.0 with your version (must match package.json)
git tag v1.0.0
git push origin v1.0.0
```

A manually pushed `v*` tag triggers Auto Release directly.

### Monitor the workflow

1. Go to **Actions** tab on GitHub
2. Find the **Auto Release** workflow run for your tag
3. Wait for it to complete
4. The release will appear under **Releases** with the ZIP artifact attached

## If You Created the Wrong Tag

If you pushed a tag without the `v` prefix (e.g. `1.0.0`):

```bash
# Delete local tag
git tag -d 1.0.0

# Delete remote tag
git push origin :refs/tags/1.0.0

# Create and push correct tag
git tag v1.0.0
git push origin v1.0.0
```

## Version Examples

| Tag          | Workflow runs? | Notes                    |
|-------------|----------------|--------------------------|
| `v1.0.0`    | ✅ Yes         | Standard release         |
| `v1.2.3`    | ✅ Yes         | Patch release            |
| `v2.0.0-beta.1` | ✅ Yes     | Pre-release              |
| `1.0.0`     | ❌ No          | Missing `v` prefix       |
| `release-1.0` | ❌ No        | Doesn't match `v*`       |
