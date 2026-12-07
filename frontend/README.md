# NAVNIDHI

Responsive Next.js storefront for NAVNIDHI, “Elegance in Simplicity.” The project includes a six-piece demonstration catalog, generated editorial and product imagery, a Style Assistant, and a persistent shopping bag.

## 1. Start the local storefront

Use Node.js 22 LTS or a later supported LTS release and npm. Run the commands below from the `frontend/` directory.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The catalog, quiz and preview account work without environment variables.

## 2. Configure the brand details

Copy `.env.example` to `.env.local`. Add the brand's verified contact email, Instagram profile URL, WhatsApp number in international digits without a plus sign, and canonical site origin. Restart the development server after changing these values. Replace the studio address in `app/contact/page.tsx`.

The contact form opens an email draft when an address is configured and otherwise saves a draft in the current browser. The cart opens a WhatsApp order inquiry when configured. The sitemap uses the configured production origin.

## 3. Replace sample merchandise and imagery

- Edit `lib/catalog.ts` to manage product IDs, fabrics, prices, sizes, availability choices and Style Assistant attributes. Product IDs are stable URL and bag keys.
- `public/images/` contains the optimized WebP files used by the application. `hero.webp` is the rack campaign, `heritage.webp` and `styling.webp` are editorial images, and the remaining six files are catalog photos. These are generated placeholders. Keep filenames stable or update the catalog and page references.
- The product detail gallery includes a full view, a close crop, and a rotatable illustrative garment model in `components/viewer.tsx`. Replace these illustrations with garment-specific assets for a true-to-product 3D presentation.
- Replace the labeled sample reviews in `components/reviews.tsx` with approved customer reviews.

## 4. Try the main shopping journey

Open **Shop**, filter by fabric, choose a product, then select a size and quantity and add it to the bag. Use the bag to change quantities or remove a line. To try personal styling, complete the three quiz steps and open a preview account to save recommendations.

The shopping bag and preview profiles stay in browser storage. Preview accounts are local and accept an email without verifying identity. The newsletter form records interest on the current device. Real commerce requires authentication and a customer database, verified catalog and inventory, checkout and payment processing, and integrations for contact submissions and newsletter consent and delivery.

## 5. Build and deploy the frontend

```bash
npm run typecheck
npm run build
npm start
```

Deploy using a Next.js-compatible Node host. Configure the public environment variables before building. Confirm the public URL, contact links, product information and integrations on the deployed environment before accepting customer orders.
