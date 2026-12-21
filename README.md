# Creative Monk — Digital Marketing & Branding Agency Landing Page

Official conversion-focused landing page for **[Creative Monk](https://thecreativemonk.in/)**, a full-service creative, branding, web development, and performance marketing studio based in Chandigarh / Zirakpur, India.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

---

## Key Features

- **Brand-Faithful Visual System** — Light warm-white canvas (`#FAFAFA`), subtle peach-orange radial glows, frosted neutral cards, high-contrast ink (`#0F0F0F`), Creative Monk orange (`#FF4D00`) accents, unified `2px` radii, and variable Google Fonts (`Archivo`, `DM Sans`, `JetBrains Mono`).
- **Sticky Navigation & Scroll Progress** — Official Creative Monk logo linked to [thecreativemonk.in](https://thecreativemonk.in/), desktop section navigation (`Reviews`, `Services`, `Contact`), compact `Free Consultation` CTA, and an orange scroll progress bar.
- **Split-Screen Hero & Consultation Form** — High-impact headline, agency trust metrics (`100+ Businesses Grown`, `20+ In-house Specialists`, `4.4★ Google Rating`), direct phone/email contact bar, and an accessible above-the-fold project enquiry form with a custom keyboard-navigable service selector and client/server validation.
- **Verified Client Reviews** — Authentic Google Business Profile client reviews rendered as a touch-swipeable slider on mobile and a 3-column paginated grid on tablet/desktop, with edge-mounted navigation arrows and direct links to view or leave a Google review.
- **Full Capabilities List** — All 12 in-house services (`Branding`, `Web Development`, `Graphic Design`, `Lead Generation`, `Social Media`, `Google Ads`, `SEO`, `Meta Ads`, `Content`, `Video & Motion`, `UI / UX`, `Analytics & CRO`).
- **Conversion CTA, Footer & Back to Top** — Direct consultation and WhatsApp CTAs, agency contact details, social links, and a fixed bottom-right back-to-top button.
- **Production SEO & Performance** — Canonical metadata, Open Graph & Twitter cards, dynamic `robots.txt` and `sitemap.xml`, dynamic favicon (`/icon`) and Apple touch icon (`/apple-icon`), Schema.org `ProfessionalService` JSON-LD, AVIF/WebP image optimization, and security headers.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 |
| UI & Styling | React 19, Tailwind CSS v4 |
| Animations | Motion (`motion/react`) |
| Icons | Lucide React (`lucide-react`) |
| Typography | `next/font/google` (`Archivo`, `DM Sans`, `JetBrains Mono`) |

---

## Project Structure

```text
.
├── app/
│   ├── api/enquiry/route.ts    # POST endpoint for consultation enquiry validation
│   ├── apple-icon.tsx          # 180×180 Apple touch icon (ImageResponse)
│   ├── globals.css             # Tailwind v4 entry, font tokens, reduced-motion rules
│   ├── icon.tsx                # 32×32 favicon (ImageResponse)
│   ├── layout.tsx              # Root layout, variable fonts, viewport & SEO metadata
│   ├── page.tsx                # Home route with Schema.org ProfessionalService JSON-LD
│   ├── robots.ts               # Dynamic /robots.txt
│   └── sitemap.ts              # Dynamic /sitemap.xml
├── components/
│   ├── BrandMark.tsx           # Optimized Creative Monk logo component
│   ├── EnquiryForm.tsx         # Consultation form & custom service combobox
│   ├── Header.tsx              # Sticky header with scroll progress bar
│   ├── LandingPageClient.tsx   # Main interactive landing page layout
│   └── ReviewCard.tsx          # Memoized client review card
├── lib/
│   ├── agency-data.ts          # Services, trust metrics, reviews, and contact details
│   └── site-url.ts             # Canonical production URL resolver
├── public/
│   └── assets/
│       └── logo-cm-light.png   # Official Creative Monk brand logo
├── next.config.ts              # Next.js production, image, and security header config
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js `20+`
- npm `10+`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure local environment variables
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Starts the local Next.js development server |
| `npm run build` | Builds the optimized production bundle |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint across the repository |
| `npm run clean` | Clears cached Next.js build artifacts |

---

## Environment Variables

Copy `.env.example` and configure the following variable for production deployments:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production domain (e.g. `https://thecreativemonk.in`) used for canonical tags, Open Graph URLs, `sitemap.xml`, `robots.txt`, and JSON-LD. |

---

## Enquiry API Endpoint

### `POST /api/enquiry`

Validates consultation form submissions and returns a confirmation reference ID.

**Request Body (JSON):**

```json
{
  "fullName": "Jane Doe",
  "email": "jane@company.com",
  "phone": "+91 94634 45566",
  "company": "Acme Brand",
  "service": "SEO",
  "details": "Looking to grow our organic search traffic and inbound leads."
}
```

**Responses:**
- `200 OK` — Returns `{ ok: true, referenceId, receivedAt, summary }` with `Cache-Control: no-store`.
- `400 Bad Request` — Returns field-level validation errors or invalid JSON payload error.

> **CRM / Email Integration:** To forward leads to `info@thecreativemonk.in` or a CRM (HubSpot, Zoho, Resend, SMTP, etc.), add your delivery webhook or mail transport inside `app/api/enquiry/route.ts` using server-only environment variables.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in **[Vercel](https://vercel.com/)** (Framework Preset: **Next.js**).
3. In **Project Settings → Environment Variables**, set:
   ```text
   NEXT_PUBLIC_SITE_URL=https://thecreativemonk.in
   ```
   *(or your custom deployment domain)*.
4. Click **Deploy** — Vercel will run `npm run build` and deploy automatically.

---

## Contact — Creative Monk

- **Website:** [https://thecreativemonk.in/](https://thecreativemonk.in/)
- **Email:** [info@thecreativemonk.in](mailto:info@thecreativemonk.in)
- **Phone / WhatsApp:** [+91 94634 45566](tel:+919463445566)
- **Office:** Office 11-12, 9th Floor, Sushma Infinium, Zirakpur, Punjab 140603, India
