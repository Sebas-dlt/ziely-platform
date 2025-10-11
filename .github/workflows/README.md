# GitHub Actions Configuration for Semantic Release

This directory contains GitHub Actions workflows for automated releases.

## 🚀 Workflows

### 1. `release.yml` - Automated Release
**Trigger:** Push to `master` or `main` branch

**What it does:**
- ✅ Analyzes commit messages
- ✅ Determines next version (MAJOR.MINOR.PATCH)
- ✅ Generates CHANGELOG.md
- ✅ Creates Git tag
- ✅ Creates GitHub Release
- ✅ Updates package.json

**Requirements:**
- Conventional Commit messages
- `GITHUB_TOKEN` (automatically provided)

### 2. `validate-commits.yml` - Commit Validation
**Trigger:** Pull Requests

**What it does:**
- ✅ Validates commit message format
- ✅ Checks for Conventional Commits
- ✅ Predicts next version
- ✅ Provides feedback on PR

**Purpose:**
- Ensure all commits follow conventions
- Prevent merge of invalid commits
- Preview version changes

## 🔐 Required Secrets

The workflows use these secrets:

| Secret | Description | Required |
|--------|-------------|----------|
| `GITHUB_TOKEN` | GitHub token for creating releases | ✅ Auto-provided |

**Note:** `GITHUB_TOKEN` is automatically provided by GitHub Actions, no manual setup needed.

## 🎯 Permissions

The release workflow requires these permissions:

```yaml
permissions:
  contents: write        # Create releases and update files
  issues: write          # Comment on issues
  pull-requests: write   # Comment on PRs
  id-token: write        # OpenID Connect token
```

## 📋 How It Works

### Release Flow

```
1. Developer commits → Push to master
2. GitHub Actions triggers release.yml
3. Semantic Release analyzes commits
4. Determines version bump (MAJOR/MINOR/PATCH)
5. Generates CHANGELOG.md
6. Updates package.json
7. Creates Git tag
8. Creates GitHub Release with notes
9. Commits changes with [skip ci]
```

### Validation Flow

```
1. Developer creates PR
2. GitHub Actions triggers validate-commits.yml
3. Checks all commit messages
4. Validates against Conventional Commits
5. Predicts next version
6. Comments on PR with results
```

## ✅ Commit Message Format

Your commits must follow this format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Valid Types

- `feat` → MINOR version bump
- `fix` → PATCH version bump
- `perf` → PATCH version bump
- `docs` → No version bump
- `style` → No version bump
- `refactor` → No version bump
- `test` → No version bump
- `build` → No version bump
- `ci` → No version bump
- `chore` → No version bump
- `revert` → PATCH version bump

### Breaking Changes

Use `!` or `BREAKING CHANGE:` footer → MAJOR version bump

## 📝 Examples

### Good Commits ✅

```bash
feat(chat): add message export feature
fix(auth): resolve token expiration bug
docs: update README with examples
perf(api): optimize database queries
```

### Bad Commits ❌

```bash
update code
fix stuff
WIP
changes
```

## 🔧 Troubleshooting

### Release doesn't run
- Check commit messages follow convention
- Verify push to master/main branch
- Check GitHub Actions is enabled

### No version generated
- Need at least one feat/fix commit
- Check .releaserc.json configuration
- Verify semantic-release is installed

### Permission errors
- Check workflow permissions in settings
- Verify GITHUB_TOKEN has write access

## 🚀 Manual Release

To trigger a release manually:

```bash
# In your repository
git checkout master
git pull origin master

# Run semantic-release locally
pnpm run semantic-release
```

## 📊 Monitoring

View workflow runs:
- Go to: https://github.com/Sebas-dlt/ziely-platform/actions
- Select "Release" workflow
- View logs and artifacts

## 🎯 Next Steps

After setup:
1. Make conventional commits
2. Push to master
3. GitHub Actions runs automatically
4. Release created automatically
5. CHANGELOG updated
6. Version bumped

---

**Note:** First release will be `1.0.0` unless package.json version is different.
