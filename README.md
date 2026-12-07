# NAVNIDHI

**Elegance in Simplicity**

NAVNIDHI is a responsive storefront for Indian ethnic wear. The sample collection features kurtas, kurta sets, trousers, and sarees in cotton, linen, silk, and handloom textiles.

## Demo

[![Watch the silent NAVNIDHI storefront demo](frontend/public/images/navnidhi-demo-preview.webp)](https://github.com/vadhelharsh777-lab/nav-nithi-wears/releases/download/demo-video/navnidhi-full-demo.mp4)

## Storefront features

- Light and dark themes, responsive navigation, and product search, sorting, and filters.
- Product galleries, rotatable 3D garment silhouettes, size selection, and a shopping bag that saves items between visits.
- A three-step Style Assistant with outfit recommendations and preview accounts for saving looks.
- Journal, wash care, FAQs, contact information, and a newsletter form.

The app uses Next.js 15 App Router, TypeScript, Tailwind CSS, Radix UI, Framer Motion, next-themes, Zustand, and React Three Fiber.

## Project structure

```text
nav-nithi-wears/
├── README.md
└── frontend/
    ├── app/                 Pages, routing, metadata, and global styles
    │   ├── shop/            Collection page
    │   │   └── [id]/        Product detail pages
    │   ├── style-assistant/  Outfit recommendation quiz
    │   ├── cart/            Shopping bag
    │   ├── account/         Profile and saved recommendations
    │   ├── login/           Preview sign-in
    │   ├── register/        Preview registration
    │   ├── journal/         Brand and fabric stories
    │   ├── wash-care/       Garment care guide
    │   ├── faqs/            Frequently asked questions
    │   └── contact/         Contact form and brand channels
    ├── components/          Storefront components and reusable UI
    ├── lib/                 Product data and client state
    ├── public/images/       Product, editorial, and demo preview images
    ├── .env.example         Brand configuration template
    ├── package.json         Scripts and dependencies
    └── README.md            Setup and deployment guide
```

## Run locally

Use Node.js 22 LTS or a later supported LTS release. From the repository root, run:

```bash
cd frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run typecheck` and `npm run build` from `frontend/` to check the production build.

This storefront uses a sample catalog and browser-local preview accounts. Live checkout, customer authentication, and newsletter delivery require integrations. See the [frontend setup guide](frontend/README.md) for brand configuration and deployment.
