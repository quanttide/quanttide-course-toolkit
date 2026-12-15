//! 场景模型：课时里的一段内容，互动课时的基本单元。
use serde::{Deserialize, Serialize};

/// 场景做不下去时的救援方案：什么情况、怎么救。
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Fallback {
    /// 卡住的情形（人类可读）。
    pub title: String,
    /// 处置办法（怎么救回来）。
    pub description: String,
}

/// 场景内的操作步骤。
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct Step {
    pub order: i32,
    pub content: String,
}

/// 场景内的分支选项，用户选择后跳转到目标场景。
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Choice {
    pub label: String,
    pub target_scene_id: String,
}

/// 场景：课时里的一段内容，互动课时的基本单元。
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Scene {
    pub id: String,
    /// 所属课时。
    pub lesson_id: String,
    /// 场景标题。
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub title: Option<String>,
    pub slug: String,
    /// 本段视频地址；图文场景不填，不用空字符串表示缺失。
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub video_url: Option<String>,
    /// 场景正文（Markdown；视频场景留空）。
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub body: Option<String>,
    /// 操作步骤列表。
    #[serde(default)]
    pub steps: Vec<Step>,
    /// 验证方式。
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub verify_tip: Option<String>,
    /// 做不下去时的救援方案。
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub fallback: Option<Fallback>,
    /// 分支选项（空数组表示终结场景）。
    #[serde(default)]
    pub choices: Vec<Choice>,
    /// 排序序号（场景顺序）。
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub sort_order: Option<i32>,
    /// 引用本场景完成的验收标准 ID 列表。
    #[serde(default)]
    pub criteria: Vec<String>,
}
