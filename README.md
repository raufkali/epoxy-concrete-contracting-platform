# Monolith Surfaces — Luxury Epoxy & Concrete Contractors

A production-ready, bilingual (English LTR & Arabic RTL) architectural portfolio and CMS web application built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **Lenis**, **next-intl**, **next-themes**, **Firebase Authentication & Firestore**, and **Cloudflare R2**.

## Features

- **Bilingual (EN / AR)**: Full LTR & RTL support with localized routing (`/en/...`, `/ar/...`), language switching without losing the current page, and paired typography (`Cormorant Garamond` + `Manrope` + `Space Grotesk` for English; `Noto Kufi Arabic` + `IBM Plex Sans Arabic` for Arabic).
- **Light & Dark Architectural Themes**: Individually crafted light (`#FFFFFF` / `#F8F6F1` / `#EDEAE4`) and dark (`#141414` / `#1C1C1C`) experiences with champagne gold (`#B99A55`) accents.
- **Public Pages**:
  - Homepage (01 Cinematic Hero, 02 Who We Are, 03 Interactive Service Index, 04 Curated Selected Work, 05 Architectural Contact Form, 06 Minimalist FAQ Accordion, 07 Oversized Architectural Footer)
  - Dedicated About, Services Directory, Individual Service Detail (`/services/[slug]`), Projects Archive with category filtering (`/projects`), Individual Project Detail with Before/After slider (`/projects/[slug]`), Contact, Categorized/Searchable FAQ, Privacy, Terms, and 404.
- **Full-Stack CMS Admin Panel (`/admin`)**:
  - Protected by Firebase Authentication & `administrators` role verification.
  - Manage Homepage sections & ordering, About page, Services, Projects, Categories, Stats & Testimonials, FAQs, Contact Inquiries, Navigation & Footer, Branding & Settings, Administrators & Audit Logs.
  - Centralized **Cloudflare R2 Media Library** using server-authorized presigned URLs (credentials never exposed to the client) and deletion protection for media referenced by published content.

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Copy `.env.example` to `.env.local` and fill in your Firebase and Cloudflare R2 credentials.
   - For full Firebase Admin SDK privileges on the server, add `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY` from your Firebase Service Account JSON.

3. **Firebase Setup**:
   - Enable **Email/Password** authentication in Firebase Console → Authentication.
   - Create your first admin user in Firebase Authentication.
   - Deploy `firestore.rules` to your Firestore database.
   - Sign in at `/admin/login` and click **Seed Initial Bilingual Content** on the Dashboard Overview to populate Firestore.

4. **Cloudflare R2 CORS Configuration**:
   To allow browser uploads via presigned PUT URLs from your admin panel, configure CORS on your R2 bucket:
   ```json
   [
     {
       "AllowedOrigins": ["http://localhost:3000", "https://your-domain.com"],
       "AllowedMethods": ["GET", "PUT", "HEAD"],
       "AllowedHeaders": ["*"],
       "MaxAgeSeconds": 3600
     }
   ]
   ```

5. **Run Development Server**:
   ```bash
   npm run dev
   ```
   - Public site: `http://localhost:3000/en` and `http://localhost:3000/ar`
   - Admin panel: `http://localhost:3000/admin`
