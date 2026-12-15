// 学习云（quanttide 学习域）契约模型：班级、报名、学员任务进度与提交。
// 这些数据不属于课程云内容实体，也不归 qtclass 内容事实源；
// 当前通过 qtclass-provider 的 /content 载荷作为快照下发，字段以学习云契约为准。
import type { CourseKey } from '../course/models.js'

/** 班级状态 */
export type CohortStatus = 'recruiting' | 'running' | 'closed'

/** 班级：学习云实体，通过课程键挂到课程上 */
export interface Cohort {
  /** 班级唯一标识，如 'ai-programming-1' */
  id: string
  /** 关联课程键（课程云 Course.name / 课堂课程 slug） */
  course: CourseKey
  /** 期名，如「首期」 */
  name: string
  status: CohortStatus
  /** 开班日期，如「11 月 25 日」；没有事实不写 */
  start?: string
  /** 限额，如「免费 3~5 名 · 付费 15 名」；没有事实不写 */
  quota?: string
  /** 报名窗口，如「每月 20 日至次月 10 日」 */
  window?: string
  /** 报名条件：按新规则交成品 */
  apply?: string
  /** 报名入口；没有事实就省略 */
  signup?: { label: string; href: string }
  /** 补充说明 */
  note?: string
  /** 学习管理信息分组：组织与晋升、结课与证明、交作业一类，按标签成组渲染 */
  sections?: { label: string; items: string[] }[]
}

export const COHORT_STATUS_LABEL: Record<CohortStatus, string> = {
  recruiting: '招生中',
  running: '进行中',
  closed: '已结课',
}

/** 报名记录：学习云实体，不属于静态课堂内容载荷 */
export interface Enrollment {
  subject: string
  username: string
  cohortId: string
  createdAt: string
}

export type TaskStatus = 'todo' | 'doing' | 'submitted' | 'returned' | 'passed'

/** 任务状态机：表示学员对任务的完成进度，不是任务定义字段 */
export const TASK_STATUSES: { key: TaskStatus; label: string }[] = [
  { key: 'todo', label: '待做' },
  { key: 'doing', label: '进行' },
  { key: 'submitted', label: '已交' },
  { key: 'returned', label: '退回' },
  { key: 'passed', label: '通过' },
]

export function statusLabel(status: TaskStatus): string {
  return TASK_STATUSES.find((item) => item.key === status)?.label ?? status
}

/** 任务进度：学员对某任务的完成状态（学习云实体；当前随内容快照下发） */
export interface TaskProgress {
  taskSlug: string
  status: TaskStatus
}

/** 任务提交：学员提交的成果及验收状态（预留类型，归学习云） */
export interface TaskSubmission {
  taskSlug: string
  enrollmentId: string
  status: TaskStatus
}

/** 学习云快照：qtclass-provider 当前随 /content 下发的学习云数据切片 */
export interface LearningSnapshot {
  cohorts: Cohort[]
  taskProgress: TaskProgress[]
}
