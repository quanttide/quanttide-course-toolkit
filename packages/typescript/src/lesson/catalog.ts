// 课时的清单取法：按外键归到课程、按路由 slug 落位。
import type { CourseList } from '../course/models.js'
import type { Course } from '../course/models.js'
import type { Lesson } from './models.js'

/** 这门课的课时，按清单里的顺序 */
export function lessonsOf(list: CourseList, course: Course): Lesson[] {
  return list.lessons.filter((lesson) => lesson.courseId === course.id)
}

/**
 * 课时落位：content 是 profile 仓里的相对路径，站内按 courses/<目录>/lessons/<课时> 落位。
 * 嵌套课时（如 vibe-coding/phase1-intro/lesson1-hello-world/x.html）取课时目录名，
 * 平铺课件（如 vibe-working/hello-world.html）取文件名。
 */
export function lessonSlug(content: string): string {
  const parts = content.split('/')
  return parts.length > 2 ? parts[parts.length - 2] : parts[parts.length - 1].replace(/\.html$/, '')
}

/** 按路由里的课时 slug 找课时；找不到返回 undefined */
export function getLesson(lessons: Lesson[], lessonSlugValue: string): Lesson | undefined {
  return lessons.find((item) => lessonSlug(item.content) === lessonSlugValue)
}
