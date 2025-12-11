# Quick Setup Guide

## First Time Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Customize Your Information**
   - Edit `components/Hero.tsx` - Replace `[Your Name]` with your name
   - Edit `components/About.tsx` - Update photo and bio
   - Edit `components/Contact.tsx` - Update contact details
   - Edit `data/projects.ts` - Add your projects

3. **Add Your Assets**
   - Add your resume PDF to `public/resume.pdf`
   - Replace placeholder images with your project photos
   - Add a favicon if desired

4. **Update SEO Settings**
   - Edit `app/layout.tsx` - Update metadata
   - Edit `app/sitemap.ts` - Replace `yourdomain.com` with your domain
   - Edit `public/robots.txt` - Update sitemap URL

5. **Run Development Server**
   ```bash
   npm run dev
   ```

6. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Key Files to Edit

- **Hero Section**: `components/Hero.tsx`
- **About Section**: `components/About.tsx`
- **Projects**: `data/projects.ts`
- **Contact Info**: `components/Contact.tsx`
- **Services**: `components/Services.tsx` (if you want to customize)
- **SEO**: `app/layout.tsx`

## Color Customization

Edit `tailwind.config.ts` to customize the color palette. The current palette uses:
- Beige tones (50-900)
- Neutral grays (50-900)

## Typography

Fonts are configured in `app/layout.tsx`:
- **Serif**: Playfair Display (for headings)
- **Sans-serif**: Inter (for body text)

You can change these by updating the Google Fonts imports.

## Image Guidelines

- **Main project images**: 1200x800px recommended
- **Gallery images**: 800x600px recommended
- **About photo**: 800x1000px (portrait) recommended
- Use high-quality images for best results
- Images are automatically optimized by Next.js

## Need Help?

Check the main `README.md` for detailed documentation.

