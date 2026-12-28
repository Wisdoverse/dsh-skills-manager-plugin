# Contributing

Thanks for helping improve `dsh-skills-manager`.

## Prerequisites

- Node.js `^22.19.0 || >=24.0.0`;
- pnpm 11;
- Git;
- DeepSeek Harness `0.2.2-rc.5`, `0.2.3-alpha.2`, `0.3.0-rc.2`, and `0.4.0-rc.1` for current integration smoke tests.
- Node.js `>=24.9.0` for DSH `0.2.2-rc.5`.
- Node.js `^24.22.3 || >=26.13.1` for DSH `0.2.3-alpha.2`, `0.3.0-rc.2`, and `0.4.0-rc.1`.

## Setup

```sh
git clone https://github.com/Wisdoverse/dsh-skills-manager-plugin.git
cd dsh-skills-manager-plugin
pnpm install --frozen-lockfile
```

## Required checks

Run all repository gates before opening a pull request:

```sh
pnpm lint
pnpm test
pnpm pack --dry-run
```

The test suite includes a package-contract check for `dsh.bundle`, `cordis.patch.yml`, exports, and packaged files. CI runs the same gates on Ubuntu and Windows with the supported Node.js versions.

The lockfile retains DSH `0.1.1-rc.2` for legacy API regression tests. Run host smoke tests on the listed versions.

For changes to the bundle or host wiring, also install the checkout into a disposable DSH Home and verify the composed configuration contains the plugin layer:

```sh
dsh plugin --profile web add .
dsh --profile web --dump-config
```

Do not use a production profile for destructive installation experiments.

## Code boundaries

- Keep matching, scoring, state, manifest, and normalization logic in `lib.js` so it remains directly testable.
- Keep DSH lifecycle wiring, RPC, process execution, and filesystem effects in `index.js`.
- Normalize persisted repository-relative paths to `/` on every platform.
- Pass Git arguments as an array; do not introduce shell interpolation.
- Validate repository-contained hook paths before execution and preserve existing time and output limits.
- Add the smallest regression test that proves a bug fix.

## Documentation

`README.md` is the default English page and `README.zh-CN.md` is its Simplified Chinese mirror. User-facing behavior, installation steps, compatibility claims, permissions, and security boundaries must stay synchronized between them.

## Pull requests

- Keep each commit focused and explain the user-visible outcome.
- Avoid unrelated formatting or refactors.
- Include the exact validation commands and results.
- Call out compatibility, security, data, or migration effects explicitly.
- Never commit credentials, private skill sources, generated package archives, or a local DSH Home.

## Releases

npm releases use Trusted Publishing with GitHub Actions and do not require an `NPM_TOKEN` secret. After the version and changelog update have landed on `main` and CI is green:

1. Create a tag named exactly `v<package.json version>` from the release commit.
2. Push the tag to GitHub, or create a GitHub Release with that new tag.
3. Confirm the `Publish to npm` workflow passes and the npm `latest` tag points to the new stable version, or `next` points to the new prerelease.

The workflow rejects a Git tag that does not match `package.json`, reruns the repository gates, publishes through npm OIDC, and receives automatic provenance from npm. Published npm versions are immutable, so never reuse a version number.

## 中文说明

提交前请运行 `pnpm lint`、`pnpm test` 与 `pnpm pack --dry-run`。涉及宿主接线时，还应在隔离的 DSH Home 中执行安装与 `--dump-config` 烟测。中英文 README 的功能、安装、兼容性、权限和安全说明必须同步更新。发布时更新版本号与 changelog，并推送与版本完全一致的 `v*` 标签；GitHub Actions 会通过 npm OIDC 完成无 Token 发布。
