//! 课程模型：课程清单里的课程实体。
use serde::{Deserialize, Serialize};

use crate::lesson::Lesson;

/// 课程：课程清单 `courses` 表的一项。
///
/// 课时不写在课程 JSON 上：`lessons` 由 [`Course::attach_lessons`] 按
/// `courseId` 挂上来，序列化时跳过。
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Course {
    /// 课程 ID（UUID），跨系统认课用。
    pub id: String,
    /// 课程名。
    pub title: String,
    /// 路由短名（课程键），与显示名分开。
    pub name: String,
    /// 所属段：通识 / 学科 / 领域 / 职业。
    pub level: String,
    /// 课程介绍。
    pub description: String,
    #[serde(skip)]
    lessons: Vec<Lesson>,
}

impl Course {
    /// 构造一门课程，初始没有课时。
    pub fn new(
        id: impl Into<String>,
        title: impl Into<String>,
        name: impl Into<String>,
        level: impl Into<String>,
        description: impl Into<String>,
    ) -> Self {
        Self {
            id: id.into(),
            title: title.into(),
            name: name.into(),
            level: level.into(),
            description: description.into(),
            lessons: Vec::new(),
        }
    }

    /// 这门课的课时，按挂载顺序。
    pub fn lessons(&self) -> &[Lesson] {
        &self.lessons
    }

    /// 按 `courseId` 把课时挂到这门课上；挂不上的不出现。
    pub fn attach_lessons(&mut self, lessons: &[Lesson]) {
        self.lessons = lessons
            .iter()
            .filter(|lesson| lesson.course_id == self.id)
            .cloned()
            .collect();
    }
}
