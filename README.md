# Capsule Website

A beautiful, animated website for a desert capsule house rental service. Built with React, Vite, GSAP, and Tailwind CSS.

![Website Preview](./src/assets/showcase-img.png)

## Features

- Smooth scroll animations with GSAP ScrollTrigger
- Preloader animation
- Horizontal scrolling showcase
- Interactive gallery with scroll-based transitions
- Responsive design for mobile and desktop
- Marquee text animations
- Sticky column animations

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Customization Guide

### 1. Change Colors

Edit `src/index.css` and modify the CSS variables in the `:root` selector:

```css
:root {
  /* Main background colors */
  --base-100: #181717;    /* Primary background */
  --base-200: #292725;    /* Secondary background */
  --base-300: #f5f5f5;    /* Light text/accents */
  
  /* Text colors */
  --text-primary: #f4efe7;    /* Main text */
  --text-secondary: #b1a696;  /* Secondary text */
  --text-muted: #a79c8d;      /* Muted text */
  --text-dark: #2a2725;       /* Dark text */
  
  /* Accent colors */
  --accent-warm: #c4c1b9;
  --accent-border: #4f4b48;
  
  /* Component-specific colors */
  --card-bg: #2a2725;
  --tag-border: #b1a696;
}
```

### 2. Change Fonts

Edit `src/index.css` and replace the Google Fonts import:

```css
/* Change this line to use different fonts */
@import url("https://fonts.googleapis.com/css2?family=Your+Font&display=swap");
```

Then update the font-family:

```css
html, body {
  font-family: "Your Font", sans-serif;
}
```

### 3. Change Text Content

#### Welcome Section
Edit `src/constants/welcome.js`:
- `welcomeLinesLG` - Desktop text lines
- `welcomeLinesSM` - Mobile text lines
- `chooseLinesLG` - Choose section desktop text
- `chooseLinesSM` - Choose section mobile text

#### Activities Section
Edit `src/constants/activites.js`:
- `activitiesLinesLG` - Activities heading text

#### Testimonials/Feedback
Edit `src/constants/feedback.js`:
- `feedbackH1LG` - Testimonial quotes (array of arrays)
- `feedbackReviewLG` - Reviewer info [Name, Location, Image, Progress]

#### Hero Section
Edit `src/components/Hero/Hero.jsx`:
- Change the main heading "Capsules®"
- Change the tagline "Closer to Nature—Closer to Yourself"
- Change the description text

#### Other Components
Most text is directly in the component files:
- `src/components/Choose/Choose.jsx` - Tag labels (Sustainable, Nature-Care, etc.)
- `src/components/Activities/Activities.jsx` - Activity difficulty labels
- `src/components/Footer/Footer.jsx` - Footer text and links
- `src/components/Gallery/Gallery.jsx` - Gallery captions

### 4. Change Images

Replace images in `src/assets/` folder:
- `cap1.png` - Hero background
- `hero-mobile.png` - Mobile hero background
- `welcome-1.png`, `welcome-2.png` - Welcome section images
- `background1.png`, `background2.png`, `background3.png`, `background4.png` - Gallery images
- `activities-1.png`, `activities-2.png`, `activities-3.png` - Activity showcase images
- `cap1-square.jpg`, `cap2-square.jpg`, `cap3-square.jpg` - Sticky columns images
- `review1.png`, `review2.png`, `review3.png` - Testimonial avatars
- `smoke_final.mp4` - Hero smoke effect video

### 5. Change Page Title

Edit `index.html`:
```html
<title>Your Website Title</title>
```

## Project Structure

```
capsule-website/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and videos
│   ├── components/     # React components
│   │   ├── Activities/
│   │   ├── Buttons/
│   │   ├── Choose/
│   │   ├── Feedback/
│   │   ├── Footer/
│   │   ├── FooterBanner/
│   │   ├── Gallery/
│   │   ├── Hero/
│   │   ├── Layouts/
│   │   ├── MapLink/
│   │   ├── Marquee/
│   │   ├── Navbar/
│   │   ├── Preloader/
│   │   ├── Showcase/
│   │   ├── StickyCols/
│   │   └── Welcome/
│   ├── constants/      # Text content
│   ├── layouts/        # Layout components
│   ├── lib/            # Utility functions
│   ├── pages/          # Page components
│   ├── Router/         # Routing configuration
│   ├── index.css       # Global styles
│   └── main.jsx        # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Technologies Used

- React 19
- Vite 6
- Tailwind CSS 4
- GSAP 3 (with ScrollTrigger, ScrollSmoother, SplitText)
- React Router DOM 7
- React Icons
- React Responsive

## License

This is a clone of the Awwwards-winning "capsule.moyra.co" website, created for educational purposes.
