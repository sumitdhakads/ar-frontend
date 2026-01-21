# AR Next.js Project

This is a Next.js conversion of the original MindAR AR image tracking project. It maintains the exact same functionality and appearance as the original HTML version.

## Features

- AR Image Tracking using MindAR and A-Frame
- Video overlay on detected target images
- Dynamic URL parameters support for custom mind files and videos
- Status display showing AR state
- Start button for user-initiated AR experience

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Production

```bash
npm run build
npm start
```

## Usage

### Default Usage

Simply navigate to the root URL to use the default configuration:

```
http://localhost:3000
```

### Custom Mind File and Video

You can specify custom mind files and videos using query parameters:

```
http://localhost:3000?mindfileurl=YOUR_MIND_FILE_URL&videourl=YOUR_VIDEO_URL
```

Example:
```
http://localhost:3000?mindfileurl=https://example.com/custom.mind&videourl=https://example.com/custom.mp4
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   └── ARScene.tsx         # AR scene component with all functionality
├── public/
│   └── assets/             # Copy your assets folder here
├── package.json
├── next.config.js
└── tsconfig.json
```

## Assets

Make sure to copy your `assets` folder from the original project to the `public/assets` directory:

```bash
cp -r assets public/assets
```

The component references assets from `/assets/` which maps to `public/assets/`.

## How It Works

1. The AR scene is loaded dynamically with `ssr: false` to ensure it only runs in the browser
2. A-Frame and MindAR scripts are loaded programmatically when the component mounts
3. All original functionality from `app.js` is preserved in the `ARScene` component
4. The exact same HTML structure from `index.html` is rendered within the component

## Original Functionality Preserved

- ✅ Query parameter support for custom mind files and videos
- ✅ Status display showing AR state
- ✅ Start button for initiating AR
- ✅ Target found/lost event handling
- ✅ Video play/pause on target detection
- ✅ Camera configuration
- ✅ Same visual appearance and layout

## Technologies

- Next.js 14
- React 18
- TypeScript
- A-Frame 1.2.0
- MindAR 1.2.0

## Notes

- The component uses dynamic imports with SSR disabled because A-Frame requires browser APIs
- Scripts are loaded programmatically to ensure proper initialization order
- All event listeners and DOM manipulations from the original code are preserved
