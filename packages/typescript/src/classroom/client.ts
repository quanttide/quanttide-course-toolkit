// 课堂内容服务客户端：一次 GET /content 取六类内容，按版本校验后返回。
import { ContentError, type Content } from './models.js'
import { parseContent } from './validation.js'

export interface ClassroomClientOptions {
  /** 课堂内容服务地址；默认同源空串 */
  baseUrl?: string
}

export class ClassroomClient {
  private readonly baseUrl: string

  constructor(options: ClassroomClientOptions = {}) {
    this.baseUrl = (options.baseUrl ?? '').replace(/\/$/, '')
  }

  /** 装载课堂内容：GET /content */
  async fetchContent(): Promise<Content> {
    let resp: Response
    try {
      resp = await fetch(`${this.baseUrl}/content`, {
        headers: { Accept: 'application/json' },
      })
    } catch (error) {
      const message = error instanceof Error && error.message ? error.message : '内容服务不可用'
      throw new ContentError(message, undefined, 'network')
    }
    if (!resp.ok) {
      throw new ContentError('内容加载失败', resp.status, 'http')
    }
    let body: unknown
    try {
      body = await resp.json()
    } catch {
      throw new ContentError('内容载荷不是合法 JSON', undefined, 'parse')
    }
    return parseContent(body)
  }
}
