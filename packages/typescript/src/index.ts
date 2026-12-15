// 量潮课程云 TypeScript SDK：课程、课时、场景、验收标准与课程清单。
// 课程云事实源模型只包含 Course / Lesson / Scene / Criterion；
// 学习云（班级、报名、任务进度）、众包（任务）与课堂展示投影不在本包范围。
export { CourseClient } from './course/client.js'
export type { CourseClientOptions } from './course/client.js'
export {
  allCourses,
  getCourse,
  groupByLevel,
  loadCourseList,
  parseCourseList,
} from './course/catalog.js'
export { getLesson, lessonSlug, lessonsOf } from './lesson/catalog.js'
export { LEVELS } from './course/models.js'
export type { Course, CourseId, CourseKey, CourseList, Level, LevelGroup } from './course/models.js'
export type { Lesson, LessonContent, LessonId } from './lesson/models.js'
export type { Choice, Fallback, Scene, Step } from './scene/models.js'
export type { Criterion, CriterionId } from './criterion/models.js'
