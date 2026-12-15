// 内容闸门：装载期间给骨架，失败给提示与重试——不白屏，也不拿旧数据凑。
// 装载与缓存的状态归使用方，本组件只负责「加载中 / 失败可重试 / 就绪」三段式呈现。
import { useCallback, useEffect, useState, type ReactNode } from 'react'

export interface ContentGateProps {
  /** 内容是否已就绪（命中缓存时直接渲染子节点） */
  hasContent: () => boolean
  /** 首次装载 */
  load: () => Promise<unknown>
  /** 失败后的重试装载 */
  reload: () => Promise<unknown>
  /** 装载中提示文案 */
  loadingText?: string
  /** 失败文案转换；缺省取错误对象的 message，再兜底通用文案 */
  errorMessage?: (error: unknown) => string
  children: ReactNode
}

function defaultMessage(error: unknown): string {
  return error instanceof Error && error.message ? error.message : '内容加载失败，请检查网络后重试'
}

export function ContentGate({
  hasContent,
  load,
  reload,
  loadingText = '正在加载课程内容…',
  errorMessage = defaultMessage,
  children,
}: ContentGateProps) {
  const [state, setState] = useState<{ phase: 'loading' } | { phase: 'ready' } | { phase: 'failed'; message: string }>(
    () => (hasContent() ? { phase: 'ready' } : { phase: 'loading' }),
  )

  // 装载只经 promise 回调改状态：effect 体内同步 setState 会触发级联渲染
  const start = useCallback(() => {
    void load().then(
      () => setState({ phase: 'ready' }),
      (error: unknown) => setState({ phase: 'failed', message: errorMessage(error) }),
    )
  }, [load, errorMessage])

  const retry = useCallback(() => {
    setState({ phase: 'loading' })
    void reload().then(
      () => setState({ phase: 'ready' }),
      (error: unknown) => setState({ phase: 'failed', message: errorMessage(error) }),
    )
  }, [reload, errorMessage])

  useEffect(() => {
    if (!hasContent()) {
      start()
    }
  }, [hasContent, start])

  if (state.phase === 'ready') {
    return <>{children}</>
  }

  return (
    <div className="contentGate" role="status">
      {state.phase === 'loading' ? (
        <p className="contentGateText">{loadingText}</p>
      ) : (
        <>
          <p className="contentGateText">{state.message}</p>
          <button type="button" className="contentGateRetry" onClick={retry}>
            重新加载
          </button>
        </>
      )}
    </div>
  )
}
