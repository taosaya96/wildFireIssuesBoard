# WildFire Rebuild · 无尽战区项目网站

<!-- release:start -->
**当前版本 `v0.1.1` · 本地预览 · 2026-12-27**　·　**[更新日志](CHANGELOG.md)**　·　[版本维护规则](CHANGELOG.md#版本维护规则)

修正苏洛近景中肩甲发白的问题，公开 76 个资源包的路径索引，新增 62,729 条路径映射。
<!-- release:end -->

[中文首页](https://taosaya96.github.io/wildFireIssuesBoard/)　·　[English](https://taosaya96.github.io/wildFireIssuesBoard/en.html)　·　[客户端源码](https://github.com/taosaya96/NetEase_WildFire_ReBuild)　·　[问题看板](issues_board.md)

这个仓库发布 WildFire Rebuild 的双语介绍、实机截图、部署指南、验收记录和 X9 工具链还原清单。需要运行本地项目时，请使用[客户端源码仓库](https://github.com/taosaya96/NetEase_WildFire_ReBuild#快速开始)。原版资源和私有恢复包需自行准备。

| 页面 | 中文 | English |
| --- | --- | --- |
| 更新日志 | [查看版本与维护规则](https://taosaya96.github.io/wildFireIssuesBoard/docs/changelog.html) | [Changelog and policy](https://taosaya96.github.io/wildFireIssuesBoard/docs/changelog.en.html) |
| 项目首页 | [打开](https://taosaya96.github.io/wildFireIssuesBoard/) | [Home](https://taosaya96.github.io/wildFireIssuesBoard/en.html) |
| 苏洛近景 | [操作说明](https://taosaya96.github.io/wildFireIssuesBoard/docs/portrait.html) | [Controls](https://taosaya96.github.io/wildFireIssuesBoard/docs/portrait.en.html) |
| 验收记录 | [查看记录](https://taosaya96.github.io/wildFireIssuesBoard/docs/verification.html) | [Validation notes](https://taosaya96.github.io/wildFireIssuesBoard/docs/verification.en.html) |
| X9 工具链 | [还原清单](https://taosaya96.github.io/wildFireIssuesBoard/#toolchain) | [Status](https://taosaya96.github.io/wildFireIssuesBoard/en.html#toolchain) |

## 维护

项目版本以[源码仓库中的双语发布记录](https://github.com/taosaya96/NetEase_WildFire_ReBuild/blob/main/docs/releases.json)为准。网站沿用源码版本。发版时在源码仓库运行 `python -B tools/sync_release.py --site ../wildFireIssuesBoard --write`，去掉 `--write` 可只读核对。脚本只同步版本文件、中英文日志、日志样式和首页标记区，不会提交或推送。详见[维护步骤](https://github.com/taosaya96/NetEase_WildFire_ReBuild/blob/main/CONTRIBUTING.md#release-workflow)。

网站基于[客户端项目的 docs 目录](https://github.com/taosaya96/NetEase_WildFire_ReBuild/tree/a65afd0918ced794edc5734f42c4fd61828034d5/docs)发布。GitHub Pages 使用 `main` 分支根目录。`index.html` 和 `en.html` 是双语入口，`docs/` 里存放样式、脚本、图片和说明页。更新时请保持站内相对路径，指向源码的链接应使用客户端仓库地址。可在本地打开 `index.html` 预览。

[原主题页「开源，让野火蔓延至永恒」](https://taosaya96.github.io/wildFireIssuesBoard/classic.html) 保留了三幅背景、键盘切换和火焰动效。相关文件为 `classic.html`、`style.css`、`main.js` 和 `assets/`。历史问题记录仍保留在 `issues_board.md`。

非官方本地研究项目。游戏名称、画面和原版资源归相关权利方所有。
