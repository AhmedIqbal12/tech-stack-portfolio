# AI Engineer Portfolio Website

## Overview
A premium, interactive portfolio website showcasing AI engineering expertise with a dark, futuristic design aesthetic inspired by Accenture and Apple.

## Recent Changes (December 16, 2025)
- **Design System**: Implemented "Deep Space Intelligence" aesthetic with dark background, purple/indigo gradients, and modern typography (Space Grotesk + Inter)
- **3D Interactions**: Custom CSS-based 3D effects using transforms, parallax scrolling, and mouse-reactive tilt cards
- **Hero Section**: Two-column layout with embedded video card and call-to-action
- **About Section**: AI/robotics stock imagery in a responsive grid layout
- **Quotes Section**: Staggered grid of AI quote cards with tilt effects
- **Skills Section**: Center-aligned technical expertise cards with 3D hover effects
- **Projects Slider**: Apple-style 3D carousel with 100+ generated projects, auto-play enabled
- **Impact & Vision**: Metrics-driven sections with parallax scroll effects
- **Contact Section**: Form with 3D input fields (frontend only, no backend email integration)

## Project Architecture
- **Frontend**: React 19 + Vite, using Wouter for routing
- **Styling**: Tailwind CSS v4 with custom theme variables
- **Animations**: Framer Motion for advanced interactions
- **Carousel**: Embla Carousel with autoplay plugin
- **Assets**: AI-generated imagery + stock photos for robots/labs

## User Preferences
- Clean, corporate aesthetic (not gaming/flashy)
- Minimal text overlays on video
- Apple/IBM-inspired layout patterns
- 3D effects without Three.js (CSS-only)
- Auto-scrolling project showcase

## Contact Form Note
Email integration (Resend connector) was proposed but dismissed by user. The contact form is currently frontend-only. If backend email is needed in the future, consider:
- Setting up Resend integration for transactional emails
- OR requesting SMTP credentials to store as secrets
- Implementing `/api/contact` endpoint in `server/routes.ts`

## File Structure
- `client/src/components/sections/` - Main UI sections (Hero, About, Skills, etc.)
- `client/src/components/ui/` - Reusable UI components (TiltCard, Button, etc.)
- `attached_assets/` - Video, images, and generated content
- `server/` - Express backend (currently minimal, ready for expansion)

## Development
- Run: `npm run dev` (starts Express + Vite)
- Port: 5000 (frontend)
- Backend: Ready but not currently required
