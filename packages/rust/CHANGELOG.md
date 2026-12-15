# Changelog

## [Unreleased]

## [0.1.0] - 2026-12-15

### Changed

- 定稿首个课程云 Lesson 体系正式版：`Course / Lesson / LessonContent / Scene / Criterion` 模型、课程清单取法、API 路由常量与路径构造函数稳定
- `qtcloud-course` CLI 与 `qtclass` CLI 接入验证通过；crates.io 从 alpha 预发布切到正式版

## [0.1.0-alpha.2] - 2026-12-15

### Added

- 课程域 API 路由模板与路径构造函数：`ROUTE_COURSES / ROUTE_LESSONS / ROUTE_SCENES / ROUTE_CRITERIA`、单资源与子资源模板，以及 `course_path`、`lesson_path`、`scene_path`、`criterion_path`、`course_lessons_path`、`lesson_scenes_path`、`lesson_criteria_path`、`scene_criteria_path`（与 Go 包 `pkg/api.go` 同源）

## [0.1.0-alpha.1] - 2026-12-15

### Added

- Lesson 体系课程云模型：`Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion`、`Step`、`Choice`、`Fallback`，JSON 标签与课程清单/服务端 API camelCase 一一对应
- 课程清单取法：`LEVELS`、`parse_courses`（两张表按 `courseId` 挂课时）、`group_by_level`、`get_course`、`lessons_of`、`lesson_slug`、`get_lesson`
- 契约测试覆盖四类实体与 `LessonContent`、清单解析与查找

## 0.0.0

- 初始化 Rust 库骨架：领域常量与版本导出。
