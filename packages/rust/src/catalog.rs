//! 课程清单取法：解析两张表、按段分组、按课程键或课时 slug 查找。
use serde::Deserialize;

use crate::course::Course;
use crate::lesson::Lesson;

/// 课程四段的先后顺序。
pub const LEVELS: [&str; 4] = ["通识", "学科", "领域", "职业"];

/// 一段课：段名与段里的课程引用。
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct LevelGroup<'a> {
    pub level: &'static str,
    pub courses: Vec<&'a Course>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct RawCourseList {
    courses: Vec<Course>,
    lessons: Vec<Lesson>,
}

/// 解析课程清单：`courses` 与 `lessons` 两张表，课时按 `courseId` 挂到课程上。
///
/// 非对象、缺表或字段不符时返回 `serde_json::Error`。
pub fn parse_courses(json: &str) -> Result<Vec<Course>, serde_json::Error> {
    let mut raw: RawCourseList = serde_json::from_str(json)?;
    for course in &mut raw.courses {
        course.attach_lessons(&raw.lessons);
    }
    Ok(raw.courses)
}

/// 按 [`LEVELS`] 顺序分组；空段不出现。
pub fn group_by_level(courses: &[Course]) -> Vec<LevelGroup<'_>> {
    LEVELS
        .iter()
        .copied()
        .filter_map(|level| {
            let group: Vec<&Course> = courses
                .iter()
                .filter(|course| course.level == level)
                .collect();
            if group.is_empty() {
                None
            } else {
                Some(LevelGroup {
                    level,
                    courses: group,
                })
            }
        })
        .collect()
}

/// 按路由短名找课程；找不到返回 `None`。
pub fn get_course<'a>(courses: &'a [Course], name: &str) -> Option<&'a Course> {
    courses.iter().find(|course| course.name == name)
}

/// 这门课的课时，按挂载顺序。
pub fn lessons_of(course: &Course) -> &[Lesson] {
    course.lessons()
}

/// 课时落位：嵌套目录取课时目录名，平铺课件取文件名（去掉 `.html`）。
pub fn lesson_slug(content: &str) -> &str {
    let parts: Vec<&str> = content.split('/').collect();
    if parts.len() > 2 {
        parts[parts.len() - 2]
    } else {
        let last = parts.last().copied().unwrap_or("");
        last.strip_suffix(".html").unwrap_or(last)
    }
}

/// 按路由里的课时 slug 找课时；找不到返回 `None`。
pub fn get_lesson<'a>(lessons: &'a [Lesson], slug: &str) -> Option<&'a Lesson> {
    lessons
        .iter()
        .find(|lesson| lesson_slug(&lesson.content) == slug)
}
