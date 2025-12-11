# Interior Designer Portfolio

A beautiful, premium portfolio website for an interior designer built with Next.js 14, TailwindCSS, and Framer Motion. Designed with a minimalist, elegant aesthetic perfect for showcasing interior design work.

## Features

- ✨ Modern, minimalist design with premium aesthetics
- 🎬 Smooth scroll animations with Lenis
- 📱 Fully responsive (mobile, tablet, desktop)
- 🔍 SEO optimized with metadata and sitemap
- 🖼️ Project showcase with detailed project pages
- 📧 Contact form with validation
- 🎨 Services section
- ⚡ Optimized images with Next.js Image
- 🎭 Subtle micro-animations with Framer Motion

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS** (Custom theme with beige/neutral palette)
- **Framer Motion** (Animations)
- **Lenis** (Smooth Scroll)
- **Lucide React** (Icons)

## Customization Guide

### 1. Personal Information

Update the following files with your information:

- **Hero Section** (`components/Hero.tsx`): Replace `[Your Name]` with your actual name
- **About Section** (`components/About.tsx`): Update the photo URL and bio text
- **Contact Section** (`components/Contact.tsx`): Update email, phone, and Instagram handle
- **Metadata** (`app/layout.tsx`): Update SEO metadata with your information

### 2. Projects

Edit `data/projects.ts` to add/update your projects:

```typescript
{
  id: "unique-id",
  slug: "project-slug",
  title: "Project Title",
  description: "Brief description",
  type: "Residential" | "Commercial",
  location: "City, Country",
  year: "2024",
  area: "1,200 sq ft",
  mainImage: "image-url",
  images: ["image1", "image2"],
  overview: ["Paragraph 1", "Paragraph 2"],
  colorPalette: [
    { name: "Color Name", hex: "#hexcode" }
  ],
  materials: ["Material 1", "Material 2"]
}
```

### 3. Images

- Replace placeholder images with your own project photos
- Recommended image size: 1200x800px for main images, 800x600px for gallery
- Use high-quality images for best results
- Images are optimized automatically by Next.js

### 4. Resume

Add your resume PDF to the `public` folder as `resume.pdf`. The download button in the Contact section will automatically link to it.

### 5. Colors & Typography

The color palette and fonts are defined in:
- `tailwind.config.ts` - Custom beige/neutral colors
- `app/layout.tsx` - Font configuration (Playfair Display + Inter)

### 6. Social Links

Update Instagram and other social links in:
- `components/Contact.tsx`
- `components/Footer.tsx`

### 7. Domain & SEO

Update the following for production:
- `app/sitemap.ts` - Replace `yourdomain.com` with your actual domain
- `public/robots.txt` - Update sitemap URL
- `app/layout.tsx` - Update OpenGraph metadata

## Project Structure

```
interior-designer-portfolio/
├── app/
│   ├── layout.tsx          # Root layout with fonts & metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── sitemap.ts          # SEO sitemap
│   └── projects/
│       └── [slug]/
│           └── page.tsx    # Individual project pages
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Portfolio.tsx       # Portfolio grid
│   ├── Services.tsx        # Services section
│   ├── Contact.tsx         # Contact form
│   ├── Footer.tsx          # Footer
│   ├── SectionHeader.tsx   # Reusable section header
│   └── SmoothScroll.tsx    # Lenis smooth scroll wrapper
├── data/
│   └── projects.ts         # Project data
├── lib/
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## Design Philosophy

This portfolio follows a minimalist, elegant design approach:

- **High whitespace** for breathing room
- **Neutral palette** (warm beiges, off-whites, muted browns, greys)
- **Serif + Sans-serif** typography pairing
- **Subtle animations** that enhance without distracting
- **Clean layouts** with strong visual hierarchy
- **Apple-like smoothness** in interactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

## Credits

Built with ❤️ for interior designers who value beautiful, intentional design.

