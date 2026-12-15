// 内容闸门：装载、失败重试与缓存交给 SWR，本组件只负责「加载中 / 失败可重试 / 就绪」三段式呈现。
import type { ReactNode } from 'react'
import useSWR, { type Key } from 'swr'

export interface ContentGateProps<T = unknown> {
  /** SWR 缓存键：同键共享缓存与请求去重 */
  queryKey: Key
  /** 装载函数 */
  fetcher: () => Promise<T>
  /** 已就绪时的初始数据（命中既有缓存时直接渲染子节点，不再请求） */
  fallbackData?: T
  /** 装载中提示文案 */
  loadingText?: string
  /** 失败文案转换；缺省取错误对象的 message，再兜底通用文案 */
  errorMessage?: (error: unknown) => string
  /** 就绪后的内容；可传函数以读取当前数据 */
  children: ReactNode | ((data: T) => ReactNode)
}

function defaultMessage(error: unknown): string {
  return error instanceof Error && error.message ? error.message : '内容加载失败，请检查网络后重试'
}

export function ContentGate<T>({
  queryKey,
  fetcher,
  fallbackData,
  loadingText = '正在加载课程内容…',
  errorMessage = defaultMessage,
  children,
}: ContentGateProps<T>) {
  const { data, error, isValidating, mutate } = useSWR<T>(queryKey, fetcher, {
    fallbackData,
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    shouldRetryOnError: false,
  })

  if (data !== undefined) {
    return <>{typeof children === 'function' ? children(data) : children}</>
  }

  const failed = error !== undefined && !isValidating

  return (
    <div className="contentGate" role="status">
      {failed ? (
        <>
          <p className="contentGateText">{errorMessage(error)}</p>
          <button
            type="button"
            className="contentGateRetry"
            onClick={() => void mutate().catch(() => undefined)}
          >
            重新加载
          </button>
        </>
      ) : (
        <p className="contentGateText">{loadingText}</p>
      )}
    </div>
  )
}
