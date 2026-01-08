import imageUrlBuilder from '@sanity/image-url'
import { client } from './client'
import { SanityImageSource } from './types'

const builder = imageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

// Helper function to get optimized image URL
export function getImageUrl(source: SanityImageSource, width = 800): string {
  return urlFor(source).width(width).url()
}

// Helper function to get image with specific dimensions
export function getImageUrlWithDimensions(
  source: SanityImageSource,
  width: number,
  height?: number
): string {
  const url = urlFor(source).width(width)
  if (height) {
    return url.height(height).url()
  }
  return url.url()
}
