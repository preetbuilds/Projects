# Discovrr.ai - Website

A beautiful, modern website for Discovrr.ai - Track how AI sees your brand across every LLM, every language, every answer.

## Design Philosophy

**Stripe meets Linear meets Apple** - Clean, purposeful, absolutely gorgeous.

This website features:
- 🎨 Pure black backgrounds with electric cyan accents
- ✨ Smooth, GPU-accelerated animations
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Optimized performance with Next.js 14
- 🌐 Built for the Indian market with multi-language support

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **3D Graphics:** Three.js, React Three Fiber (for globe visualization)
- **Deployment:** Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
discovrr-ai/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles and Tailwind
│   ├── platform/            # Platform page
│   ├── pricing/             # Pricing page
│   ├── customers/           # Customers page
│   ├── about/               # About page
│   └── contact/             # Contact page
├── components/              # React components
│   ├── Navigation.tsx       # Fixed navigation with blur
│   ├── Hero.tsx            # Animated hero section
│   ├── SocialProof.tsx     # Logo strip
│   ├── ProblemStatement.tsx # 2023 vs 2025 comparison
│   ├── WhatWeDo.tsx        # 4 feature blocks
│   ├── IndiaAdvantage.tsx  # Language cloud + table
│   ├── PlatformPreview.tsx # MacBook mockup dashboard
│   ├── CustomerProof.tsx   # Testimonial carousel
│   ├── PricingTeaser.tsx   # Pricing cards
│   ├── FinalCTA.tsx        # Email capture CTA
│   └── Footer.tsx          # Footer with links
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies

```

## Pages

### Homepage (`/`)
- Hero with animated headline
- Social proof (company logos)
- Problem statement (2023 vs 2025)
- Feature showcase (Track, Analyze, Compete, Optimize)
- India advantage (language support)
- Platform preview
- Customer testimonials
- Pricing teaser
- Final CTA

### Platform (`/platform`)
- Platform demo video
- Feature deep dives with screenshots
- Alternating layout sections

### Pricing (`/pricing`)
- Monthly/Annual toggle
- Three pricing tiers
- Full feature comparison table
- FAQ accordion

### Customers (`/customers`)
- Featured case study
- Grid of customer success stories
- Metrics and testimonials

### About (`/about`)
- Founder profiles
- Company timeline
- Core values
- Career opportunities

### Contact (`/contact`)
- Contact form
- Alternative contact methods
- Social links

## Color Palette

```css
Background: #000000       /* Pure Black */
Surface: #111111          /* Soft Black */
Accent Surface: #1A1A1A
Border: #2A2A2A

Primary: #00D9FF          /* Electric Cyan */
Primary Hover: #00B8DB
Gradient End: #0084FF

Text Primary: #FFFFFF
Text Secondary: #8B8B8B
Text Tertiary: #4A4A4A

Success: #00FF88
Warning: #FFB800
```

## Typography

- **Font:** Inter (400, 500, 600 weights)
- **H1:** 96px / -4% letter-spacing / weight 600
- **H2:** 72px / -3% letter-spacing / weight 600
- **H3:** 56px / -2% letter-spacing / weight 600
- **H4:** 32px / -1% letter-spacing / weight 500
- **Body:** 18px / 1.6 line-height / weight 400

## Key Features

### Animations
- Character-by-character headline reveal
- Scroll-triggered animations with Framer Motion
- GPU-accelerated transforms
- Smooth hover effects with elevation and glow
- Staggered element entrances

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px (tablet), 1024px (desktop)
- Touch-friendly targets (44px minimum)
- Optimized layouts for each screen size

### Performance
- Image optimization (WebP/AVIF)
- Lazy loading below the fold
- Critical CSS inline
- Deferred non-critical JavaScript
- Target: <1s FCP, <2.5s LCP

### Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Focus states on interactive elements

## Customization

### Changing Colors
Edit `tailwind.config.ts` to modify the color palette:

```typescript
colors: {
  primary: {
    DEFAULT: "#00D9FF",
    hover: "#00B8DB",
  },
  // ... more colors
}
```

### Adding Pages
1. Create a new directory in `app/`
2. Add a `page.tsx` file
3. Import necessary components
4. Update navigation links in `components/Navigation.tsx`

### Modifying Animations
Framer Motion animations can be customized in each component:

```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Vercel auto-detects Next.js and deploys

### Other Platforms

Build the production bundle:
```bash
npm run build
```

The output will be in the `.next` directory.

## Future Enhancements

- [ ] 3D globe visualization with Three.js (placeholder currently)
- [ ] Real-time data integration
- [ ] Blog section with MDX
- [ ] Interactive dashboard preview
- [ ] Multi-language support (i18n)
- [ ] Dark/Light mode toggle
- [ ] Advanced analytics integration

## Contributing

This is a private project for Discovrr.ai. For questions or suggestions, contact the development team.

## Team

Built with ❤️ by:
- **Amarpreet Singh** - Strategy
- **Samridh Joshi** - Technology
- **Unnat Agrawal** - Outreach

## License

Copyright © 2025 Discovrr.ai. All rights reserved.

---

**Built in India 🇮🇳**
