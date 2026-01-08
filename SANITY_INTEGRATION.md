# Sanity CMS Integration - StayTrue Website

## ✅ What's Been Completed

### 1. Sanity Project Setup

- **Project ID**: `lstjc950`
- **Dataset**: `production`
- **Studio Location**: `/staytrue` directory
- Fully initialized with TypeScript support

### 2. Schemas Created

All content types are now manageable from Sanity Studio:

#### **Product**

- Name, slug, price, description
- Multiple images with hotspot support
- Category (Tops, Bottoms, Outerwear, Accessories)
- Collection reference
- Sizes and colors arrays
- Stock status and featured flag
- Drop identifier

#### **Collection**

- Name, slug, description
- Hero image
- Product references (linked products)

#### **Blog Post**

- Title, slug, excerpt
- Rich text content with images
- Featured image
- Category, author, publish date
- Featured flag

#### **Lookbook**

- Title, slug, description
- Multiple images with captions
- Season identifier
- Featured flag

#### **FAQ**

- Question and rich text answer
- Category grouping
- Display order

#### **Legal Page**

- Title, slug, page type
- Rich text content
- Last updated timestamp
- Supports: Privacy, Terms, Refund, Shipping, Cookie policies

### 3. Frontend Integration

**Sanity Client Setup** (`src/lib/sanity/`)

- `client.ts` - Configured Sanity client with CDN
- `image.ts` - Image URL builder with optimization helpers
- `types.ts` - TypeScript interfaces for all schemas
- `queries.ts` - Pre-built GROQ queries for all content types
- `index.ts` - Centralized exports

**Components**

- `RichText.tsx` - Portable Text renderer with custom styling

### 4. Pages Updated to Use Sanity

✅ **Home** - Featured products and collections
✅ **Shop** - All products with filtering and sorting
✅ **Product Detail** - Full product data with related products
✅ **Collections** - All collections grid
✅ **Collection Detail** - Collection with products
✅ **Blog** - All blog posts with featured post
✅ **ProductCard** - Transformed to work with Sanity data

### 5. Data Source Migration

- ✅ Removed `/src/data/products.ts`
- ✅ Removed `/src/lib/mock-data.ts`
- ✅ Removed duplicate page files (HomePage, ShopPage, etc.)
- ✅ All pages now fetch live data from Sanity

---

## 🚀 Getting Started

### 1. Start Sanity Studio

```bash
cd staytrue
npm run dev
```

Studio will be available at: `http://localhost:3333`

### 2. Add Your Content

Visit the Studio and start adding:

1. **Products** - Add at least 4-8 products with images
2. **Collections** - Create collections and link products
3. **Blog Posts** - Add articles with featured images
4. **FAQs** - Add frequently asked questions
5. **Legal Pages** - Add privacy policy, terms, etc.

### 3. Start Frontend

```bash
npm run dev
```

Website will be at: `http://localhost:5173`

---

## 📝 Next Steps (Remaining Work)

### Pages Still Using Hardcoded Data

These pages need Sanity integration:

1. **BlogPost** (Individual post page)
   - Fetch post by slug
   - Render portable text content
2. **Lookbook**

   - Fetch lookbook images
   - Create carousel/grid

3. **FAQ**

   - Fetch FAQs by category
   - Render rich text answers

4. **Legal Pages** (Privacy, Terms, Refund, Shipping, Cookie)

   - Fetch by page type
   - Render portable text content

5. **TheCode** page

   - Consider if this should be editable or keep hardcoded

6. **Search** page
   - Implement Sanity search query

### Additional Enhancements

- [ ] Add loading states to all pages
- [ ] Error handling and fallbacks
- [ ] Image optimization (already configured)
- [ ] SEO metadata from Sanity
- [ ] Preview mode for draft content
- [ ] Webhooks for cache invalidation

---

## 🎨 Working with Images

Sanity images are automatically optimized:

```typescript
import { getImageUrl } from "../lib/sanity";

// Basic usage - 800px width
getImageUrl(product.images[0]);

// Custom width
getImageUrl(product.images[0], 1200);

// With dimensions
getImageUrlWithDimensions(product.images[0], 800, 600);
```

---

## 📦 Sanity Queries

All queries are in `src/lib/sanity/queries.ts`:

```typescript
// Products
PRODUCTS_QUERY - All products
FEATURED_PRODUCTS_QUERY - Featured products
PRODUCT_BY_SLUG_QUERY - Single product
RELATED_PRODUCTS_QUERY - Related products

// Collections
COLLECTIONS_QUERY - All collections with products
COLLECTION_BY_SLUG_QUERY - Single collection

// Blog
BLOG_POSTS_QUERY - All posts
FEATURED_BLOG_POST_QUERY - Featured post
BLOG_POST_BY_SLUG_QUERY - Single post

// And more...
```

### Usage Example

```typescript
import { sanityFetch, PRODUCTS_QUERY, SanityProduct } from "../lib/sanity";

const products = await sanityFetch<SanityProduct[]>(PRODUCTS_QUERY);
```

---

## 🔧 Configuration

**Sanity Config** (`staytrue/sanity.config.ts`)

- Project ID: lstjc950
- Dataset: production
- Plugins: Structure Tool, Vision (GROQ tester)

**Frontend Client** (`src/lib/sanity/client.ts`)

- CDN enabled for fast delivery
- API version: 2024-01-01

---

## 💡 Tips

1. **Use slugs for URLs**: All documents have slugs - use these for routing
2. **Test GROQ queries**: Use Vision plugin in Studio to test queries
3. **Image optimization**: Always use `getImageUrl()` helper
4. **Type safety**: All Sanity types are defined in `src/lib/sanity/types.ts`
5. **Loading states**: Always show loading UI while fetching

---

## 🐛 Troubleshooting

**Images not loading?**

- Make sure you've uploaded images in Studio
- Check that getImageUrl() is being used
- Verify project ID is correct

**Data not showing?**

- Check console for fetch errors
- Verify content exists in Studio
- Test query in Vision plugin

**Build errors?**

- Run `npm install` in both root and `/staytrue`
- Check TypeScript errors
- Verify all imports are correct

---

## 📚 Resources

- [Sanity Documentation](https://www.sanity.io/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Portable Text](https://www.sanity.io/docs/presenting-block-text)
- [Image URLs](https://www.sanity.io/docs/image-urls)

---

**Integration Status**: 🟢 Core pages integrated, additional pages pending
**Last Updated**: January 7, 2026
