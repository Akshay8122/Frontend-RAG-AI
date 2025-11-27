import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import UploadForm from '../UploadForm'

// Mock fetch API
const mockFetch = vi.fn()
global.fetch = mockFetch

describe('UploadForm Component', () => {
  beforeEach(() => {
    // Reset the mock before each test
    mockFetch.mockReset()
    
    // Mock window.alert
    vi.spyOn(window, 'alert').mockImplementation(() => {})
  })

  it('renders the upload form correctly', () => {
    const { container } = render(<UploadForm />)
    
    // Check if button exists
    const uploadButton = screen.getByRole('button', { name: /upload/i })
    expect(uploadButton).toBeDefined()
    expect(uploadButton.textContent).toBe('Upload')
    
    // Check if the file input exists and has correct accept attribute
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement
    expect(fileInput).toBeDefined()
    expect(fileInput.getAttribute('accept')).toBe('.pdf,.txt,.docx')
  })

  it('shows alert when form is submitted without a file', async () => {
    render(<UploadForm />)
    
    // Try submitting the form without selecting a file
    const submitButton = screen.getByRole('button', { name: /upload/i })
    fireEvent.click(submitButton)
    
    // Check if alert was called with the correct message
    expect(window.alert).toHaveBeenCalledWith('Please select a file first')
  })

  it('uploads file and shows success message on successful upload', async () => {
    // Mock successful fetch response
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ filename: 'test-file.pdf' }),
    })
    
    const { container } = render(<UploadForm />)
    
    // Create a mock file
    const file = new File(['test content'], 'test-file.pdf', { type: 'application/pdf' })
    
    // Select the file
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement
    fireEvent.change(fileInput, { target: { files: [file] } })
    
    // Submit the form
    const submitButton = screen.getByRole('button', { name: /upload/i })
    fireEvent.click(submitButton)
    
    // Check if fetch was called correctly
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:3006/upload', {
      method: 'POST',
      body: expect.any(FormData),
    })
    
    // Check if loading status is displayed
    const loadingStatus = screen.getByText('Uploading...')
    expect(loadingStatus).toBeDefined()
    
    // Wait for success message
    await waitFor(() => {
      const successMessage = screen.getByText('✅ File uploaded successfully: test-file.pdf')
      expect(successMessage).toBeDefined()
    })
  })

  it('shows error message on failed upload', async () => {
    // Mock failed fetch response
    mockFetch.mockResolvedValueOnce({
      ok: false,
    })
    
    const { container } = render(<UploadForm />)
    
    // Create a mock file
    const file = new File(['test content'], 'test-file.pdf', { type: 'application/pdf' })
    
    // Select the file
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement
    fireEvent.change(fileInput, { target: { files: [file] } })
    
    // Submit the form
    const submitButton = screen.getByRole('button', { name: /upload/i })
    fireEvent.click(submitButton)
    
    // Wait for error message
    await waitFor(() => {
      const errorMessage = screen.getByText('❌ Upload failed')
      expect(errorMessage).toBeDefined()
    })
  })

  it('handles network errors during upload', async () => {
    // Mock network error
    mockFetch.mockRejectedValueOnce(new Error('Network error'))
    
    const { container } = render(<UploadForm />)
    
    // Create a mock file
    const file = new File(['test content'], 'test-file.pdf', { type: 'application/pdf' })
    
    // Select the file
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement
    fireEvent.change(fileInput, { target: { files: [file] } })
    
    // Submit the form
    const submitButton = screen.getByRole('button', { name: /upload/i })
    fireEvent.click(submitButton)
    
    // Wait for error message
    await waitFor(() => {
      const errorMessage = screen.getByText('❌ Upload failed')
      expect(errorMessage).toBeDefined()
    })
  })
})
