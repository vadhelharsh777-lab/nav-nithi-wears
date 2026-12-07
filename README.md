# NAVNIDHI

**Elegance in Simplicity**

A responsive storefront for NAVNIDHI, a premium Indian ethnic wear brand founded by Dr. Nidhi Patel and Dr. Jayesh Ghadiya. The sample collection features kurtas, kurta sets, trousers, and sarees in cotton, linen, silk, and handloom textiles.

## Full demo video

[![Watch the NAVNIDHI storefront demo](docs/navnidhi-demo-preview.webp)](https://raw.githubusercontent.com/vadhelharsh777-lab/nav-nithi-wears/main/docs/navnidhi-full-demo.mp4)

[Watch or download the 1:57 silent MP4](https://raw.githubusercontent.com/vadhelharsh777-lab/nav-nithi-wears/main/docs/navnidhi-full-demo.mp4).

| Chapter | What you’ll see |
| --- | --- |
| 0:00 · Home and themes | Light and dark modes, new arrivals, brand heritage, and the review carousel |
| 0:19 · Shop | Product search, sorting, and fabric filters |
| 0:33 · Product details | Gallery, close-up view, rotatable 3D silhouette, size, and quantity |
| 0:49 · Shopping bag | Quantity changes, subtotal, item removal, and the empty bag |
| 0:54 · Style Assistant | The three-step quiz and personalised outfit recommendations |
| 1:07 · Preview account | Log in, register, save recommendations, and reopen them from the account page |
| 1:22 · Store information | Journal, wash care, and interactive FAQs |
| 1:34 · Contact and newsletter | Contact form, WhatsApp entry point, and newsletter form |
| 1:44 · Mobile | Responsive navigation, theme toggle, and the mobile filter drawer |

## Run locally

Requires Node.js 22 LTS or a later supported LTS release and npm.

```bash
git clone https://github.com/vadhelharsh777-lab/nav-nithi-wears.git
cd nav-nithi-wears/frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The preview storefront runs without environment variables.

To check types, build, and run the production build, execute these commands from `frontend/`.

```bash
npm run typecheck
npm run build
npm start
```

## Project structure

```text
nav-nithi-wears/
├── README.md                  Project overview and full demo
├── docs/                      Demo video and preview image
└── frontend/
    ├── app/                   Next.js App Router pages, metadata and global styles
    │   ├── shop/              Collection and dynamic product detail pages
    │   ├── style-assistant/   Outfit recommendation quiz
    │   ├── cart/              Shopping bag
    │   ├── account/           Profile and saved recommendations
    │   ├── login/             Preview sign-in
    │   ├── register/          Preview registration
    │   ├── journal/           Brand and fabric stories
    │   ├── wash-care/         Fabric care guide
    │   ├── faqs/              Frequently asked questions
    │   └── contact/           Contact form and brand channels
    ├── components/            Storefront controls and reusable UI
    │   └── ui/                Accordion and loading skeleton
    ├── lib/                   Sample catalog and browser-persisted state
    ├── public/images/         Optimized editorial and product imagery
    ├── .env.example           Public brand configuration template
    ├── package.json           Scripts and dependencies
    ├── package-lock.json      Reproducible npm dependency versions
    └── README.md              Configuration, catalog and deployment guide
```

## Stack

- **Next.js 15 App Router and TypeScript** for routes and application code
- **Tailwind CSS, Radix UI, and Lucide** for styles, controls, and icons
- **Framer Motion and next-themes** for transitions and theme preferences
- **Zustand** for browser-persisted bag, preview profile, and saved recommendations
- **React Three Fiber and Drei** for the interactive garment silhouette

## Configuration and launch

Copy [`frontend/.env.example`](frontend/.env.example) to `frontend/.env.local` and set the verified contact email, WhatsApp number, Instagram URL, and canonical site origin. Set the same variables in the hosting environment before a production build.

The current catalog, reviews, and 3D silhouettes are illustrative. The shopping bag, preview accounts, saved recommendations, newsletter interest, and unconfigured contact drafts use browser storage. A live storefront needs verified product content and integrations for authentication, inventory, checkout, payments, and message delivery.

See the [frontend setup and deployment guide](frontend/README.md) for catalog and image locations, brand configuration, and the deployment steps.
