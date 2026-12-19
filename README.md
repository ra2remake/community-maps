# 社区地图库

`@ra2remake/community-maps` 提供可选的 `ww:community-maps`，依赖 `ww:ra2`。地图逻辑和表现资源通过同一个 npm 包安装。游戏图块、音效和单位模型仍由游戏的媒体库提供。

- `index.ts` 和 `package.json` 声明地图供应器。
- `maps/index.json` 索引可用地图。`maps/<sha256>.json.gz` 保存纯模拟数据。
- `scenes/<sha256>.json.gz` 保存同一地图的地形装饰、光照与预览。
- `archive` 保留原文件和未开放的地图，仅供本地重新解析。个人地图库单独保存在工作区。

在工作区执行 `npm ci` 和 `npm run build`，先导入资源，再执行 `npm run import:maps -- community ../game` 重建本地集合。详细诊断见 `.local/reports/community.json`。批处理会重建索引，请先备份手工修改。

允许在 `maps/` 下提交有权分发的 `.map`、`.mpr` 和 `.yrm` 原图。游戏启动或刷新时自动转换到工作区的 `dist/mod-maps/`。要在新机直接使用批量导入的地图，请一起提交 `maps/index.json`、对应的 `maps/*.json.gz` 和 `scenes/*.json.gz`。可同时提交 `archive/` 以便重新解析。

## npm 打包

包的 `files` 同时包含地图索引、逻辑和场景。可在父目录执行 `npm run stage:community -- <摘要前缀>` 生成选集，用空格分隔多个前缀。`archive` 和个人地图库不参与发布。运行 `npm run check:publish` 验证文件清单，并在发布前确认所选地图的分发授权。
