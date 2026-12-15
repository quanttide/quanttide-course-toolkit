//! 课程域 API 路由模板与路径构造函数。
//!
//! 路由模板是 qtcloud-course 服务端路由表的唯一事实源：`ROUTE_*` 常量含
//! `{参数}` 通配段，段名即服务端注册的路径变量名；下方构造函数替换具体值，
//! 不做 URL 编码（由调用方决定）。

/// 静态资源集合路径。
pub const ROUTE_COURSES: &str = "/courses";
pub const ROUTE_LESSONS: &str = "/lessons";
pub const ROUTE_SCENES: &str = "/scenes";
pub const ROUTE_CRITERIA: &str = "/criteria";

/// 单资源路径（`{id}`）。
pub const ROUTE_COURSE: &str = "/courses/{id}";
pub const ROUTE_LESSON: &str = "/lessons/{id}";
pub const ROUTE_SCENE: &str = "/scenes/{id}";
pub const ROUTE_CRITERION: &str = "/criteria/{id}";

/// 子资源路径。
pub const ROUTE_COURSE_LESSONS: &str = "/courses/{courseId}/lessons";
pub const ROUTE_LESSON_SCENES: &str = "/lessons/{lessonId}/scenes";
pub const ROUTE_LESSON_CRITERIA: &str = "/lessons/{lessonId}/criteria";
pub const ROUTE_SCENE_CRITERIA: &str = "/scenes/{sceneId}/criteria";

fn fill(route: &str, key: &str, value: &str) -> String {
    route.replace(&format!("{{{key}}}"), value)
}

/// 指定课程的路径。
pub fn course_path(id: &str) -> String {
    fill(ROUTE_COURSE, "id", id)
}

/// 指定课时的路径。
pub fn lesson_path(id: &str) -> String {
    fill(ROUTE_LESSON, "id", id)
}

/// 指定场景的路径。
pub fn scene_path(id: &str) -> String {
    fill(ROUTE_SCENE, "id", id)
}

/// 指定验收标准的路径。
pub fn criterion_path(id: &str) -> String {
    fill(ROUTE_CRITERION, "id", id)
}

/// 课程课时列表的路径。
pub fn course_lessons_path(course_id: &str) -> String {
    fill(ROUTE_COURSE_LESSONS, "courseId", course_id)
}

/// 课时场景列表的路径。
pub fn lesson_scenes_path(lesson_id: &str) -> String {
    fill(ROUTE_LESSON_SCENES, "lessonId", lesson_id)
}

/// 课时级验收标准列表的路径。
pub fn lesson_criteria_path(lesson_id: &str) -> String {
    fill(ROUTE_LESSON_CRITERIA, "lessonId", lesson_id)
}

/// 场景级验收标准列表的路径。
pub fn scene_criteria_path(scene_id: &str) -> String {
    fill(ROUTE_SCENE_CRITERIA, "sceneId", scene_id)
}
