# Continuous integration

This document describes the Next.js foundation's CI configuration in this
branch. It has not yet been verified on GitHub Actions. The previous Nuxt
configuration and GitHub settings are recorded in the historical
[CI/CD audit](./CI-CD.md).

## Workflow responsibilities

`ci.yml` starts on pull requests targeting `development` or `production`,
pushes to `development`, and manual dispatch. It has no path filters. Feature
branch pushes run CI when they update a qualifying pull request; they do not
start a separate push run.

`reusable-validation.yml` is called through `workflow_call` and runs one
`Validate and build` job on Ubuntu with Node.js 24. It checks out the caller's
revision, installs the lockfile with `npm ci`, checks formatting, lint and
TypeScript, builds the site, and verifies `out/` and a non-empty
`out/index.html`. Only after all checks pass, it uploads `out/` as the ordinary
Actions artifact `validated-static-export`, retained for one day. A future
deployment workflow can call validation and download that artifact in the same
run without rebuilding. This is not a GitHub Pages artifact and does not deploy.

```mermaid
flowchart LR
  PR[PR to development or production] --> CI[Continuous Integration]
  Push[Push to development] --> CI
  Manual[Manual dispatch] --> CI
  CI --> V[Reusable validation]
  V --> Checks[Install, format, lint, typecheck, build]
  Checks --> Export[Verify static export]
  Export --> Artifact[Validated static export artifact]
```

Both workflows grant only `contents: read`; checkout does not persist
credentials and no secrets are requested. Pull requests use the unprivileged
`pull_request` event. Actions are pinned to immutable commits. The validation job
has a 20-minute timeout. Concurrency is scoped by event and pull request number
or branch ref, so a newer matching run cancels its predecessor without
cancelling unrelated runs. Any failed mandatory step fails validation and
prevents artifact upload.

Run the same checks locally:

```sh
npm ci
npm run format:check
npm run lint:check
npm run typecheck
npm run build
```

Then confirm that `out/index.html` exists and is non-empty.

## Branching and governance

The intended permanent branches are `development` and `production`. Temporary
branches use `feature/*`, `fix/*`, `hotfix/*`, `refactor/*`, `docs/*`,
`content/*`, or `chore/*`; they normally start from `development` and integrate
there through pull requests. Production releases use approved pull requests to
`production`. Production hotfixes start from `production` and are subsequently
integrated back into `development`. Remove temporary branches after successful
integration, subject to user approval.

Direct commits and force pushes to permanent branches are prohibited by intended
policy. Mandatory CI checks must pass before merging, and a human must approve
production releases. These requirements are not all currently enforced by
GitHub. Configure and verify branch rules, required status checks, review and
bypass policies separately; this task does not change repository settings.

The existing `testing` branch remains in place until replacement CI has been
successfully verified on GitHub. Before retiring it, recheck its remote tip and
open pull requests, confirm the replacement checks and branch protections, and
obtain approval to delete the local and remote branches.

Production deployment, GitHub Pages artifact upload and smoke testing are
separate future work. No deployment is implemented by these workflows.
