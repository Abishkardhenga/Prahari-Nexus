/**
 * Get the API base URL
 * Falls back to localhost:5001 if environment variable is not set
 */
export function getApiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
}
