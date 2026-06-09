import type { NewsletterSubscription } from '@/types/index';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export interface NewsletterResponse {
  success: boolean;
  message: string;
  subscribed: boolean;
}

/**
 * Subscribe a user to the newsletter
 * POST /api/newsletter
 */
export async function subscribeToNewsletter(
  data: NewsletterSubscription
): Promise<NewsletterResponse> {
  // INTEGRATION: set VITE_USE_MOCK=false when backend ready
  if (USE_MOCK) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        message: 'Please enter a valid email address',
        subscribed: false,
      };
    }

    // Mock successful subscription
    return {
      success: true,
      message: 'Successfully subscribed to the newsletter!',
      subscribed: true,
    };
  }

  // Real API implementation
  const response = await fetch(`${API_URL}/newsletter`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to subscribe to newsletter');
  }

  return response.json() as Promise<NewsletterResponse>;
}

/**
 * Unsubscribe a user from the newsletter
 * POST /api/newsletter/unsubscribe
 */
export async function unsubscribeFromNewsletter(
  email: string
): Promise<NewsletterResponse> {
  // INTEGRATION: set VITE_USE_MOCK=false when backend ready
  if (USE_MOCK) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        success: false,
        message: 'Please enter a valid email address',
        subscribed: true,
      };
    }

    // Mock successful unsubscription
    return {
      success: true,
      message: 'Successfully unsubscribed from the newsletter',
      subscribed: false,
    };
  }

  // Real API implementation
  const response = await fetch(`${API_URL}/newsletter/unsubscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to unsubscribe from newsletter');
  }

  return response.json() as Promise<NewsletterResponse>;
}

/**
 * Verify newsletter subscription status
 * GET /api/newsletter/status
 */
export async function getSubscriptionStatus(
  email: string
): Promise<NewsletterResponse> {
  // INTEGRATION: set VITE_USE_MOCK=false when backend ready
  if (USE_MOCK) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Mock: always return subscribed for demo purposes
    return {
      success: true,
      message: 'Subscription status retrieved',
      subscribed: true,
    };
  }

  // Real API implementation
  const response = await fetch(
    `${API_URL}/newsletter/status?email=${encodeURIComponent(email)}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to retrieve subscription status');
  }

  return response.json() as Promise<NewsletterResponse>;
}