# Changelog

## [Unreleased]

## [0.2.0-alpha.1] - 2026-12-15

### Changed

- **breaking**：模型升级 Lecture → Lesson 体系——Course / Lesson / Scene / Criterion / Step / Choice / Fallback，JSON key 与 qtcloud-course API 一一对应；改为普通类（去除 freezed 代码生成依赖）
- 按课程清单口径：`Course` 只留 id / title / name / level / description，课时不在课程上序列化，按 `courseId` 挂到课程；`Lesson` 带 `courseId` / `content` / 可选 `id`
- `Scene` 补 `body` / `fallback` / `sortOrder` / `verifyTip` / `steps` / `choices` / `criteria`；`videoUrl` 改为可选（图文场景不填，不用空字符串）

## 0.1.1

- Level 枚举增加 label getter 用于 UI 显示

## 0.1.0

- 初始化项目结构
