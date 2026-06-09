import type { ContactFormData, ContactResponse } from '@/types/index'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

/**
 * Contact form submission service
 * Handles sending contact form data to the backend
 */

// INTEGRATION: set VITE_USE_MOCK=false when backend ready

/**
 * Mock successful contact form submission
 * Simulates network delay and returns success response
 */
const mockSubmitContact = async (data: ContactFormData): Promise<ContactResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Thank you for your message. We will get back to you within 24 hours.',
        data: {
          id: `contact_${Date.now()}`,
          submittedAt: new Date().toISOString(),
          ...data,
        },
      })
    }, 500)
  })
}

/**
 * Real API contact form submission
 * Posts to /api/contact endpoint
 */
const realSubmitContact = async (data: ContactFormData): Promise<ContactResponse> => {
  const response = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || 'Failed to submit contact form. Please try again.')
  }

  return response.json()
}

/**
 * Submit contact form
 * Toggles between mock and real implementation based on VITE_USE_MOCK env var
 */
export const submitContact = async (data: ContactFormData): Promise<ContactResponse> => {
  if (USE_MOCK) {
    return mockSubmitContact(data)
  }
  return realSubmitContact(data)
}

/**
 * Validate contact form data
 * Returns validation errors or null if valid
 */
export const validateContactForm = (data: Partial<ContactFormData>): Record<string, string> | null => {
  const errors: Record<string, string> = {}

  if (!data.name?.trim()) {
    errors.name = 'Name is required'
  } else if (data.name.length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (!data.email?.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!data.company?.trim()) {
    errors.company = 'Company name is required'
  }

  if (!data.message?.trim()) {
    errors.message = 'Message is required'
  } else if (data.message.length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }

  return Object.keys(errors).length > 0 ? errors : null
}