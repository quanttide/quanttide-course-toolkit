import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { SWRConfig } from 'swr'
import { ContentGate } from '../src/index'

afterEach(cleanup)

function renderGate(ui: React.ReactNode) {
  return render(<SWRConfig value={{ provider: () => new Map() }}>{ui}</SWRConfig>)
}

describe('ContentGate', () => {
  it('已有数据时直接渲染子节点，不调用 fetcher', () => {
    const fetcher = vi.fn()
    renderGate(
      <ContentGate queryKey="ready" fetcher={fetcher} fallbackData="内容">
        <p>内容</p>
      </ContentGate>,
    )
    expect(screen.getByText('内容')).toBeTruthy()
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('装载中显示骨架，成功后就绪', async () => {
    let resolve!: (value: string) => void
    const fetcher = vi.fn(() => new Promise<string>((r) => (resolve = r)))
    renderGate(
      <ContentGate queryKey="loading" fetcher={fetcher}>
        <p>内容</p>
      </ContentGate>,
    )
    expect(screen.getByText('正在加载课程内容…')).toBeTruthy()
    resolve('内容')
    expect(await screen.findByText('内容')).toBeTruthy()
  })

  it('失败显示文案，重试成功后恢复', async () => {
    const fetcher = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new Error('加载炸了'))
      .mockResolvedValueOnce('内容')
    renderGate(
      <ContentGate
        queryKey="retry"
        fetcher={fetcher}
        errorMessage={(error) => `失败：${(error as Error).message}`}
      >
        <p>内容</p>
      </ContentGate>,
    )
    expect(await screen.findByText('失败：加载炸了')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '重新加载' }))
    expect(await screen.findByText('内容')).toBeTruthy()
    expect(fetcher).toHaveBeenCalledTimes(2)
  })
})
