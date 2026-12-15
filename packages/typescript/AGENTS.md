# AGENTS.md

> **状态：已废弃。** 本组件待重新设计后再使用；`0.1.0` 及之前的接口仅作历史记录保留。

## 提交约定

参见 [quanttide-data-toolkit AGENTS.md](https://github.com/quanttide/quanttide-data-toolkit/blob/main/AGENTS.md) 的提交规范。

## 包约定

- 本包是课程云的 TypeScript 核心 SDK，保持零运行时依赖，不依赖任何 UI 框架；只放课程云自己的模型（Course / Lesson / Scene / Criterion）与 CourseClient。
- 模型与 JSON 字段以根 `tests/schemas/` 与 `tests/fixtures/` 的契约体系为准，不自行增删字段或改语义。
- 改动后必须跑绿：`npm ci && npm run typecheck && npm test && npm run build`。
- 发布 tag 为 `typescript/vX.Y.Z`，npm 版本号不带 `v` 前缀。
- 版本节奏：从 `0.1.0-alpha.1` 开始，进入 qtcloud-course 集成；遇到问题递增 alpha；完成后升 `0.1.0-beta.1` 进入 qtclass 实施；通过后发 `0.1.0-rc.1`；`docs/api-references/typescript.md` 经确认后再发正式版。当前 `0.1.0`（课程云 SDK 首个正式版）。
- 源码按实体分模块：`course/`、`lesson/`、`scene/`、`criterion/`；对外仍统一从包根导出，不暴露内部路径。
