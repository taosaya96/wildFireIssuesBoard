# Changelog · WildFire Rebuild

[Project home](README.md) · [简体中文](CHANGELOG.md) · [Website](https://taosaya96.github.io/wildFireIssuesBoard/en.html) · [Version policy](#version-policy)

## Unreleased

No changes awaiting release.

## v0.1.1 · Local preview · 2026-12-27

Fixed washed-out armor in Su Luo’s close-up and published the path index for 76 archives with 62,729 new mappings. [Browse source](https://github.com/taosaya96/NetEase_WildFire_ReBuild/tree/v0.1.1)

- **Resource paths across 76 archives**　Published 144,809 index entries across 76 archives. This pass located 62,729 additional paths, leaving 3,411 unmapped records. Listed 323 missing external paths across 27 map archives. This static audit leaves the preview kit unchanged. [`386aaa7`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/386aaa79f371f59f234f87136c663f8e02aff017)
- **Su Luo’s armor reflections**　Fixed washed-out shoulder plates and rivets in Portrait.cmd. The standalone preview now uses the original metal masks and the practice arena’s HDR cubemap. Verified in the native client. The preview reports when it uses approximate lighting. Practice.cmd stays unchanged. [`37d8e57`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/37d8e571f339bfef14128be5237c5d49c2ccd79f)

> **Outstanding checks**　3,411 records remain unmapped and maps still lack 323 external paths. Loading every map, full combat in the standalone project and reopening scenes saved by WorldEditor still need verification.

## v0.1.0 · Local preview · 2026-12-27

Improved Su Luo’s facial lighting, added asset and combat test results, and tracked 11 X9 toolchain areas. [Browse source](https://github.com/taosaya96/NetEase_WildFire_ReBuild/tree/v0.1.0)

- **Local project and setup**　Published the recovery tools, source snapshot and bilingual setup guide. Supply the original assets and matching private kit to check the environment, fetch missing runtime dependencies and build a Windows project. Both the login and arena previews read loose files without mounting BAG archives. [`85f69dd`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/85f69dde9e37c796b729d845f47dd9bbff293bd2)
- **Asset checks**　Added a read-only export checker. Verified 50,063 project files, including 50,051 loose assets. A separate audit covered 144,809 records from 76 original BAG archives. Original paths remain unknown for 122,838 records. The raw bytes of three records that failed validation were preserved. [`a96bed8`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/a96bed8bc2679a3c86044245daba00887cfa5f4f)
- **Practice test coverage**　Added a practice log checker. In the second session using an isolated copy of the original client, 15 positive damage events matched the client’s running total of 1,409. The client reported those values. Full combat is still pending in the standalone project. [`a96bed8`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/a96bed8bc2679a3c86044245daba00887cfa5f4f)
- **Su Luo close-up**　Added Portrait.cmd, corrected facial normals and lighting, and refreshed both homepage screenshots. Press P for the close-up or R for the wide view. Temporary materials and camera settings are removed on exit. The regular practice shortcut remains available. [`0fd4990`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/0fd4990e6d9b73461df2f07d272fc1e53f6cf453)
- **NetEase X9 toolchain status**　Documented current capabilities, missing inputs and outstanding checks across 11 areas, including scripts, scenes, characters, animation, effects and UI. [`a65afd0`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/a65afd0918ced794edc5734f42c4fd61828034d5)
- **Bilingual project site**　Published the overview, setup guide and validation notes on GitHub Pages with language switching and a mobile layout. Preserved the original theme and issue board. [`8f22c3a`](https://github.com/taosaya96/wildFireIssuesBoard/commit/8f22c3a9b88f5b43af5c4152d75279629affe7a8)

> **Outstanding checks**　Full combat in the standalone project, recovery of the remaining assets and reopening scenes saved by WorldEditor still need verification.

## Version policy

1. Log merged, user-visible changes under Unreleased in both languages with the relevant commit. Keep plans and outstanding checks separate.
2. Use MAJOR.MINOR.PATCH. Increase the major number for breaking changes, minor for compatible features and patch for compatible fixes. Copy edits do not require a release.
3. Record the date, summary, test environment and limitations for each release. Distinguish file audits, standalone tests and original-client tests. Mark unverified features as pending.
4. List releases newest first. Sync VERSION, both changelogs, the repository homepages and the site. After checks pass, tag the source repository with vX.Y.Z. Keep published tags fixed and record corrections separately.

[Maintainer guide](https://github.com/taosaya96/NetEase_WildFire_ReBuild/blob/main/CONTRIBUTING.md#release-workflow)
