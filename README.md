# 📸 CetakFotoYuuu - Premium Photo Printing Service

<div align="center">
  <img src="https://img.shields.io/badge/React-18.3-blue?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vercel-Deploy-black?style=for-the-badge&logo=vercel" alt="Vercel" />
</div>

---

## 🎯 About

**CetakFotoYuuu** is a premium photo printing service website designed to help customers transform their digital memories into beautiful physical keepsakes. Built with modern web technologies for a professional, conversion-focused user experience.

## ✨ Features

- 🎨 **Premium Modern Design** - Luxury photography studio branding with warm emotional appeal
- 📱 **Fully Responsive** - Perfect experience on desktop, tablet, and mobile
- ⚡ **Fast Performance** - Optimized with Vite and modern React practices
- 🛒 **Conversion Focused** - Strategic CTAs and trust-building sections
- 🎭 **Smooth Animations** - Premium transitions using Motion
- 📦 **Component Library** - Built with Radix UI and shadcn/ui components

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or Bun
- pnpm (recommended) or npm

### Installation

```bash
# Clone repository
git clone https://github.com/yourusername/cetakfotoyuuu.git
cd cetakfotoyuuu

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Visit `http://localhost:5173` to see the website.

### Build for Production

```bash
# Build the project
pnpm build

# Preview production build
pnpm preview
```

## 📦 Tech Stack

- **Framework**: React 18.3 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)
- **Fonts**: Inter (body) + Playfair Display (headings)

## 🎨 Design System

### Color Palette
- **Primary**: Warm Amber (`#D97706`) - Evokes warmth, memories, quality
- **Secondary**: Orange (`#F59E0B`) - Energy and creativity
- **Background**: Stone (`#FAFAF9`) - Clean, premium feel
- **Text**: Stone 900 (`#1C1917`) - High readability

### Typography
- **Headings**: Playfair Display (elegant serif)
- **Body**: Inter (modern sans-serif)

## 📂 Project Structure

```
cetakfotoyuuu/
├── src/
│   ├── app/
│   │   ├── App.tsx              # Main application component
│   │   └── components/
│   │       ├── ui/              # Reusable UI components
│   │       └── figma/           # Figma-specific components
│   ├── styles/
│   │   ├── fonts.css            # Font imports
│   │   ├── tailwind.css         # Tailwind imports
│   │   └── theme.css            # Design tokens
│   └── main.tsx                 # App entry point
├── public/                      # Static assets
├── vercel.json                  # Vercel deployment config
└── package.json
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/cetakfotoyuuu)

Or manually:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

## 📄 Pages & Sections

- ✅ Hero Section with emotional storytelling
- ✅ Featured Services (6 premium services)
- ✅ Product Showcase with pricing
- ✅ Why Choose Us (trust indicators)
- ✅ Customer Testimonials
- ✅ FAQ Section (accordion)
- ✅ WhatsApp CTA
- ✅ Contact Form
- ✅ Newsletter Subscription
- ✅ Premium Footer

## 🛠️ Customization

### Update Contact Information

Edit `src/app/App.tsx`:

```tsx
// Phone
<p className="text-muted-foreground">+62 812-3456-7890</p>

// Email
<p className="text-muted-foreground">hello@cetakfotoyuuu.com</p>

// Address
<p className="text-muted-foreground">Jl. Merdeka No. 123, Jakarta Pusat</p>
```

### Update WhatsApp Link

```tsx
// Replace with your WhatsApp number (format: 628xxxxxxxxxx)
<Button onClick={() => window.open('https://wa.me/628123456789')}>
```

### Change Colors

Edit `src/styles/theme.css`:

```css
:root {
  --primary: #D97706;    /* Your brand color */
  --secondary: #F59E0B;  /* Secondary color */
  /* ... */
}
```

## 📸 Adding Images

For product images and gallery:

1. Add images to `public/images/`
2. Import using `ImageWithFallback` component
3. Or use Unsplash integration for placeholders

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💼 Business Information

**CetakFotoYuuu** - Premium Photo Printing Service
- Print Your Memories Beautifully
- Same Day Service Available
- 100% Quality Guaranteed
- Serving 1000+ Happy Customers

---

<div align="center">
  <p>Made with ❤️ for preserving precious memories</p>
  <p>© 2026 CetakFotoYuuu. All rights reserved.</p>
</div>
