// 量潮课程领域 TypeScript SDK：课程云、学习云与课堂展示三块契约的统一入口。
// 模块边界：
// - course/：课程云事实（课程、课时、场景、验收标准、课程清单与 CourseClient）；
// - learning/：学习云事实（班级、报名、学员任务进度与提交）；
// - classroom/：qtclass-provider 课堂展示投影、聚合载荷、校验与 ClassroomClient。
export { CourseClient } from './course/client.js'
export type { CourseClientOptions } from './course/client.js'
export {
  allCourses,
  getCourse,
  getLesson,
  groupByLevel,
  lessonSlug,
  lessonsOf,
  loadCourseList,
  parseCourseList,
} from './course/catalog.js'
export { LEVELS } from './course/models.js'
export type {
  Choice,
  Course,
  CourseId,
  CourseKey,
  CourseList,
  Criterion,
  CriterionId,
  Fallback,
  Lesson,
  LessonDetail,
  Level,
  LevelGroup,
  Scene,
  Step,
} from './course/models.js'
export {
  COHORT_STATUS_LABEL,
  TASK_STATUSES,
  statusLabel,
} from './learning/models.js'
export type {
  Cohort,
  CohortStatus,
  Enrollment,
  LearningSnapshot,
  TaskProgress,
  TaskStatus,
  TaskSubmission,
} from './learning/models.js'
export {
  allCohorts,
  allTaskProgress,
  cohortById,
  cohortsOf,
  taskProgressOf,
} from './learning/snapshot.js'
export {
  ContentError,
  SUPPORTED_CONTENT_VERSION,
  allClassroomCourses,
  allClassroomLessons,
  allTasks,
  classroomCourseBySlug,
  classroomLessonByName,
  examplesOf,
  publishedClassroomLessonsOf,
} from './classroom/models.js'
export type {
  ClassroomCourse,
  ClassroomLesson,
  Content,
  ContentErrorKind,
  Difficulty,
  Example,
  LessonBlock,
  LessonStatus,
  LessonStep,
  Task,
  TaskDetail,
} from './classroom/models.js'
export { ClassroomClient } from './classroom/client.js'
export type { ClassroomClientOptions } from './classroom/client.js'
export { parseContent } from './classroom/validation.js'
