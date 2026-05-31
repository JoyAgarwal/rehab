# NeuroRehab India — Next.js Full-Stack Web Application

> Advanced Robotic Neuro Rehabilitation platform for international patients — built with Next.js 14, TypeScript, and Nodemailer.

---

## 🗂 Project Structure

```
neurorehabindia/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # POST /api/contact — form handler + email
│   ├── globals.css               # All styles (faithful port of original design)
│   ├── layout.tsx                # Root layout, metadata, disclaimer banner
│   └── page.tsx                  # Home page — composes all sections
│
├── components/
│   ├── Navbar.tsx                # Sticky nav with scroll effect + mobile menu
│   ├── Hero.tsx                  # Hero section with animated visual card
│   ├── StatsBand.tsx             # Stats banner
│   ├── About.tsx                 # About the platform
│   ├── Conditions.tsx            # Conditions treated grid
│   ├── Technologies.tsx          # Robotic technologies grid
│   ├── WhyIndia.tsx              # Why India section
│   ├── Hospitals.tsx             # Client-side filterable hospital comparison
│   ├── HowItWorks.tsx            # 4-step process
│   ├── Cost.tsx                  # Cost & affordability
│   ├── Testimonials.tsx          # Patient testimonials
│   ├── FAQ.tsx                   # Accordion FAQ (client component)
│   ├── ContactForm.tsx           # Full form — validation, file upload, API call
│   ├── Footer.tsx                # Footer with links
│   ├── WhatsAppFloat.tsx         # Floating WhatsApp button
│   └── RevealObserver.tsx        # IntersectionObserver for scroll animations
│
├── lib/
│   └── data.ts                   # All typed data (hospitals, conditions, FAQs, etc.)
│
├── .env.local.example            # Environment variable template
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
cd neurorehabindia
npm install
```

### 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your values:

```env
# SMTP — use Gmail App Password, SendGrid, Resend, Mailgun, etc.
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Where inquiries are delivered
CONTACT_EMAIL_TO=inquiries@yoursite.com

# Public site URL
NEXT_PUBLIC_SITE_URL=https://yoursite.com

# WhatsApp number (no + or spaces)
NEXT_PUBLIC_WHATSAPP_NUMBER=919999999999
```

> **Note:** If SMTP is not configured, form submissions are logged to the console in development. The form still works — just without email delivery.

### 3. Run in development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for production

```bash
npm run build
npm start
```

---

## 📧 Email Setup Options

### Gmail (recommended for getting started)
1. Enable 2-factor authentication on your Google account
2. Generate an App Password at https://myaccount.google.com/apppasswords
3. Use `smtp.gmail.com`, port `587`, your Gmail address, and the App Password

### Resend (recommended for production)
```env
SMTP_HOST=smtp.resend.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=resend
SMTP_PASS=re_your_api_key
```

### SendGrid
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=SG.your_api_key
```

---

## 🌐 Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Set all environment variables in the Vercel dashboard under **Settings → Environment Variables**.

### Any Node.js host

```bash
npm run build
npm start          # runs on port 3000 by default
```

Set `PORT` env var to change the port.

---

## ✨ Features

| Feature | Implementation |
|---|---|
| Pixel-perfect design | CSS custom properties, Cormorant Garamond + Sora fonts |
| Scroll animations | `IntersectionObserver` via `RevealObserver` client component |
| Sticky navbar + active links | Client component with scroll listener |
| Mobile hamburger menu | Animated, accessible |
| Hospital filter | Client-side React state — instant, no network |
| FAQ accordion | Client component |
| Contact form | Full validation → `POST /api/contact` → Nodemailer |
| Email notifications | Admin notification + user confirmation email |
| WhatsApp float | Configurable number via env var |
| TypeScript | Strict mode throughout |
| SEO metadata | `next/metadata` with OG + Twitter cards |
| Accessibility | ARIA labels, semantic HTML, keyboard navigation |

---

## 🔧 Customization

### Add / remove hospitals
Edit `lib/data.ts` → `hospitals` array. Each hospital has typed filter keys (`conditionKeys`, `cityKey`, `techKeys`) that power the filter bar automatically.

### Add / remove FAQ items
Edit `lib/data.ts` → `faqs` array.

### Change WhatsApp number
Update `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local`.

### Change contact email destination
Update `CONTACT_EMAIL_TO` in `.env.local`.

---

## ⚖️ Medical Disclaimer

This platform does not provide medical diagnosis, treatment, or clinical advice. All treatment decisions are made exclusively by licensed hospitals and qualified medical professionals. Content is for informational and educational purposes only.
