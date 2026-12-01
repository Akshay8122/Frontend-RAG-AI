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
    const uploadButton = screen.getByRole('button', { name: /upload file/i })
    expect(uploadButton).toBeDefined()
    
    // Check if the file input exists and has correct accept attribute
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement
    expect(fileInput).toBeDefined()
    expect(fileInput.getAttribute('accept')).toBe('.pdf,.txt,.docx')
  })

  it('disables submit button when no file is selected', () => {
    render(<UploadForm />)
    
    // Check that the submit button is disabled when no file is selected
    const submitButton = screen.getByRole('button', { name: /upload file/i })
    expect(submitButton.hasAttribute('disabled')).toBe(true)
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
    const submitButton = screen.getByRole('button', { name: /upload file/i })
    fireEvent.click(submitButton)
    
    // Check if fetch was called correctly
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:3006/upload', {
      method: 'POST',
      body: expect.any(FormData),
    })
    
    // Check if loading status is displayed
    const loadingStatus = screen.getByText('📤 Uploading...')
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
    const submitButton = screen.getByRole('button', { name: /upload file/i })
    fireEvent.click(submitButton)
    
    // Wait for error message
    await waitFor(() => {
      const errorMessage = screen.getByText(/❌ Upload failed/)
      expect(errorMessage).toBeDefined()
    })
  })

  it('shows the backend error message when the server rejects the file', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({ error: 'No extractable text found in the file (scanned PDFs are not supported).' }),
    })
    const { container } = render(<UploadForm />)
    const file = new File(['%PDF'], 'scan.pdf', { type: 'application/pdf' })
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement
    fireEvent.change(fileInput, { target: { files: [file] } })
    fireEvent.click(screen.getByRole('button', { name: /upload file/i }))
    await waitFor(() => {
      expect(screen.getByText(/❌ Upload failed: No extractable text/)).toBeDefined()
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
    const submitButton = screen.getByRole('button', { name: /upload file/i })
    fireEvent.click(submitButton)
    
    // Wait for error message
    await waitFor(() => {
      const errorMessage = screen.getByText(/❌ Upload failed/)
      expect(errorMessage).toBeDefined()
    })
  })
})
