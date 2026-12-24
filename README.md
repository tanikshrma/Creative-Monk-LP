# Creative Monk — Digital Marketing & Branding Agency Landing Page

Official conversion-focused landing page for **[Creative Monk](https://thecreativemonk.in/)**, a full-service creative, branding, web development, and performance marketing studio based in Chandigarh / Zirakpur, India.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

---

## Key Features

- **Brand-Faithful Visual System** — Light warm-white canvas (`#FAFAFA`), subtle peach-orange radial glows, alternating light/white sections, frosted neutral cards, high-contrast ink (`#0F0F0F`), Creative Monk orange (`#FF4D00`) accents, unified `2px` radii, and variable Google Fonts (`Archivo`, `DM Sans`, `JetBrains Mono`).
- **Sticky Navigation & Scroll Progress** — Both header and footer logos link back to `/` and smoothly scroll to the top of the landing page; desktop navigation links to `Reviews` and `Contact`, paired with a compact `Free Consultation` CTA and a hydration-safe orange scroll progress bar.
- **Split-Screen Hero & Consultation Form** — High-impact headline, agency trust metrics (`100+ Businesses Grown`, `20+ In-house Specialists`, `4.4★ Google Rating`), direct phone/email contact bar, and an accessible above-the-fold project enquiry form with custom keyboard-navigable **Service Required** and dynamic **Estimated Budget** dropdowns (clean unnumbered labels) plus client and server validation.
- **Dynamic Service-to-Budget Pairing** — Choosing a service unlocks only the relevant budget tiers for that service, clears any previously selected budget when switching services, and validates the pairing on both client and server.
- **Verified Client Reviews** — Authentic Google Business Profile client reviews rendered as a touch-swipeable slider on mobile and a 3-column paginated grid on tablet/desktop, with edge-mounted navigation arrows and direct links to view or leave a Google review.
- **Conversion CTA, Footer & Back to Top** — Focused consultation CTA (`START YOUR PROJECT`), agency contact details, social links (`Instagram`, `Facebook`, `YouTube`, `Google Reviews`), and a fixed bottom-right back-to-top button.
- **Production SEO & Performance** — Canonical metadata, Open Graph & Twitter cards, dynamic `robots.txt` and `sitemap.xml`, static favicon/shortcut/Apple touch icon from `public/assets/icon.png`, Schema.org `ProfessionalService` JSON-LD catalog synced with the 6 offered services, AVIF/WebP image optimization, and security headers.

---

## Services & Dynamic Budget Tiers

The enquiry form restricts selection to the following 6 services and dynamically populates matching budget options:

| Service | Budget Options |
| --- | --- |
| Social Media Marketing | `₹50,000 – ₹80,000`, `₹80,000 – ₹1,00,000`, `₹1,00,000+` |
| Performance Marketing | `₹30,000 – ₹50,000`, `₹50,000 – ₹75,000`, `₹75,000+` |
| Search Engine Optimisation | `₹30,000 – ₹50,000`, `₹50,000 – ₹75,000`, `₹75,000+` |
| Website Development | `₹15,000 – ₹30,000`, `₹30,000 – ₹50,000`, `₹50,000+` |
| Branding & Creative Design | `₹30,000 – ₹50,000`, `₹50,000 – ₹75,000`, `₹75,000+` |
| Complete Marketing Services | `₹1,00,000 – ₹1,50,000`, `₹1,50,000 – ₹2,00,000`, `₹2,00,000+` |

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
│   ├── api/enquiry/route.ts    # POST endpoint validating service + budget pairings
│   ├── globals.css             # Tailwind v4 entry, font tokens, reduced-motion rules
│   ├── layout.tsx              # Root layout, fonts, viewport, SEO & icon metadata
│   ├── page.tsx                # Home route with Schema.org ProfessionalService JSON-LD
│   ├── robots.ts               # Dynamic /robots.txt
│   └── sitemap.ts              # Dynamic /sitemap.xml
├── components/
│   ├── BrandMark.tsx           # Optimized Creative Monk logo component
│   ├── EnquiryForm.tsx         # Consultation form, service combobox & dynamic budget combobox
│   ├── Header.tsx              # Sticky header with home logo link & scroll progress bar
│   ├── LandingPageClient.tsx   # Main interactive landing page layout
│   └── ReviewCard.tsx          # Memoized client review card
├── lib/
│   ├── agency-data.ts          # Service options, budget map, trust metrics, reviews & contacts
│   └── site-url.ts             # Canonical production URL resolver
├── public/
│   └── assets/
│       ├── icon.png            # 512×512 favicon, shortcut & Apple touch icon
│       └── logo-cm-light.png   # Official Creative Monk brand logo
├── .env.example                # Environment variable template
├── next.config.ts              # Next.js standalone build, image & security header config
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
| `npm run dev` | Starts Next.js dev server bound to `0.0.0.0:3000` |
| `npm run build` | Builds the optimized standalone production bundle |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint across the repository |
| `npm run clean` | Clears cached Next.js build artifacts |

---

## Environment Variables

Copy `.env.example` and configure the following variables as needed:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production domain (e.g. `https://thecreativemonk.in`) used for canonical tags, Open Graph URLs, `sitemap.xml`, `robots.txt`, and JSON-LD. |
| `APP_URL` | Optional | Fallback runtime URL if `NEXT_PUBLIC_SITE_URL` is not set. |
| `GEMINI_API_KEY` | Optional | Listed for the installed `@google/genai` package; unused at runtime. |

---

## Enquiry API Endpoint

### `POST /api/enquiry`

Validates consultation form submissions (including verifying that `budget` belongs to the selected `service`) and returns a confirmation reference ID.

**Request Body (JSON):**

```json
{
  "fullName": "Jane Doe",
  "email": "jane@company.com",
  "phone": "+91 94634 45566",
  "company": "Acme Brand",
  "services": ["Performance Marketing", "Social Media Marketing"],
  "industry": "E-commerce & Retail",
  "budget": "₹50,000 – ₹1,00,000",
  "timeline": "Immediately (Within 1 week)"
}
```

**Responses:**
- `200 OK` — Returns `{ ok: true, referenceId, receivedAt, summary: { fullName, company, service, budget } }` with `Cache-Control: no-store`.
- `400 Bad Request` — Returns field-level validation errors (including invalid service or mismatched budget) or an invalid JSON payload error.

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
- **Phone:** [+91 94634 45566](tel:+919463445566)
- **Office:** Office 11-12, 9th Floor, Sushma Infinium, Zirakpur, Punjab 140603, India
