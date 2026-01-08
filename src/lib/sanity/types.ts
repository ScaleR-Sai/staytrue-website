// Image source type (from Sanity)
export type SanityImageSource = {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
}

// Product types
export interface SanityProduct {
  _id: string
  _type: 'product'
  name: string
  slug: {
    current: string
  }
  price: number
  images: SanityImageSource[]
  description: string
  category: string
  collection?: {
    _ref: string
    name: string
    slug: {
      current: string
    }
  }
  sizes: string[]
  colors: string[]
  inStock: boolean
  featured?: boolean
  drop?: string
}

// Collection types
export interface SanityCollection {
  _id: string
  _type: 'collection'
  name: string
  slug: {
    current: string
  }
  description: string
  image: SanityImageSource
  products?: SanityProduct[]
}

// Blog Post types
export interface SanityBlogPost {
  _id: string
  _type: 'blogPost'
  title: string
  slug: {
    current: string
  }
  excerpt: string
  content: any[] // Portable text array
  image: SanityImageSource
  category: string
  date: string
  author: string
  featured?: boolean
}

// Lookbook types
export interface SanityLookbook {
  _id: string
  _type: 'lookbook'
  title: string
  slug: {
    current: string
  }
  description?: string
  images: Array<{
    _key: string
    asset: SanityImageSource
    caption?: string
  }>
  season?: string
  featured?: boolean
}

// FAQ types
export interface SanityFAQ {
  _id: string
  _type: 'faq'
  question: string
  answer: any[] // Portable text array
  category: string
  order: number
}

// Legal Page types
export interface SanityLegalPage {
  _id: string
  _type: 'legalPage'
  title: string
  slug: {
    current: string
  }
  pageType: 'privacy' | 'terms' | 'refund' | 'shipping' | 'cookie'
  content: any[] // Portable text array
  lastUpdated: string
}
