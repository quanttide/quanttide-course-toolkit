import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ContentGate } from '../src/index'

afterEach(cleanup)

describe('ContentGate', () => {
  it('已就绪时直接渲染子节点，不调用 load', () => {
    const load = vi.fn()
    render(
      <ContentGate hasContent={() => true} load={load} reload={vi.fn()}>
        <p>内容</p>
      </ContentGate>,
    )
    expect(screen.getByText('内容')).toBeTruthy()
    expect(load).not.toHaveBeenCalled()
  })

  it('装载中显示骨架，成功后就绪', async () => {
    let resolve!: () => void
    const load = vi.fn(() => new Promise<void>((r) => (resolve = r)))
    render(
      <ContentGate hasContent={() => false} load={load} reload={vi.fn()}>
        <p>内容</p>
      </ContentGate>,
    )
    expect(screen.getByText('正在加载课程内容…')).toBeTruthy()
    resolve()
    expect(await screen.findByText('内容')).toBeTruthy()
  })

  it('失败显示文案，重试成功后恢复', async () => {
    const reload = vi.fn(() => Promise.resolve())
    render(
      <ContentGate
        hasContent={() => false}
        load={() => Promise.reject(new Error('加载炸了'))}
        reload={reload}
        errorMessage={(error) => `失败：${(error as Error).message}`}
      >
        <p>内容</p>
      </ContentGate>,
    )
    expect(await screen.findByText('失败：加载炸了')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '重新加载' }))
    expect(await screen.findByText('内容')).toBeTruthy()
    expect(reload).toHaveBeenCalledTimes(1)
  })
})
