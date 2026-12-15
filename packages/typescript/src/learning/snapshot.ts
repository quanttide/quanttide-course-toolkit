// 学习云快照的纯函数取法：只按快照字段取，不关心它由哪个内容源装载。
import type { LearningSnapshot, TaskProgress } from './models.js'

/** 全部班级快照，按记录先后 */
export function allCohorts(snapshot: LearningSnapshot) {
  return snapshot.cohorts
}

/** 某门课程下的班级快照，按记录先后 */
export function cohortsOf(snapshot: LearningSnapshot, courseSlug: string) {
  return snapshot.cohorts.filter((item) => item.course === courseSlug)
}

/** 按 id 找班级快照；找不到返回 undefined，由调用方降级 */
export function cohortById(snapshot: LearningSnapshot, id: string) {
  return snapshot.cohorts.find((item) => item.id === id)
}

/** 全部任务进度快照 */
export function allTaskProgress(snapshot: LearningSnapshot): TaskProgress[] {
  return snapshot.taskProgress
}

/** 某任务的学员进度快照；找不到返回 undefined */
export function taskProgressOf(
  snapshot: LearningSnapshot,
  taskSlug: string,
): TaskProgress | undefined {
  return snapshot.taskProgress.find((item) => item.taskSlug === taskSlug)
}
