# Changelog

本文件只记录主仓库级事件（结构、约定、跨包变更）；各语言包的版本变更见各包自己的 CHANGELOG。

## [Unreleased]

- Go 模型补上架开关：Course 加 `online`，Lesson 加 `status`（draft / published）；Schema、Fixture 与 Go 契约测试同步
- 规划正本迁至 provider plan（`go` / `typescript` `v0.2.0`：`Level` 退为 string、删除 `LEVELS` / `Levels` 硬编码）；README / AGENTS 移除不存在的 `ROADMAP.md` 引用

## [0.1.0] - 2026-12-15

### Added

- 仓库首个版本：Go / TypeScript / React / Rust 定稿 `0.1.0`，Dart 定稿 `0.2.0`，文档站发布 `docs/v0.1.0`
- 新增 TypeScript 核心包 `packages/typescript`（npm 包 `quanttide-course`，`0.1.0`）与 React 绑定包 `packages/react`（npm 包 `react-quanttide-course`，`0.1.0`），遵循 quanttide-auth 惯例初始化；核心包只包含课程云模型（Course / Lesson / LessonContent / Scene / Criterion）、清单取法、`CourseClient` 与 `loadCourseList`；含发布工作流 `release-typescript.yml` / `release-react.yml`
- 新增 Rust 库 `packages/rust`（crate `quanttide-course`，`0.1.0`）：Lesson 体系课程云模型、课程清单取法、课程域 API 路由模板 / 路径构造函数，两个 CLI 接入验证，含 `release-rust.yml` 发布工作流
- 新增 MyST 文档站配置与 GitHub Pages 部署（`docs/myst.yml`、首页、`deploy-docs.yml`），发布 `docs/v0.1.0`，汇聚 Go / TypeScript / React / Dart / Rust 五份 API 参考
- 新增 `CONTRIBUTING.md`：版本号以契约测试为准、Go 包双标签规范与原因说明

### Changed

- 跨语言契约升级到 Lesson 体系（`tests/`）：Schema 与 Fixture 以服务端 API camelCase 标签为准，Go / Python / Dart / Rust 契约测试同步
- **Course 与 Lesson 按清单与库的结构重做**：`Course` 只留 `id`（UUID）、`title`、`name`（路由短名）、`level`（通识/学科/领域/职业）、`description`，课时不进它的 JSON——用属性 `Lessons()` 按外键取（`AttachLessons` 挂）；`Lesson` 只留 `title`、`id`（结构化正文才有）、`courseId`（库里外键）、`content`（课件路径）
- 删掉的旧字段：课程 `slug` / `status` / `sortOrder`，课时 `slug` / `description` / `duration` / `sortOrder` / `status` / `startSceneId` / `method` / `onFail` / `criteria`；场景与验收标准（含 `body` / `fallback` / `sortOrder`）保留
- 新增 `ParseCourses`：清单两张表（`courses`、`lessons`），装载时按 `courseId` 把课时挂到课上
- 跨语言契约：`Scene.videoUrl` 改为可选（Schema/Go/TypeScript 同步）；明确 `Scene.criteria` / 课时级 `criteria` 为 Criterion 实体 ID 引用
- 模型补内容承载：Scene 加 `body`（正文）/ `fallback`（救援方案）/ `sortOrder`（场景顺序），Lesson 加 `method` / `onFail`（课时验收配置）；契约 Schema + Fixture 同步，三语言包跟进

## [go/v0.1.0-beta.1] - 2026-12-13

### Changed

- **Course 与 Lesson 按清单与库的结构重做**：`Course` 只留 `id`（UUID）、`title`、`name`（路由短名）、`level`（通识/学科/领域/职业）、`description`，课时不进它的 JSON——用属性 `Lessons()` 按外键取（`AttachLessons` 挂）；`Lesson` 只留 `title`、`id`（结构化正文才有）、`courseId`（库里外键）、`content`（课件路径）。
- 删掉的旧字段：课程 `slug` / `status` / `sortOrder`，课时 `slug` / `description` / `duration` / `sortOrder` / `status` / `startSceneId` / `method` / `onFail` / `criteria`。场景与验收标准（含 alpha.4 的 `body` / `fallback` / `sortOrder`）不动。
- 新增 `ParseCourses`：清单两张表（`courses`、`lessons`），装载时按 `courseId` 把课时挂到课上。Go、Python、Dart 三侧同步，fixture 与 schema 一并换。

## 历史

- 2026-12-15：TypeScript 核心包与 React 绑定包定稿 `0.1.0`；Dart SDK 定稿 `0.2.0`
- 2026-08-26：初始化项目结构；新增 Go SDK 包（packages/go）
