// 课程服务（provider）客户端：课时正文与验收标准是内容实体，事实源在课程服务。
// 基址由使用方注入（站点与 API 可能不同源），本包不读构建期环境变量。
import type { Criterion } from '../criterion/models.js'
import type { LessonContent } from '../lesson/models.js'
import type { Scene } from '../scene/models.js'

export interface CourseClientOptions {
  /** 课程服务地址；默认同源空串 */
  baseUrl?: string
}

export class CourseClient {
  private readonly baseUrl: string

  constructor(options: CourseClientOptions = {}) {
    this.baseUrl = (options.baseUrl ?? '').replace(/\/$/, '')
  }

  /** 课时内容；不存在时抛错（由调用方展示错误，或按业务决定是否回退成品课件） */
  fetchLesson(lessonId: string): Promise<LessonContent> {
    return this.getJSON<LessonContent>(`/lessons/${encodeURIComponent(lessonId)}`)
  }

  /** 课时下的场景，服务端已按 sortOrder 升序 */
  fetchScenes(lessonId: string): Promise<Scene[]> {
    return this.getJSON<Scene[]>(`/lessons/${encodeURIComponent(lessonId)}/scenes`)
  }

  /** 课时级 + 场景级验收标准 */
  fetchCriteria(lessonId: string): Promise<Criterion[]> {
    return this.getJSON<Criterion[]>(`/lessons/${encodeURIComponent(lessonId)}/criteria`)
  }

  private async getJSON<T>(path: string): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) {
      throw new Error(`课程服务返回 ${res.status}`)
    }
    return (await res.json()) as T
  }
}
