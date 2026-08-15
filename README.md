# JadenIsBored — Official Artist Website

Official website for JadenIsBored, a Southern California-based DJ, producer, and creator.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter (via next/font)
- **Deployment**: Vercel

## Features

- Responsive single-page artist website
- Full-viewport hero with image/video support
- Performance archive section
- Editorial about section
- Music/releases showcase
- Social reach metrics display
- Booking contact section
- Mobile-first design
- Scroll-triggered animations
- Accessibility: reduced-motion support, focus states

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── app/
│   ├── globals.css    # Global styles and design tokens
│   ├── layout.tsx     # Root layout with metadata
│   └── page.tsx       # Homepage
├── components/
│   ├── Navigation.tsx # Header navigation
│   ├── Hero.tsx       # Hero section
│   ├── Live.tsx       # Performances section
│   ├── About.tsx      # About section
│   ├── Music.tsx      # Music/releases section
│   ├── Reach.tsx      # Social metrics section
│   ├── Booking.tsx    # Contact/booking section
│   ├── Footer.tsx     # Footer
│   └── index.ts       # Component exports
└── data/
    └── artist.ts      # Centralized content data

public/
├── images/
│   ├── hero/          # Hero background images
│   ├── live/          # Performance photos
│   ├── press/         # Press/promo photos
│   └── music/         # Cover art
└── videos/
    ├── live/          # Performance footage
    └── reels/         # Short-form clips
```

## Content Management

All editable content is centralized in `src/data/artist.ts`:

- Artist information (name, bio, location)
- Social media links
- Contact emails
- Reach metrics (followers, views)
- Performance history
- Music releases
- Navigation items
- Booking categories

Update this file to change site content without modifying components.

## Adding Assets

### Hero Image/Video

1. Add image to `public/images/hero/hero-bg.jpg`
2. Update `heroMedia` in `src/data/artist.ts`

### Performance Photos

1. Add images to `public/images/live/`
2. Reference in `performances` array in `src/data/artist.ts`

### Press Photos

1. Add images to `public/images/press/`
2. Update image paths in `About.tsx`

## Deployment

This project is configured for Vercel deployment:

```bash
vercel
```

Or connect the GitHub repository to Vercel for automatic deployments.

## Environment Variables

No environment variables are required for basic functionality.

If adding features that require API keys, create a `.env.local` file (gitignored by default).

## License

All rights reserved. This codebase is for the official JadenIsBored website.
