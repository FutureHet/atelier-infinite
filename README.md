# ATELIER INFINITE — Virtual 3D Art Gallery & Artist Story Platform

A sunlit minimalist virtual 3D museum showcasing original paintings by **Het Patel**, featuring architectural wing walkthroughs, 3-part artwork narratives (**Story**, **Inspiration**, **Process**), and interactive 360° surround worlds tailored to each painting.

## Tech Stack
- **Frontend:** React 18, TypeScript, Vite 6
- **Styling:** Tailwind CSS + frosted-glass CSS custom properties (`Cormorant Garamond` + `Plus Jakarta Sans`)
- **3D & Immersion:** Three.js, React Three Fiber, Drei, Web Audio procedural ambient soundscapes, and graceful CSS 3D fallback
- **State:** Zustand

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Configuring Private Acquisition Inquiries
By default, the Inquiry Drawer formats a collector dossier request cleanly and offers a direct email fallback. To connect a serverless form backend (such as Formspree or a custom API), set:

```bash
VITE_INQUIRY_ENDPOINT=https://formspree.io/f/your-form-id
```

## Deployment

### GitHub Pages
This repository includes `.github/workflows/deploy.yml`. Enable **Settings → Pages → Source: GitHub Actions** and every push to `main` builds and publishes automatically.

### Vercel
Import the repository in Vercel with default Vite settings:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

See [ASSET_GUIDE.md](./ASSET_GUIDE.md) for replacing placeholder paintings with high-resolution photographs of your physical works.
