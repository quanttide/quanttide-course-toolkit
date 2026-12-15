//! 课时模型：课程清单里的课时条目与课程服务返回的课时内容。
use serde::{Deserialize, Serialize};

/// 课时：课程清单 `lessons` 表的一项，按 `courseId` 归到课程上。
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Lesson {
    /// 课时标题。
    pub title: String,
    /// 课程服务里的课时 ID；只有结构化正文的课时才有。
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub id: Option<String>,
    /// 所属课程的 ID（库里的外键）。
    pub course_id: String,
    /// 课件路径，相对课程仓的 profile 目录。
    pub content: String,
}

/// 课程服务返回的课时内容实体：带正文描述与验收配置。
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct LessonContent {
    pub id: String,
    /// 所属课程 ID（课程云 `Course.id`）。
    pub course_id: String,
    pub title: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub description: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub sort_order: Option<i32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub status: Option<String>,
    /// 课时验收的判定方式。
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub method: Option<String>,
    /// 课时验收未通过时的处置。
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub on_fail: Option<String>,
    /// 课时级验收标准 ID 引用。
    #[serde(default)]
    pub criteria: Vec<String>,
}
