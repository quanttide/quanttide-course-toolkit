// 验收标准领域模型：课程研发阶段定义，跨领域对接的原子单元。
import type { LessonId } from '../lesson/models.js'

/** 验收标准 ID：Criterion 实体自身 ID，学习云 completion.criterion_id 直连 */
export type CriterionId = string

/** 验收标准：课程研发阶段定义，跨领域对接的原子单元 */
export interface Criterion {
  id: CriterionId
  /** 所属课时 */
  lessonId: LessonId
  /** 所属场景（场景级验收标准；空表示课时级） */
  sceneId?: string
  /** 标准名称（人类可读，用于展示与检索） */
  title: string
  /** 判定规则（什么算做对） */
  description: string
}
