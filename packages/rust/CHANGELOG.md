# Changelog

## [Unreleased]

## [0.1.0-alpha.1] - 2026-12-15

### Added

- Lesson 体系课程云模型：`Course`、`Lesson`、`LessonContent`、`Scene`、`Criterion`、`Step`、`Choice`、`Fallback`，JSON 标签与课程清单/服务端 API camelCase 一一对应
- 课程清单取法：`LEVELS`、`parse_courses`（两张表按 `courseId` 挂课时）、`group_by_level`、`get_course`、`lessons_of`、`lesson_slug`、`get_lesson`
- 契约测试覆盖四类实体与 `LessonContent`、清单解析与查找

## 0.0.0

- 初始化 Rust 库骨架：领域常量与版本导出。
