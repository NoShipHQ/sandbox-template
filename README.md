# NoShip Sandbox

This is a sandbox repository for testing [NoShip](https://noship.ai) deployment protection and branch rules.

## What's included

- **Staging deploys** — triggered on every pull request to `main`
- **Production deploys** — triggered on merge to `main`

Both deployments are no-ops that exercise GitHub environment protections.

## Try it out

1. Create a branch and open a pull request
2. Watch the staging deployment run
3. Merge the PR and watch the production deployment run
