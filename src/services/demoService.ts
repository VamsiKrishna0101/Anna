import type { DemoRequest, DemoRequestResponse } from '@/types/index';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

/**
 * Submit a demo request
 * @param data - Demo request form data
 * @returns Promise with booking link or confirmation
 */
export async function submitDemoRequest(data: DemoRequest): Promise<DemoRequestResponse> {
  // INTEGRATION: set VITE_USE_MOCK=false when backend ready
  if (USE_MOCK) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Validate required fields
    if (!data.email || !data.companyName || !data.name) {
      return {
        success: false,
        error: 'Please fill in all required fields',
      };
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        error: 'Please enter a valid email address',
      };
    }

    // Mock successful response with Calendly-style booking link
    return {
      success: true,
      bookingLink: 'https://calendly.com/nowadays-ai/demo',
      message: 'Demo request received! Please schedule your preferred time.',
    };
  }

  // Real API implementation
  const response = await fetch(`${API_URL}/demo-request`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to submit demo request');
  }

  return response.json();
}

/**
 * Check demo request status
 * @param requestId - Demo request ID
 * @returns Promise with request status
 */
export async function getDemoRequestStatus(requestId: string): Promise<{
  status: 'pending' | 'scheduled' | 'completed' | 'cancelled';
  scheduledDate?: string;
  bookingLink?: string;
}> {
  // INTEGRATION: set VITE_USE_MOCK=false when backend ready
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Mock status check
    const statuses: Array<'pending' | 'scheduled' | 'completed' | 'cancelled'> = [
      'pending',
      'scheduled',
      'completed',
    ];

    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    return {
      status: randomStatus,
      scheduledDate: randomStatus !== 'pending' ? new Date(Date.now() + 86400000 * 3).toISOString() : undefined,
      bookingLink: randomStatus === 'pending' ? 'https://calendly.com/nowadays-ai/demo' : undefined,
    };
  }

  const response = await fetch(`${API_URL}/demo-request/${requestId}/status`);

  if (!response.ok) {
    throw new Error('Failed to fetch demo request status');
  }

  return response.json();
}