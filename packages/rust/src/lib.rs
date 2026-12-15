//! quanttide-course Rust 库
//!
//! 课程研发领域 Rust 语言工具包：课程云事实源模型
//! （`Course` / `Lesson` / `LessonContent` / `Scene` / `Criterion`）、课程清单取法与
//! 课程域 API 路由常量 / 路径构造函数。
//! 契约与 API 参考见仓库 `docs/api-references/rust.md`。

mod api;
mod catalog;
mod course;
mod criterion;
mod lesson;
mod scene;

pub use api::{
    ROUTE_COURSE, ROUTE_COURSE_LESSONS, ROUTE_COURSES, ROUTE_CRITERIA, ROUTE_CRITERION,
    ROUTE_LESSON, ROUTE_LESSON_CRITERIA, ROUTE_LESSON_SCENES, ROUTE_LESSONS, ROUTE_SCENE,
    ROUTE_SCENE_CRITERIA, ROUTE_SCENES, course_lessons_path, course_path, criterion_path,
    lesson_criteria_path, lesson_path, lesson_scenes_path, scene_criteria_path, scene_path,
};
pub use catalog::{
    LEVELS, LevelGroup, get_course, get_lesson, group_by_level, lesson_slug, lessons_of,
    parse_courses,
};
pub use course::Course;
pub use criterion::Criterion;
pub use lesson::{Lesson, LessonContent};
pub use scene::{Choice, Fallback, Scene, Step};

/// 领域英文名。
pub const DOMAIN: &str = "course-development";

/// 包版本（取自 `Cargo.toml`）。
pub const VERSION: &str = env!("CARGO_PKG_VERSION");
