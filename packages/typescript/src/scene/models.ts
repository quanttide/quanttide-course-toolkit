// 场景领域模型：课时里的一段内容，互动课时的基本单元。
import type { CriterionId } from '../criterion/models.js'
import type { LessonId } from '../lesson/models.js'

/** 场景做不下去时的救援方案：什么情况、怎么救 */
export interface Fallback {
  /** 卡住的情形（人类可读） */
  title: string
  /** 处置办法（怎么救回来） */
  description: string
}

/** 场景内的操作步骤 */
export interface Step {
  order: number
  content: string
}

/** 场景内的分支选项，用户选择后跳转到目标场景 */
export interface Choice {
  label: string
  targetSceneId: string
}

/** 场景：课时里的一段内容，互动课时的基本单元 */
export interface Scene {
  id: string
  /** 所属课时 */
  lessonId: LessonId
  /** 场景标题 */
  title?: string
  slug: string
  /** 本段视频地址；图文场景不填，不用空字符串表示缺失 */
  videoUrl?: string
  /** 场景正文（Markdown；视频场景留空） */
  body?: string
  /** 操作步骤列表 */
  steps?: Step[]
  /** 验证方式 */
  verifyTip?: string
  /** 做不下去时的救援方案 */
  fallback?: Fallback
  /** 分支选项（空数组表示终结） */
  choices: Choice[]
  /** 排序序号（场景顺序） */
  sortOrder?: number
  /** 引用本场景完成的验收标准 ID 列表；Criterion 为唯一事实源 */
  criteria?: CriterionId[]
}
