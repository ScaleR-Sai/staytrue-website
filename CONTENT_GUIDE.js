#!/usr/bin/env node

/**
 * Sample Data Script for StayTrue Sanity CMS
 * 
 * This is a reference guide for the data structure you need to add via Sanity Studio.
 * Copy this data structure when creating content in the Studio UI.
 */

console.log(`
╔════════════════════════════════════════════════════════════════╗
║                STAYTRUE - SANITY CONTENT GUIDE                 ║
╔════════════════════════════════════════════════════════════════╗

🚀 START HERE:
1. Open Sanity Studio: http://localhost:3333
2. Login with your account
3. Use this guide to create content

════════════════════════════════════════════════════════════════

📦 COLLECTIONS TO CREATE (Create these first!)

Collection 1:
- Name: Drop 001
- Slug: drop-001
- Description: The beginning. Where it all started. Authentic streetwear for those who stay determined.
- Image: Upload a hero image (urban/streetwear style)

Collection 2:
- Name: Rush Edition
- Slug: rush-edition  
- Description: Limited pieces for the relentless. For the ones who don't fold under pressure.
- Image: Upload a hero image

Collection 3:
- Name: Core Collection
- Slug: core
- Description: The essentials. Timeless pieces that define the StayTrue identity.
- Image: Upload a hero image

════════════════════════════════════════════════════════════════

👕 PRODUCTS TO CREATE (Add 8-12 products)

Product 1:
- Name: StayTrue Signature Hoodie
- Slug: signature-hoodie
- Price: 89.99
- Category: Tops
- Collection: Reference "Drop 001"
- Description: Premium heavyweight hoodie with embroidered StayTrue logo. 100% cotton fleece. Built for the streets.
- Sizes: S, M, L, XL, XXL
- Colors: Black, Ash Grey, Off White
- In Stock: Yes
- Featured: Yes
- Drop: Drop 001
- Images: Upload 2-3 product images

Product 2:
- Name: Rush Edition Tee
- Slug: rush-edition-tee
- Price: 45.99
- Category: Tops
- Collection: Reference "Rush Edition"
- Description: Limited edition graphic tee. Stay determined. Stay positive. Stay genuine.
- Sizes: S, M, L, XL, XXL
- Colors: Black, White, Burnt Orange
- In Stock: Yes
- Featured: Yes
- Drop: Rush Edition
- Images: Upload 2-3 images

Product 3:
- Name: Urban Cargo Pants
- Slug: urban-cargo-pants
- Price: 119.99
- Category: Bottoms
- Collection: Reference "Drop 001"
- Description: Tactical streetwear cargo pants with multiple pockets. Tapered fit.
- Sizes: 28, 30, 32, 34, 36, 38
- Colors: Black, Olive, Ash Grey
- In Stock: Yes
- Featured: Yes
- Images: Upload 2-3 images

Product 4:
- Name: StayTrue Logo Cap
- Slug: logo-cap
- Price: 35.99
- Category: Accessories
- Collection: Reference "Core Collection"
- Description: Premium 6-panel cap with embroidered logo. Adjustable fit.
- Sizes: One Size
- Colors: Black, White, Gold
- In Stock: Yes
- Featured: No
- Images: Upload 1-2 images

(Continue with 4-8 more products following this pattern)

════════════════════════════════════════════════════════════════

📝 BLOG POSTS TO CREATE (Add 3-5 posts)

Blog Post 1:
- Title: The Streets Are Calling
- Slug: streets-are-calling
- Excerpt: How urban culture shapes everything we create at StayTrue.
- Category: Culture
- Author: StayTrue Team
- Date: Choose recent date
- Featured: Yes
- Image: Upload featured image
- Content: Write 3-5 paragraphs about street culture and the brand

Blog Post 2:
- Title: Drop 001: Behind The Design
- Slug: drop-001-behind-design
- Excerpt: The story behind our first collection and what it means.
- Category: Drops
- Author: Creative Director
- Date: Choose recent date
- Featured: No
- Image: Upload featured image
- Content: Write about the design process

════════════════════════════════════════════════════════════════

❓ FAQs TO CREATE (Add 8-12 questions)

FAQ 1:
- Category: ordering
- Order: 1
- Question: What payment methods do you accept?
- Answer: We accept all major credit cards, PayPal, and Apple Pay.

FAQ 2:
- Category: shipping
- Order: 1  
- Question: How long does shipping take?
- Answer: Standard shipping takes 5-7 business days. Express shipping is 2-3 business days.

FAQ 3:
- Category: returns
- Order: 1
- Question: What is your return policy?
- Answer: We offer 30-day returns on unworn, unwashed items in original condition with tags attached.

(Add more FAQs covering ordering, shipping, returns, product info, account, and general topics)

════════════════════════════════════════════════════════════════

📄 LEGAL PAGES TO CREATE (Create all 5)

Legal Page 1:
- Title: Privacy Policy
- Slug: privacy-policy
- Page Type: privacy
- Last Updated: Today's date
- Content: Write privacy policy content

Legal Page 2:
- Title: Terms & Conditions
- Slug: terms-conditions
- Page Type: terms
- Last Updated: Today's date
- Content: Write terms content

Legal Page 3:
- Title: Refund Policy
- Slug: refund-policy
- Page Type: refund
- Last Updated: Today's date
- Content: Write refund policy

Legal Page 4:
- Title: Shipping Policy
- Slug: shipping-policy
- Page Type: shipping
- Last Updated: Today's date
- Content: Write shipping policy

Legal Page 5:
- Title: Cookie Policy
- Slug: cookie-policy
- Page Type: cookie
- Last Updated: Today's date
- Content: Write cookie policy

════════════════════════════════════════════════════════════════

🎨 LOOKBOOK (Optional)

Lookbook 1:
- Title: Fall/Winter 2025
- Slug: fall-winter-2025
- Description: Our latest seasonal collection
- Season: Fall/Winter 2025
- Featured: Yes
- Images: Upload 5-10 lifestyle/lookbook images with captions

════════════════════════════════════════════════════════════════

✅ AFTER ADDING CONTENT:

1. Go back to your website: http://localhost:5173
2. All pages should now display your Sanity content!
3. Any changes you make in Sanity Studio will appear on the site

════════════════════════════════════════════════════════════════

💡 PRO TIPS:

- Use high-quality images (at least 1200px wide)
- Keep slugs lowercase with hyphens
- Mark 3-4 products as "Featured" for homepage
- Mark 1 blog post as "Featured"
- Link products to collections using the Reference field
- Use rich text for long content (blog posts, legal pages)

════════════════════════════════════════════════════════════════
`);
