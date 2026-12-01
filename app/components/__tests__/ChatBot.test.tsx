import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ChatBot from '../ChatBot'

const mockFetch = vi.fn()
global.fetch = mockFetch

// jsdom does not implement scrollIntoView
window.HTMLElement.prototype.scrollIntoView = vi.fn()

const ask = (question: string) => {
  const input = screen.getByRole('textbox')
  fireEvent.change(input, { target: { value: question } })
  fireEvent.submit(input.closest('form')!)
}

describe('ChatBot Component', () => {
  beforeEach(() => {
    mockFetch.mockReset()
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  it('calls /answer with the encoded, trimmed query', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true, json: async () => ({ answer: '24 days', sources: [] }) })
    render(<ChatBot />)
    ask('  leave & holidays?  ')
    await waitFor(() => expect(screen.getByText('24 days')).toBeDefined())
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:3006/answer?query=leave%20%26%20holidays%3F')
  })

  it('renders source filenames and relevance from the backend shape', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        answer: '24 days',
        sources: [{ text: 'Annual leave is 24 days.', score: 0.8123, filename: 'handbook.pdf' }],
      }),
    })
    render(<ChatBot />)
    ask('How much leave?')
    await waitFor(() => expect(screen.getByText(/handbook\.pdf/)).toBeDefined())
    expect(screen.getByText(/relevance: 81%/)).toBeDefined()
    expect(screen.queryByText(/undefined/)).toBeNull()
  })

  it('lists each source file once, with its best score', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        answer: 'B2',
        sources: [
          { text: 'a', score: 0.4, filename: 'handbook.pdf' },
          { text: 'b', score: 0.72, filename: 'policy.docx' },
          { text: 'c', score: 0.6, filename: 'handbook.pdf' },
        ],
      }),
    })
    render(<ChatBot />)
    ask('Where can I park?')
    await waitFor(() => expect(screen.getByText(/policy\.docx/)).toBeDefined())
    expect(screen.getAllByText(/handbook\.pdf/)).toHaveLength(1)
    expect(screen.getByText(/handbook\.pdf.*relevance: 60%/)).toBeDefined()
  })

  it('shows the backend error message on failure', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 503,
      json: async () => ({ error: 'The OpenAI account has no credits left. Add billing credits to continue.' }),
    })
    render(<ChatBot />)
    ask('anything')
    await waitFor(() => expect(screen.getByRole('alert').textContent).toMatch(/no credits left/))
  })

  it('shows a clear message when the backend is unreachable', async () => {
    mockFetch.mockRejectedValueOnce(new TypeError('Failed to fetch'))
    render(<ChatBot />)
    ask('anything')
    await waitFor(() => expect(screen.getByRole('alert').textContent).toMatch(/Cannot reach the backend/))
  })
})
