# CI/CD Lab Starter

A small Express and TypeScript app for the CI/CD Crash Course. Use this starting point to follow along with automated testing, GitHub Actions, and deployment to Render.

The starter includes a home page, a health endpoint, and a passing health endpoint test. You will add the combined `verify` script, GitHub Actions workflow, and version endpoint during the course.

## Requirements

- Node.js 24 and npm
- Git
- GitHub and Render accounts for the deployment sections

## Get started

Clone the starter into a new folder:

```bash
git clone https://github.com/bradtraversy/cicd-lab-starter.git cicd-lab
cd cicd-lab
npm ci
```

Start the development server:

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000). The [health endpoint](http://localhost:3000/api/health) returns HTTP 200 with:

```json
{"status":"ok"}
```

Stop the server with Ctrl+C.

## Scripts

- `npm run dev`: start the development server with automatic restarts.
- `npm run typecheck`: check TypeScript without generating output.
- `npm test`: run the health endpoint test. The test starts and stops its own server.
- `npm run build`: compile the app into `dist`.
- `npm start`: run the compiled app after building it.

## Start your own repository

From inside your newly cloned `cicd-lab` folder, remove the starter's Git history and remote connection, then initialize your own repository. This preserves the app files.

These commands use Bash or Zsh. On Windows, use Git Bash.

```bash
rm -rf .git
git init -b main
git add .
git commit -m "feat: add CI/CD lab starter"
```

Create an empty `cicd-lab` repository on GitHub without a README, license, or gitignore. Replace `YOUR_USERNAME` below with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/cicd-lab.git
git push -u origin main
```

Continue with the course to add verification and deployment. Keep `package-lock.json` committed; dependencies, build output, and environment files are excluded by `.gitignore`.

## Configuration

The server uses port `3000` unless `PORT` is set. The home page displays `APP_VERSION`, defaulting to `development`. The home page and `/api/health` also report `APP_ENV`, defaulting to `development`. None of these variables are required to run the app locally.

## Environments

Both Render services are defined in `render.yaml` (Render Blueprint). Each deploys automatically once the CI checks pass on its branch.

| Environment | Branch    | Render service     | `APP_ENV`    |
|-------------|-----------|--------------------|--------------|
| Staging     | `develop` | `cicd-lab-staging` | `staging`    |
| Production  | `main`    | `cicd-lab`         | `production` |

## Branch workflow

```
feature/*  ──PR──▶  develop  ──PR──▶  main
                       │                │
                       ▼                ▼
                    staging         production

hotfix/*   ──PR──────────────────▶  main  ──PR (sync)──▶  develop
```

| Branch      | Purpose                                  | Branch from | Merges into |
|-------------|------------------------------------------|-------------|-------------|
| `main`      | Production code                          | —           | —           |
| `develop`   | Integration branch, deployed to staging  | `main`      | `main`      |
| `feature/*` | New work, fixes, docs (`fix/*`, `docs/*` too) | `develop` | `develop` |
| `hotfix/*`  | Urgent fixes that cannot wait for staging | `main`     | `main`, then `develop` |

### Day-to-day changes

1. Branch from an up-to-date `develop`, e.g. `feature/my-change`.
2. Open a pull request into `develop`. CI must pass (`Verify`).
3. Merge it. Render deploys the change to staging.
4. Check the change on staging.
5. Open a pull request from `develop` into `main`. GitHub may say `develop` is behind `main`: those are only merge commits from earlier releases, so you can ignore it.
6. Merge it. Render deploys to production.

Use merge commits (not squash) for pull requests between `develop` and `main`, so both branches keep a shared history.

### Hotfixes

1. Branch from `main` as `hotfix/<name>` and open a pull request into `main`.
2. Merge it once CI passes. Render deploys to production.
3. The `Sync develop` workflow opens a pull request from `sync/main-to-develop` (a copy of `main`) into `develop`. Merge it with a merge commit, not squash, so staging and future releases include the fix. If GitHub asks, use **Update branch** first.

`Sync develop` runs on every push to `main`, but only opens a pull request when `main` has commits `develop` is missing. It ignores the merge commits of regular releases. For it to work, enable **Settings → Actions → General → Allow GitHub Actions to create and approve pull requests**.

### Branch protection

`main` and `develop` are protected by GitHub rulesets:

- Changes go through pull requests; direct pushes, force pushes and branch deletion are blocked.
- The `Verify` check (typecheck, tests, build) must pass.
- On `develop` only, the pull request branch must be up to date with `develop` before merging (use **Update branch** if GitHub asks). `main` does not require this: updating `develop` from `main` would need a direct push to `develop`, which its own rules block.
- `main` also requires the `Source branch` check: pull requests into `main` are blocked unless they come from `develop` or `hotfix/*`.

No one can bypass these rules, admins included.
