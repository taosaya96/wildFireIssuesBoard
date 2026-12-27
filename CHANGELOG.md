# 更新日志 · WildFire Rebuild

[项目首页](README.md) · [English](CHANGELOG.en.md) · [项目网站](https://taosaya96.github.io/wildFireIssuesBoard/) · [版本维护规则](#版本维护规则)

## 未发布

暂无待发布的变更。

## v0.1.1 · 本地预览 · 2026-12-27

修正苏洛近景中肩甲发白的问题，公开 76 个资源包的路径索引，新增 62,729 条路径映射。 [查看此版本源码](https://github.com/taosaya96/NetEase_WildFire_ReBuild/tree/v0.1.1)

- **全包资源路径索引**　公开 76 个包的 144,809 条索引记录。本轮新增 62,729 条路径，仍有 3,411 条未定位。列出 27 个地图包缺少的 323 个外部引用路径。本次仅做静态核对，预览恢复包保持原样。 [`386aaa7`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/386aaa79f371f59f234f87136c663f8e02aff017)
- **苏洛肩甲反射**　修正 Portrait.cmd 近景中肩甲、护片和铆钉发白的问题。按原始金属遮罩读取练习场的 HDR 环境贴图，独立预览已实测。缺少原版贴图时会明确提示近似光照。常规 Practice.cmd 保持原样。 [`37d8e57`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/37d8e571f339bfef14128be5237c5d49c2ccd79f)

> **待验收**　仍有 3,411 条记录没有路径，地图还缺 323 个外部引用路径。全地图加载、独立工程的完整战斗和 WorldEditor 保存后重开场景仍待验证。

## v0.1.0 · 本地预览 · 2026-12-27

改善苏洛面部光照，补充资源与战斗验收记录，列出 11 项 X9 工具链的还原进度。 [查看此版本源码](https://github.com/taosaya96/NetEase_WildFire_ReBuild/tree/v0.1.0)

- **本地工程与部署**　发布恢复工具、源码快照和中英文部署指南。使用自备的原版资源和配套恢复包，可检查环境、补齐缺少的运行依赖，生成按目录加载的 Windows 工程。登录界面和练习场预览运行时均不挂载 BAG。 [`85f69dd`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/85f69dde9e37c796b729d845f47dd9bbff293bd2)
- **资源核对**　增加只读导出检查工具。独立工程核对了 50,063 个文件，其中 50,051 个为松散资源。另行核对 76 个原版 BAG 的 144,809 条导出记录，仍有 122,838 条未确认原路径，3 条校验失败的记录保留了原始字节。 [`a96bed8`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/a96bed8bc2679a3c86044245daba00887cfa5f4f)
- **练习场验收范围**　增加战斗日志核对工具。在原版客户端的隔离副本中，第二局的 15 笔正伤害与客户端累计值逐笔相符，合计 1,409 点。这些数据来自客户端上报，独立工程还没有接入完整战斗流程。 [`a96bed8`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/a96bed8bc2679a3c86044245daba00887cfa5f4f)
- **苏洛实机近景**　加入 Portrait.cmd，修正面部法线和光照，更新双语首页截图。按 P 查看近景，按 R 回到全景。退出后自动移除临时材质和相机设置，原有练习场入口保留。 [`0fd4990`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/0fd4990e6d9b73461df2f07d272fc1e53f6cf453)
- **网易 X9 工具链清单**　逐项列出 11 个工具链环节的现有能力、缺失输入和待验收工作，涵盖脚本、场景、角色、动画、特效及界面。 [`a65afd0`](https://github.com/taosaya96/NetEase_WildFire_ReBuild/commit/a65afd0918ced794edc5734f42c4fd61828034d5)
- **中英文项目网站**　将项目介绍、部署指南和验收记录发布到 GitHub Pages，提供中英文切换和手机布局，保留原主题页及问题看板。 [`8f22c3a`](https://github.com/taosaya96/wildFireIssuesBoard/commit/8f22c3a9b88f5b43af5c4152d75279629affe7a8)

> **待验收**　独立工程的完整战斗、剩余资源还原，以及 WorldEditor 保存后重新打开场景的兼容性仍待验证。

## 版本维护规则

1. 将已合并、用户可见的变更先记入「未发布」，同时补齐中英文说明和对应提交。计划与待验收事项单列。
2. 版本号采用「主版本.次版本.修订号」。不兼容变更升主版本，兼容的新功能升次版本，兼容修复升修订号。纯文案调整无需单独发版。
3. 每版记录发布日期、更新简述、验证环境和已知限制。区分文件核对、独立工程实测和原版客户端实测，未验证的功能保留待验收标记。
4. 发版时按日期从新到旧排列，同步 VERSION、双语日志、仓库首页和网站。检查通过后，在源码仓库创建与版本一致的 vX.Y.Z 标签。已发布的标签保持不变，后续更正另记。

[维护步骤](https://github.com/taosaya96/NetEase_WildFire_ReBuild/blob/main/CONTRIBUTING.md#release-workflow)
