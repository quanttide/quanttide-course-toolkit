# Changelog

## [0.1.0] - 2026-12-15

### Changed

- 定稿首个正式版：`ContentGate` 与 `LessonContentView` 作为两个 Lite 共用的课程展示组件稳定
- 两个 Lite 由 `0.1.0-beta.1` 切换至本正式版

### Fixed

- `LessonContentView` 切换课时时重置步骤，不再沿用上一课的 `step`

## [0.1.0-beta.1] - 2026-12-15

### Changed

- `LessonPlayer` 更名为 `LessonContentView`：明确它是课时内容展示组件，不再暗示媒体播放器
- 两个 Lite 升级至本 beta 版验证

## [0.1.0-alpha.5] - 2026-12-15

### Changed

- `ContentGate` 改用社区库 `swr` 实现：装载、失败重试、缓存与请求去重交给 SWR，移除自写的三段式状态机
- `ContentGateProps` 改为 `queryKey` / `fetcher` / `fallbackData`，子节点支持渲染函数读取数据

## [0.1.0-alpha.4] - 2026-12-15

### Changed

- 移除自写 Markdown 渲染器与 `Markdown` 导出：`LessonContentView` 改用 `react-markdown` + `remark-gfm` 渲染场景正文

## [0.1.0-alpha.3] - 2026-12-15

### Added

- `LessonContentView`：从课程云 Lite 抽出的课时播放器，按定稿的课程云模型 `LessonContent / Scene / Criterion` 渲染分步正文、步骤、救援方案与课时验收
- 依赖 `quanttide-course@0.1.0`，类型与课程云核心包同源

## [0.1.0-alpha.2] - 2026-12-15

### Fixed

- 多文件 ESM 产物的相对导入补 `.js` 扩展名，避免被 Node ESM 直接加载时解析失败

## [0.1.0-alpha.1] - 2026-12-15

### Added

- 初始化 React 绑定包：从课程云 Lite 抽出首个共用展示组件 `Markdown`（标题、段落、列表、粗体、行内代码的极简渲染）
- 从课堂 Lite 抽出通用内容闸门 `ContentGate`：加载中 / 失败可重试 / 就绪三段式，装载与缓存由使用方注入
