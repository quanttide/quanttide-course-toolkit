// 课时领域模型：课程清单里的 Lesson 与课程服务里的 LessonContent 是两种读法，
// 前者用于课程页目录，后者是带正文与验收配置的课时内容。
import type { CourseId } from '../course/models.js'
import type { CriterionId } from '../criterion/models.js'

/** 课时 ID：课程云 Lesson.id，结构化正文的课时才有 */
export type LessonId = string

/** 课时：课程清单 lessons 表的一项，按 courseId 归到课程上 */
export interface Lesson {
  /** 课时标题，课程页列表与课时页页眉用 */
  title: string
  /** 课程服务里的课时 ID；只有结构化正文的课时才有，成品课件课时没有 */
  id?: LessonId
  /** 所属课程的 ID（库里的外键） */
  courseId: CourseId
  /** 课件路径，相对课程仓的 profile 目录 */
  content: string
}

/** 课程服务返回的课时内容实体：与清单里的 Lesson 是两回事，带正文与验收配置 */
export interface LessonContent {
  id: LessonId
  /** 所属课程 ID（课程云 Course.id） */
  courseId: CourseId
  title: string
  description?: string
  sortOrder?: number
  status?: string
  /** 课时验收的判定方式 */
  method?: string
  /** 课时验收未通过时的处置 */
  onFail?: string
  /** 课时级验收标准 ID 列表；验收标准实体以 Criterion 为单一事实源 */
  criteria?: CriterionId[]
}
