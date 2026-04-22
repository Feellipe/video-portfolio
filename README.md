# Video Editor Portfolio

A modern Netflix-style portfolio for showcasing video editing work. Built with Next.js 16, TypeScript, and TailwindCSS with shadcn/ui components.

![Project Preview](https://img.shields.io/badge/Next.js-16.1.1-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)

## Features

- **Netflix-style Interface** - Smooth horizontal scrolling video rows
- **Video Categories** - Organized by Instagram Reels, YouTube Shorts, and Long Form content
- **Video Player Modal** - Watch videos directly on the page
- **Responsive Design** - Optimized for all devices
- **Dark Theme** - Modern dark mode aesthetic
- **Skills Section** - Showcase your technical skills
- **Contact Section** - Easy contact integration

## Tech Stack

- **Framework:** Next.js 16.1.1 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS 4
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Database:** Prisma (optional)
- **Authentication:** NextAuth (optional)

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd <your-project-name>
```

2. Install dependencies:
```bash
bun install
# or
npm install
# or
yarn install
```

3. Run the development server:
```bash
bun run dev
# or
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── src/
│   ├── app/              # Next.js app router
│   ├── components/       # React components
│   │   ├── ui/          # shadcn/ui components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── VideoRow.tsx
│   │   ├── VideoCard.tsx
│   │   └── ...
│   ├── lib/             # Utility functions and data
│   └── hooks/           # Custom React hooks
├── public/              # Static assets
└── prisma/             # Database schema (optional)
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign up/login
3. Click "New Project" and import your repository
4. Vercel will auto-detect Next.js and configure everything
5. Click "Deploy"

Alternatively, use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

### Environment Variables

If using database or authentication, add these in Vercel:

```env
DATABASE_URL=your-database-url
NEXTAUTH_URL=your-domain-url
NEXTAUTH_SECRET=your-secret-key
```

## Customization

### Updating Videos

Edit `src/lib/video-data.ts` to add or modify your video content:

```typescript
export const allVideos = {
  instagramReels: [
    {
      id: "1",
      title: "Your Video Title",
      thumbnail: "/path/to/thumbnail.jpg",
      videoUrl: "/path/to/video.mp4",
      // ...
    }
  ],
  // ...
}
```

### Updating Skills

Edit `src/lib/skills-data.ts` to update your skills section.

### Updating Contact Info

Edit the contact section in `src/app/page.tsx`.

## License

This project is private and proprietary.

---

Built with ❤️ by [Your Name]
