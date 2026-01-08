# STAYTRUE - Sanity CMS Migration Notes

## Supabase Removal - January 7, 2025

### Summary
All Supabase-related code and dependencies have been removed from the STAYTRUE website in preparation for migration to Sanity CMS.

### Files Removed
- `/utils/api.tsx` - All API endpoint functions (previously connected to Supabase)
- `/utils/supabase/client.tsx` - Supabase client initialization
- `/utils/seedData.tsx` - Data seeding utilities (no longer needed)

### Files Modified
- `/pages/HomePage.tsx` - Now uses `mockProducts` directly from `/lib/mock-data.ts`
- `/pages/CollectionDetailPage.tsx` - Now uses `mockCollections` and `mockProducts` from `/lib/mock-data.ts`

### Current Data Sources
All content is now served from local mock data files:
- **Products**: `/lib/mock-data.ts` → `mockProducts`
- **Collections**: `/lib/mock-data.ts` → `mockCollections`
- **Blog Posts**: `/lib/mock-data.ts` → `mockBlogPosts`

### Features Still Working
✅ All 29 pages render correctly
✅ Product browsing and filtering
✅ Shopping cart (localStorage-based)
✅ Wishlist (localStorage-based via StoreContext)
✅ User interface and animations
✅ Newsletter signup (simulated, ready for integration)
✅ Search functionality (uses local mock data)
✅ Order tracking (mock data)

### Ready for Sanity CMS Integration
The application is now clean and ready for Sanity CMS integration. The following areas will need to be connected to Sanity:

1. **Product Catalog** - Replace `mockProducts` with Sanity queries
2. **Collections** - Replace `mockCollections` with Sanity queries
3. **Blog Posts** - Replace `mockBlogPosts` with Sanity queries
4. **Newsletter Subscriptions** - Integrate with Sanity or email service
5. **Contact Form** - Store submissions in Sanity
6. **Order Management** - Consider if orders should be managed through Sanity or separate system

### Important Files for Sanity Integration

#### Data Types
- `/lib/types.ts` - Contains TypeScript interfaces for Product, BlogPost, Collection, Order, etc.

#### Context & State
- `/contexts/StoreContext.tsx` - Global state management (cart, wishlist, user)

#### Mock Data Reference
- `/lib/mock-data.ts` - Current mock data structure (use as reference for Sanity schema)

#### Utility Functions
- `/utils/cart.tsx` - Cart management (localStorage-based, works independently)

### Next Steps
1. Set up Sanity project and schema
2. Create Sanity client utilities
3. Replace mock data imports with Sanity queries
4. Test all pages with live Sanity data
5. Implement content management workflows
