# Soriscent
npm install && npm run dev
- Products and prices: data/products.ts; photos: public/products
- Links and email: lib/site.ts (set NEXT_PUBLIC_SITE_URL when you add a domain)
- Banners: public/banners, then set img and mobileImg in components/Hero.tsx

## Changing styles
Edit app/theme.css: colours, header-to-content gap, section spacing, corner radius and phone card height are at the top.
Some gradients are fixed colours in app/globals.css and components/Hero.tsx / Curated.tsx.
