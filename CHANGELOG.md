# Changelog

All notable changes to this project are documented in this file.

The project follows [Semantic Versioning](https://semver.org/).

## 1.1.0 - 2026-12-30

### Added

- Search skills by name or description in Settings.
- Switch between all skills, Git sources, and recent activity.

### Changed

- Group the activation switch, automatic loading limit, and project workspace at the top of Settings.
- Show user and project skills before bundled skills. Expand a skill to view details and edit custom triggers.
- Keep keyboard focus during saves and retain the repository and ref after a failed installation.

### Fixed

- Keep triggers from `SKILL.md` separate from custom triggers. Leaving an unchanged field no longer saves an override.

## 1.0.12 - 2026-12-28

### Fixed

- Add DSH `0.4.0-rc.1` to `engines.dsh` and the host peer dependencies so DSH can activate the plugin.

## 1.0.11 - 2026-12-16

### Fixed

- Add DSH `0.3.0-rc.2` to `engines.dsh` and the host peer dependencies so DSH can activate the plugin.

## 1.0.10 - 2026-11-26

### Fixed

- Admit DSH `0.2.2-rc.5` and `0.2.3-alpha.2` in `engines.dsh` and the host peer dependencies.
- Use the default agent preset to load project skills in Settings.

## 1.0.9 - 2026-11-18

### Fixed

- Accept DSH `0.2.2-rc.1` and `0.2.2-rc.3` in `engines.dsh` and host peer dependencies.
- Retain the existing runtime behavior and reject untested DSH versions.

## 1.0.8 - 2026-11-01

### Fixed

- Accept DSH `0.2.1-rc.5` in `engines.dsh` and host peer dependencies so its compatibility check admits the plugin.
- Retain the existing runtime behavior and reject untested `0.2.x` versions.

## 1.0.7 - 2026-10-26

### Changed

- Accept DSH `0.2.1-rc.2` and `0.2.1-rc.3` in host peer dependencies and `engines.dsh`. Retain the existing host range.

### Fixed

- Preserve tool-hook activation markers across session resume and context compaction.
- Deliver manager lifecycle events to Cordis listeners and report listener failures.
- Store user and project overrides separately, preserving Git ownership and settings for other directories.
- Share startup state reads and serialize writes within one host process to prevent lost settings.
- Respect the global activation switch and each skill's `off` mode when hooks request automatic activation.
- Use the current session directory for skill activation, project overrides, tool status, and plugin hook payloads.
- Rebuild each scope's hook cache when its working directory changes.
- Preserve the agent scope when loading skills after tool execution.

### Compatibility

- Existing manifests remain readable. Back up `skill-manager.json` before downgrading because older versions do not preserve the separate override map.

## 1.0.6 - 2026-10-02

### Fixed

- Emit producer-owned plugin message sources accepted by DSH session format v4, while recognizing earlier activation markers.

## 1.0.5 - 2026-09-30

### Changed

- Accept the tested DSH `0.2.0-rc.2` runtime while retaining the existing `0.1.x` host range.

## 1.0.4 - 2026-09-10

### Fixed

- Serve Settings through DSH's authenticated `/api` Fetch registry, avoiding the broken third-party RPC channel registration in current DSH releases.
- Emit canonical DSH plugin notices while continuing to recognize legacy `skill-manager` message sources.

## 1.0.3 - 2026-09-07

### Changed

- Promote the DSH 0.1.3 compatibility changes from `1.0.3-alpha.1` to the stable release; runtime behavior is unchanged.

## 1.0.3-alpha.1 - 2026-09-05

### Changed

- Accept the DeepSeek Harness `0.1.3-alpha.1` prerelease in host peer dependencies.

### Fixed

- Depend on the client slots provider instead of the removed `dsh-client-runtime` package.
- Read session history through `snapshotEvents()` on DSH `0.1.3-alpha.1`, retaining the legacy `events` fallback.
- Recognize array-based visible surface nodes so resumed skills stay active and compacted activations can be injected again.

## 1.0.2 - 2026-09-01

### Changed

- Accept the DeepSeek Harness `0.1.2-alpha.3` host runtime while retaining `0.1.1-rc.2` compatibility.

### Fixed

- Keep the initial state event history as an array when a fresh DSH Home has no state file yet.

## 1.0.1 - 2026-08-29

### Added

- Token-free npm Trusted Publishing from version-matched GitHub tags, with release gates and automatic provenance.
- English and Simplified Chinese localization for all static Settings UI copy, following the active DSH display language.
- A repository-owned marketplace screenshot captured from a real DSH Web profile.

### Changed

- Consume official DSH runtime packages as host-provided peer dependencies instead of bundling duplicate copies.

### Fixed

- Register the browser bundle under the scoped package name expected by the DSH client loader.

## 1.0.0 - 2026-08-29

### Added

- Proactive `auto` and `suggest` skill activation.
- Skill-level lifecycle hooks and tool-call policies.
- GitHub-backed skill installation, update, and uninstall workflows.
- Project-scoped skill overrides and Settings management UI.
- Cross-platform CI for Node.js 22 and 24 on Ubuntu and Windows.
- Package-contract tests for the DSH bundle manifest, patch, exports, and packaged files.
- Verified npm and GitHub installation, update, removal, compatibility, permission, security, and contribution documentation.
- Machine-readable repository, runtime, package-manager, and public npm publishing metadata.

### Fixed

- Normalize discovered skill paths to `/` on every platform so Windows installations persist portable repository-relative paths.
