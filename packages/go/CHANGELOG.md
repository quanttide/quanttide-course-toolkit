# Changelog

## 未发布

### Added

- `Course` 加 `online`（课程上架开关）、`Lesson` 加 `status`（课时上架状态：`draft` / `published`）及状态常量；与 qtcloud-course 服务端模型对齐

### Changed

- `Scene.videoUrl` 改为可选（`omitempty`）：图文场景不填，不再用空字符串表示缺失；同步 Schema `required` 移除 `videoUrl`
- 明确 `Scene.criteria` / 课时级 `criteria` 为 `Criterion` 实体 ID 引用列表，不是验收文本摘要

## [go/v0.1.0] - 2026-12-15

### Changed

- **定版稳定版**：内容与 `beta.1` 相同，不再带破坏性预发布标记；`Course` / `Lesson` / `Scene` / `Criterion` 与路由契约作为 qtcloud-course 与 qtclass 统一模型基线

## [go/v0.1.0-beta.1] - 2026-12-13

### Changed （破坏性）

- `Course` 按清单与库的结构重做：只留 `id`（UUID）、`title`、`name`（路由短名）、`level`（通识/学科/领域/职业）、`description`；课时不再进课程的 JSON，改由属性 `Lessons()` 按外键取，`AttachLessons` 挂载
- `Lesson` 只留 `title`、`id`（结构化正文才有）、`courseId`（库里外键）、`content`（课件路径）；删掉 `slug` / `description` / `duration` / `sortOrder` / `status` / `startSceneId` / `method` / `onFail` / `criteria`
- 课程删掉 `slug` / `status` / `sortOrder`
- 新增 `ParseCourses`：清单两张表（`courses`、`lessons`），装载时按 `courseId` 挂课时
- Scene / Criterion 不动（alpha.4 的 `body` / `fallback` / `sortOrder` 保留）

## [go/v0.1.0-alpha.4] - 2026-12-05

### Added

- Scene 加 `body`：场景正文（Markdown）。课件正文在图文课时归这里，视频课时留空——视频场景填 `videoUrl` + `steps`，图文场景填 `body`，同一实体两种填充
- Scene 加 `fallback`（`{title, description}`）：做不下去时的救援方案，对齐 `data/profile` 各场景的 `exception`
- Scene 加 `sortOrder`：场景顺序，与 Course/Lesson 已有的 `sortOrder` 同一套（此前场景顺序无处安放）
- Lesson 加 `method` / `onFail`：课时总验收的判定方式与未通过处置，对齐 `data/profile` 的 `acceptance.method` / `acceptance.on_fail`

## [go/v0.1.0-alpha.3] - 2026-08-26

### Added

- API 路由契约：Route* 模板常量（含通配段名，服务端注册用）+ 具体路径构造函数（消费方拼接用），同文件互锁
- 契约测试：contract_test 以根 tests/ 的 Schema/Fixture 验证四实体模型

## [go/v0.1.0-alpha.2] - 2026-08-26

### Fixed

- Go 子模块拉取修复：Go 要求子目录模块的标签含完整子路径（`packages/go/vX.Y.Z`），单一 `go/` 前缀标签无法被 `go get` 解析
- 落实双标签制：主标签保持仓库统一惯例 `<scope>/vX.Y.Z` 并挂 GitHub Release；同 commit 机械追加 `packages/go/X.Y.Z` 工具链别名标签（无 Release）。此后所有 Go 包发布遵循此机制
- 代码内容与 alpha.1 相同

## [go/v0.1.0-alpha.1] - 2026-08-26

### Added

- 初始化 Go 包：对齐 qtcloud-course 最新领域模型——Course / Lesson / Scene / Criterion 及 Step / Choice，JSON 标签与 API 一一对应
