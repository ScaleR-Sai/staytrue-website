# Deployment Guide - StayTrue Website

## Pre-Deployment Checklist ✅

### 1. Build Test

- ✅ Production build passes: `npm run build`
- ✅ No TypeScript errors
- ✅ All pages integrated with Sanity CMS

### 2. Sanity CMS Integration

- ✅ Project ID: `lstjc950`
- ✅ Dataset: `production`
- ✅ All schemas deployed
- ✅ Sanity Studio available at: http://localhost:3333

### 3. Pages Status

#### ✅ Fully Integrated with Sanity:

- Home page (featured products & collections)
- Shop page (all products with filtering/sorting)
- Product Detail page (individual products with related items)
- Collections page (all collections)
- Collection Detail page (collection with products)
- Blog page (blog posts listing with featured post)
- BlogPost page (individual blog post with rich text)
- Search page (product search with live results)
- Lookbook page (lookbook galleries)
- FAQ page (FAQs grouped by category)
- Legal pages (Privacy, Terms, Refund, Shipping, Cookie)

#### ⚠️ Static Pages (Not CMS-managed):

- About page
- Community page
- Contact page
- The Code page
- Cart/Checkout/Account pages (functional)

## Vercel Deployment Steps

### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally (if not already installed)
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

### Option 2: Deploy via Vercel Dashboard

1. **Push to GitHub:**

   ```bash
   git init
   git add .
   git commit -m "Initial commit - StayTrue website with Sanity CMS"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel:**

   - Go to https://vercel.com
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Configure project:
     - **Framework Preset:** Vite
     - **Build Command:** `npm run build`
     - **Output Directory:** `build`
     - **Install Command:** `npm install`

3. **No Environment Variables Required**

   - Sanity configuration is in `src/lib/sanity/client.ts`
   - All settings are public (using CDN, public dataset)

4. **Deploy!**
   - Click "Deploy"
   - Your site will be live in ~2 minutes

## Post-Deployment Tasks

### 1. Add Content in Sanity Studio

Before your site will show real content, you need to add data:

1. **Start Sanity Studio locally:**

   ```bash
   cd staytrue
   npm run dev
   ```

   Studio will run at: http://localhost:3333

2. **Add Content** (Use CONTENT_GUIDE.js as reference):
   - Collections (3-5 collections)
   - Products (8-12 products with images)
   - Blog Posts (3-5 posts)
   - FAQs (8-12 questions)
   - Legal Pages (Privacy, Terms, Refund, Shipping, Cookie)
   - Lookbook (Optional - 1-2 lookbooks with images)

### 2. Deploy Sanity Studio to Production (Optional)

To edit content from anywhere (not just localhost):

```bash
cd staytrue
npx sanity deploy
```

This will deploy your studio to: `https://lstjc950.sanity.studio`

### 3. Configure Custom Domain (Optional)

In Vercel Dashboard:

- Go to your project → Settings → Domains
- Add your custom domain (e.g., staytrue.com)
- Follow DNS configuration instructions

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf node_modules build .vite
npm install
npm run build
```

### Content Not Showing

1. Check Sanity Studio has content: http://localhost:3333
2. Verify project ID in `src/lib/sanity/client.ts`
3. Check browser console for API errors

### Images Not Loading

1. Ensure images are uploaded in Sanity Studio
2. Check Sanity CORS settings allow your domain
3. Verify CDN is enabled in client configuration

## Performance Optimization

The build shows a large chunk warning. To optimize:

```bash
# Consider code-splitting in future updates
# Current bundle: ~580KB (gzipped: ~176KB)
# This is acceptable for initial launch
```

## Monitoring

After deployment, monitor:

- Vercel Analytics (automatic)
- Sanity API usage at: https://sanity.io/manage
- Browser console for client-side errors

## Next Steps

1. ✅ Add content in Sanity Studio
2. ✅ Test all pages on production URL
3. ✅ Configure custom domain (optional)
4. ✅ Deploy Sanity Studio (optional)
5. ✅ Set up monitoring/analytics

## Support

- **Sanity Docs:** https://www.sanity.io/docs
- **Vercel Docs:** https://vercel.com/docs
- **Sanity Studio:** http://localhost:3333 (local) or https://lstjc950.sanity.studio (after deploy)

---

**Status:** Ready for deployment! 🚀
