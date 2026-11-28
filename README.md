# Natalnine Corporate Website

A modern, high-end international corporate website built for **Natalnine** (specializing in software development, SaaS, PaaS, AI solutions, and enterprise digital transformation).

---

## 🛠️ Technology Stack

- **React 19 & TypeScript**: Component-driven, typed enterprise frontend architecture.
- **Tailwind CSS**: Custom dark navy / slate palette, glassmorphism, responsive grids, and subtle glows.
- **Framer Motion**: Smooth entrance animations, scroll reveals, and micro-interactions.
- **Lucide React & SVG Icons**: High-clarity iconography for services, metrics, and technology stacks.
- **React Router DOM v7**: Seamless single-page client routing with active indicators and smooth anchor scrolling.

---

## 🚀 Easy Company Name Customization

All company names, taglines, contact details, social links, and working hours are centralized in a single configuration file:

`src/config.ts`:
```typescript
export const SITE_CONFIG = {
  companyName: "Natalnine",
  logoUrl: "/logo.png",
  tagline: "Transforming Ideas Into Powerful Digital Solutions.",
  subheadline: "We build innovative software, intelligent AI solutions, and scalable digital platforms that help businesses grow, evolve, and lead the future.",
  contactEmail: "contact@natalnine.com",
  contactPhone: "+1 (800) 555-0199",
  officeAddress: "Silicon Valley Innovation Center, Suite 400, CA & Global Remote Hubs",
  workingHours: "Mon - Fri: 9:00 AM - 6:00 PM (EST)",
  // ...
};
```
To rebrand or update contact information, simply change the values in `src/config.ts`.

---

## 📂 Project Architecture

```
natalnine-new/
├── public/
│   └── logo.svg                 # SVG Logo and Favicon
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ContactForm.tsx       # Validated responsive inquiry form
│   │   ├── Footer.tsx            # Corporate footer with direct links & contact
│   │   ├── Hero.tsx              # Glowing hero with floating tech elements
│   │   ├── IconRenderer.tsx      # Dynamic Lucide icon mapper
│   │   ├── Navbar.tsx            # Sticky, responsive glassmorphism navigation
│   │   ├── ProductCard.tsx       # SaaS showcase & interactive WhatsApp mockup
│   │   ├── ScrollToTop.tsx       # Smooth route scroll-restoration
│   │   ├── ServiceCard.tsx       # Animated service card with hover borders
│   │   ├── SocialIcons.tsx       # Clean SVG social brand icons
│   │   └── TechnologySection.tsx # Filterable technology grid
│   ├── data/
│   │   ├── products.ts           # Centralized Caartzee & future products data
│   │   ├── services.ts           # 5 core service offerings & feature sets
│   │   └── technologies.ts       # Frontend, Backend, and Blockchain technologies
│   ├── layouts/
│   │   └── MainLayout.tsx        # Shell layout with background grid & ambient glows
│   ├── pages/
│   │   ├── About.tsx             # Mission, Vision, Why Choose Us, Approach
│   │   ├── Contact.tsx           # Interactive contact page with validation
│   │   ├── Home.tsx              # Hero, Highlights, Tech Stack, What We Do, Caartzee, CTA
│   │   ├── Products.tsx          # Dedicated Caartzee SaaS showcase & specs
│   │   └── Services.tsx          # Complete breakdown of all 5 services
│   ├── config.ts                 # Configurable company identity
│   ├── App.tsx                   # Central router & routes
│   ├── index.css                 # Custom glassmorphism, glow utilities & fonts
│   └── main.tsx                  # React DOM root entry
├── index.html                    # SEO meta tags, title & Google Fonts
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── package.json
```

---

## 🏃‍♂️ How to Run Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Preview Production Build**:
   ```bash
   npm run preview
   ```

