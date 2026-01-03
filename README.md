# Netflix UI Clone

A pixel-perfect recreation of Netflix's user interface built with React.js, featuring responsive design and lazy loading for optimal performance.

## Features

- 🎨 **Pixel-Perfect UI**: Faithful recreation of Netflix's design
- 📱 **Mobile Responsive**: Fully responsive design for all screen sizes
- ⚡ **Lazy Loading**: Images load only when visible for better performance
- 🎬 **Hero Section**: Dynamic featured content with auto-rotation
- 🎭 **Movie Rows**: Horizontal scrolling movie rows with smooth navigation
- 🎯 **Modern Stack**: Built with React 18, Vite, and modern CSS

## Tech Stack

- **React.js** - UI library
- **Vite** - Build tool and dev server
- **React Icons** - Icon library
- **CSS3** - Styling with modern features

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
Netflix-ui/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Header.css
│   │   ├── Hero.jsx            # Featured hero section
│   │   ├── Hero.css
│   │   ├── MovieRow.jsx        # Horizontal movie rows
│   │   ├── MovieRow.css
│   │   ├── LazyImage.jsx       # Lazy loading image component
│   │   ├── LazyImage.css
│   │   ├── Footer.jsx          # Footer component
│   │   └── Footer.css
│   ├── App.jsx                 # Main app component
│   ├── App.css
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Key Features Explained

### Lazy Loading
Images use Intersection Observer API to load only when they enter the viewport, significantly improving initial page load time.

### Responsive Design
- Desktop: Full navigation and large hero section
- Tablet: Adjusted spacing and font sizes
- Mobile: Collapsible menu and optimized layouts

### Performance Optimizations
- Lazy image loading
- Smooth scrolling with CSS
- Optimized re-renders with React hooks
- Efficient scroll event handling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes only.

