# Furniro — React practical

## Run locally
Install Node.js 20+; open this folder in VS Code and run `npm install`, then `npm run dev`. Open the localhost URL printed by Vite. Run `npm run build` before submission.

## Data and design
Five furniture products (IDs 11–15) retrieved from https://dummyjson.com/products/category/furniture. Selected fields are stored locally in src/products.js to satisfy the no-API assessment filename. Product photos use the original DummyJSON CDN URLs and require internet. Descriptions are shortened. Prices are USD; discount badges display source percentages, prices display source price without an additional discount. Room grouping is editorial. The visual design is inspired by the supplied Furniro frames; original lifestyle photography was unavailable, so product photos and neutral backgrounds replace it. No additional products are invented.

## React evidence
- components.jsx: shared header, footer, cards, grid, cart sidebar, icons.
- pages.jsx: routes, search/filter/sort, image gallery, forms, comparison.
- store.jsx: context, useState, useEffect, localStorage, quantity and totals.
- style.css: Tailwind directives, responsive media queries; Tailwind utilities throughout JSX.
- main.jsx: React Router and route scroll reset.

## Deploy
Create a GitHub repository, then run `git init`, `git add .`, `git commit -m "Furniture practical"`, `git branch -M main`, `git remote add origin YOUR_REPO_URL`, `git push -u origin main`. Import repository in Vercel, choose Vite, build command npm run build, output dist. vercel.json handles direct route navigation.

## Submission checklist
PDF page 1: name, phone, AI tool (ChatGPT), shared chat link, GitHub URL, Vercel URL, date. Subsequent pages: assigned Figma screenshot, actual desktop and mobile screenshots, screenshots of code showing components, map, hooks, icons, Tailwind and responsive CSS. Verify all links in private browser. Do not submit fabricated screenshots. Checkout, account, contact and newsletter are frontend demonstrations, not real services.

## Test manually
Search Sofa; filter Bedroom; sort by price; open a product; change image and quantity; add to cart; reload and verify persistence; compare two products; like a product and open wishlist; remove cart item; submit demo checkout; test mobile navigation and footer links. Check all images load. Explain props, map, context and hooks in viva.

## Revised version
The Rollup WASM override avoids the native Rollup addon that was blocked on the reported Windows machine. It is not a guarantee that other dependencies will be permitted. Sign in/register/sign out are explicitly simulated; passwords are not stored. Decorative lifestyle photos use Unsplash URLs, not additional catalogue products. Their availability and visual appearance need browser verification. Dining is retained as a design category but has no matching products in the authorized dataset. Run `npm test` for six data assertions. Run `npm run build` and manually check all routes and mobile interactions before submitting. Figma editor tools are not storefront controls and are intentionally excluded.
