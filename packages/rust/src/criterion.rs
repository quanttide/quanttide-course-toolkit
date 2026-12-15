//! 验收标准模型：课程研发阶段定义，跨领域对接的原子单元。
use serde::{Deserialize, Serialize};

/// 验收标准：学习云 `completion.criterion_id` 直连本实体 ID。
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Criterion {
    pub id: String,
    /// 所属课时。
    pub lesson_id: String,
    /// 所属场景；空表示课时级验收标准。
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub scene_id: Option<String>,
    /// 标准名称。
    pub title: String,
    /// 判定规则（什么算做对）。
    pub description: String,
}
