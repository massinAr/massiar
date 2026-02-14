# Portfolio Website

A minimalist personal portfolio and blog built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Clean, minimalist design
- 🌓 Dark/light mode with system preference detection
- 📱 Fully responsive layout
- ⚡ Built with Next.js 16 and React 19
- 🎯 TypeScript for type safety
- 💨 Tailwind CSS for styling
- 🚀 Deployed on Netlify

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Project Structure

```
├── app/                  # Next.js app directory
│   ├── layout.tsx       # Root layout with theme provider
│   ├── page.tsx         # Homepage
│   └── globals.css      # Global styles
├── components/          # React components
│   ├── layout/         # Layout components (Header, Footer, Container)
│   ├── ui/             # UI components (ThemeToggle, Card)
│   ├── sections/       # Page sections (About, Projects, Blog, Contact)
│   └── providers/      # Context providers
├── lib/                # Utility functions and constants
└── public/             # Static assets
```

## Customization

1. Update your personal information in `lib/constants.ts`
2. Modify the About section in `components/sections/About.tsx`
3. Add your projects in `components/sections/Projects.tsx`
4. Add your blog posts in `components/sections/Blog.tsx`
5. Update social links in `lib/constants.ts`

## Deployment

This site is configured for deployment on Netlify with automatic SSL and custom domain support.

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Netlify will automatically detect the build settings from `netlify.toml`
4. Your site will be deployed!

### Custom Domain

To connect your custom domain:
1. Go to Netlify Domain Settings
2. Add your custom domain
3. Update DNS records at your registrar
4. Enable HTTPS (automatic with Netlify)

## Technologies

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [next-themes](https://github.com/pacocoursey/next-themes) - Theme switching
- [Netlify](https://www.netlify.com/) - Hosting

## License

MIT
