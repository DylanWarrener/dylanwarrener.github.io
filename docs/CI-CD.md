# Current CI/CD workflow

This document records the configuration inspected on 30 November 2026. GitHub
settings and branch contents can change independently of this document.

## Current state

The live `development`, `testing`, and `production` branches contain the Nuxt
application. The production branch is the default branch and automatically
deploys to GitHub Pages on pushes. The Next.js foundation is uncommitted work on
`feature/nextjs-foundation`: its working tree removes the Nuxt workflows, but
its committed branch snapshot still contains them. No remote branch with that
name existed at the time of inspection.

The two repository-defined workflows are:

- [CI on Testing](https://github.com/DylanWarrener/dylanwarrener.github.io/blob/4888080df331ea67ca7a8b22a0bbdb1f850d2558/.github/workflows/ci.yml)
- [Build & Deploy to Production](https://github.com/DylanWarrener/dylanwarrener.github.io/blob/83f21381d1664d3f52e9f051248a3041a7f15364/.github/workflows/deploy.yml)

GitHub also lists a historical, GitHub-managed `pages-build-deployment`
workflow. The current Pages setting is workflow deployment; the historical
workflow listing alone does not establish how future deployments will run.

## Events

| Event                                                  | CI on Testing  | Production deployment |
| ------------------------------------------------------ | -------------- | --------------------- |
| Feature branch creation, local commit, or feature push | No             | No                    |
| Pull request to `development`                          | No             | No                    |
| Push to `development`                                  | No             | No                    |
| Pull request to `testing`                              | Yes            | No                    |
| Push to `testing`                                      | Yes            | No                    |
| Pull request to `production`                           | No             | No                    |
| Push to `production`                                   | No             | Yes                   |
| Manual workflow dispatch                               | Not configured | Not configured        |

Neither repository workflow has path filters. A merge normally causes a push
event on the target branch. GitHub uses the workflow configuration present in
the relevant revision; uncommitted local changes do not affect GitHub.

```mermaid
flowchart LR
  A[Feature branch] --> B[Pull request to development]
  B --> C[Development]
  C --> D[Pull request to testing]
  D --> E[Testing CI]
  E --> F[Push to testing runs CI again]
  F --> G[Pull request to production]
  G --> H[Push to production]
  H --> I[Install, validate and generate Nuxt site]
  I --> J[Upload docs/public Pages artifact]
  J --> K[Deploy to GitHub Pages]
```

The diagram illustrates a possible branch progression; it does not mean that
each stage is enforced by GitHub.

## Testing workflow

`CI on Testing` runs for pushes and pull requests targeting `testing`. Its one
job runs on `ubuntu-latest`, sets `NUXT_APP_BASE_URL=/`, checks out the code,
sets up Node 22.13 with npm caching, then runs:

```sh
npm ci
npm run build:prod
```

The Nuxt [package scripts](https://github.com/DylanWarrener/dylanwarrener.github.io/blob/4888080df331ea67ca7a8b22a0bbdb1f850d2558/package.json#L5)
chain formatting, ESLint and `nuxi typecheck` before `nuxt generate`. A failure
stops the chain and fails the job. This workflow does not upload an artifact or
deploy. It uses `actions/checkout@v4` and `actions/setup-node@v4`, references no
named secrets, and declares neither permissions nor concurrency.

## Production deployment

The production workflow runs on pushes to `production` and uses a single
`ubuntu-latest` job associated with the `github-pages` environment. It sets
`NUXT_ENV=production` and `NUXT_APP_BASE_URL=/`, then:

1. Checks out the repository with `actions/checkout@v4`.
2. Sets up Node 22.13 and npm caching with `actions/setup-node@v4`.
3. Runs `npm ci` and `npm run build:prod`.
4. Configures Pages with `actions/configure-pages@v5`.
5. Uploads `docs/public` with `actions/upload-pages-artifact@v3`.
6. Deploys the artifact with `actions/deploy-pages@v4`.

The Nuxt [production configuration](https://github.com/DylanWarrener/dylanwarrener.github.io/blob/83f21381d1664d3f52e9f051248a3041a7f15364/configs/production.ts)
sets the output directory to `docs`. The workflow grants `contents: read`,
`pages: write`, and `id-token: write`; it references no named secrets. The
`pages` concurrency group does not cancel an in-progress deployment, although a
new pending run can replace an older pending run. A failed step fails the job;
there is no workflow-defined retry, rollback, or post-deployment smoke test.

GitHub's Pages API reported workflow deployment at
[dylanwarrener.github.io](https://dylanwarrener.github.io/) with HTTPS enforced.
It also returned a `production /docs` source field; that field alone does not
establish that the current workflow deployment publishes directly from that
branch folder. The `github-pages` environment allows the `production` branch
and had no required reviewer or wait timer in the returned protection rules.
The latest inspected production deployment run succeeded on 30 April 2026.

The workflow uploads a Pages artifact rather than committing its output.
Generated files are nevertheless tracked in the production branch under
`docs/` and `docs/public/`, creating a risk of confusion with fresh build
output. A historical local `origin/gh-pages` reference exists, but no live
remote `gh-pages` branch was found during the audit.

## Quality gates and protection

Both workflows install dependencies and run formatting, ESLint, TypeScript
validation, and a Nuxt static production build. They do not define unit,
integration, end-to-end, coverage, accessibility, performance, security, or
post-deployment smoke-test gates. There is no explicit dependency vulnerability
threshold or audit gate.

The GitHub API reported no classic branch protection for `development` or
`production`. An active production ruleset requires pull requests for actors
without bypass, but specifies zero approving reviews and no required status
checks. The testing workflow does not declare token permissions; the repository
default workflow permission was reported as write. The production deployment
workflow explicitly restricts its permissions.

## Next.js foundation

The pending Next.js foundation uses `npm run build` and generates a static
export in `out/`; the Nuxt workflows expect `npm run build:prod` and
`docs/public`. They therefore need replacement or modification before they can
validate and deploy the foundation. The current working tree contains no
replacement workflow. Deployment configuration is deferred.

Future work should establish appropriate PR checks and permissions, review
action versions and immutable pins, decide how to handle tracked generated
output, and document release verification and rollback. GitHub settings should
be rechecked before relying on this audit.
