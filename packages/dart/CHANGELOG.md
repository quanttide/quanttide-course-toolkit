# Changelog

## [Unreleased]

## [0.2.0] - 2026-12-15

### Changed

- 定稿首个课程云 Lesson 体系正式版：`Course / Lesson / LessonContent / Scene / Criterion` 模型、课程清单取法与契约测试稳定
- qtclass Studio 与课程云 Studio 接入验证通过；线上从旧 Lecture 体系 `0.1.x` 升级到 `0.2.0`

## [0.2.0-beta.1] - 2026-12-15

### Changed

- 升 `0.2.0-beta.1`：API 参考定稿（`docs/api-references/dart.md`），补齐包 README
- 进入 qtclass Studio 验证：课时内容页经 `/content` v3 使用 `LessonContent / Scene / Criterion`

## [0.2.0-alpha.2] - 2026-12-15

### Added

- `LessonContent`：课程服务返回的课时内容实体（正文描述、排序、状态、验收方式与课时级验收标准 ID）
- 课程清单取法：`levels`、`parseCourses`（两张表按 `courseId` 挂课时）、`groupByLevel`、`getCourse`、`lessonsOf`、`lessonSlug`、`getLesson`
- 契约测试补 `LessonContent` 与课程清单用例

## [0.2.0-alpha.1] - 2026-12-15

### Changed

- **breaking**：模型升级 Lecture → Lesson 体系——Course / Lesson / Scene / Criterion / Step / Choice / Fallback，JSON key 与 qtcloud-course API 一一对应；改为普通类（去除 freezed 代码生成依赖）
- 按课程清单口径：`Course` 只留 id / title / name / level / description，课时不在课程上序列化，按 `courseId` 挂到课程；`Lesson` 带 `courseId` / `content` / 可选 `id`
- `Scene` 补 `body` / `fallback` / `sortOrder` / `verifyTip` / `steps` / `choices` / `criteria`；`videoUrl` 改为可选（图文场景不填，不用空字符串）

## 0.1.1

- Level 枚举增加 label getter 用于 UI 显示

## 0.1.0

- 初始化项目结构
