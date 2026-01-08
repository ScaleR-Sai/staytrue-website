import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 'lstjc950',
  dataset: 'production',
  useCdn: true, // Use CDN for faster response times
  apiVersion: '2024-01-01', // Use current date for latest API features
})

// Helper function to fetch data with error handling
export async function sanityFetch<T>(query: string, params = {}): Promise<T> {
  try {
    return await client.fetch<T>(query, params)
  } catch (error) {
    console.error('Sanity fetch error:', error)
    throw error
  }
}
