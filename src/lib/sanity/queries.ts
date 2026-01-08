// Product queries
export const PRODUCTS_QUERY = `*[_type == "product"] | order(_createdAt desc) {
  _id,
  name,
  "slug": slug.current,
  price,
  images,
  description,
  category,
  "collection": collection->{name, "slug": slug.current},
  sizes,
  colors,
  inStock,
  featured,
  drop
}`

export const FEATURED_PRODUCTS_QUERY = `*[_type == "product" && featured == true] | order(_createdAt desc) [0...4] {
  _id,
  name,
  "slug": slug.current,
  price,
  images,
  description,
  category,
  "collection": collection->{name, "slug": slug.current},
  sizes,
  colors,
  inStock,
  featured,
  drop
}`

export const PRODUCT_BY_SLUG_QUERY = `*[_type == "product" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  price,
  images,
  description,
  category,
  "collection": collection->{name, "slug": slug.current},
  sizes,
  colors,
  inStock,
  featured,
  drop
}`

export const RELATED_PRODUCTS_QUERY = `*[_type == "product" && category == $category && slug.current != $slug] [0...4] {
  _id,
  name,
  "slug": slug.current,
  price,
  images,
  description,
  category,
  sizes,
  colors,
  inStock,
  featured
}`

// Collection queries
export const COLLECTIONS_QUERY = `*[_type == "collection"] | order(_createdAt desc) {
  _id,
  name,
  "slug": slug.current,
  description,
  image,
  "products": products[]->{
    _id,
    name,
    "slug": slug.current,
    price,
    images,
    category,
    inStock
  }
}`

export const COLLECTION_BY_SLUG_QUERY = `*[_type == "collection" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  description,
  image,
  "products": products[]->{
    _id,
    name,
    "slug": slug.current,
    price,
    images,
    description,
    category,
    sizes,
    colors,
    inStock,
    featured
  }
}`

// Blog queries
export const BLOG_POSTS_QUERY = `*[_type == "blogPost"] | order(date desc) {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  content,
  image,
  category,
  date,
  author,
  featured
}`

export const FEATURED_BLOG_POST_QUERY = `*[_type == "blogPost" && featured == true] | order(date desc) [0] {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  content,
  image,
  category,
  date,
  author,
  featured
}`

export const BLOG_POST_BY_SLUG_QUERY = `*[_type == "blogPost" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  content,
  image,
  category,
  date,
  author,
  featured
}`

// Lookbook queries
export const LOOKBOOKS_QUERY = `*[_type == "lookbook"] | order(_createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  description,
  images,
  season,
  featured
}`

export const LOOKBOOK_BY_SLUG_QUERY = `*[_type == "lookbook" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  description,
  images,
  season,
  featured
}`

// FAQ queries
export const FAQS_QUERY = `*[_type == "faq"] | order(order asc) {
  _id,
  question,
  answer,
  category,
  order
}`

export const FAQS_BY_CATEGORY_QUERY = `*[_type == "faq" && category == $category] | order(order asc) {
  _id,
  question,
  answer,
  category,
  order
}`

// Legal pages queries
export const LEGAL_PAGE_BY_TYPE_QUERY = `*[_type == "legalPage" && pageType == $pageType][0] {
  _id,
  title,
  "slug": slug.current,
  pageType,
  content,
  lastUpdated
}`

export const LEGAL_PAGE_BY_SLUG_QUERY = `*[_type == "legalPage" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  pageType,
  content,
  lastUpdated
}`
