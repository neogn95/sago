# SAGO

A modern, responsive web application for searching and browsing GIFs powered by the Giphy API. Built with Next.js, React, and TypeScript.

##  Features

-  **Smart Search** - Search millions of GIFs with debounced input to minimize API calls
-  **Trending GIFs** - Discover what's trending on initial load
-  **Responsive Design** - Optimized for mobile, tablet, and desktop
-  **Modern UI** - Premium design with glassmorphism, gradients, and smooth animations
-  **Dark Mode** - Automatic dark mode support based on system preferences
-  **Accessible** - Keyboard navigation and screen reader support
-  **Performance** - Lazy loading images and infinite scroll
-  **Secure** - API keys protected with environment variables

##  Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn
- A Giphy API key (free from [Giphy Developers](https://developers.giphy.com/))

### Installation

1. **Clone the repository** (or use your existing project)
   ```bash
   cd sago
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy the example environment file:
   ```bash
   copy .env.local.example .env.local
   ```
   
   Open `.env.local` and add your Giphy API key:
   ```env
   NEXT_PUBLIC_GIPHY_API_KEY=your_actual_api_key_here
   ```

   > **How to get a Giphy API key:**
   > 1. Visit [Giphy Developers](https://developers.giphy.com/)
   > 2. Sign up or log in
   > 3. Create a new app
   > 4. Copy your API key
   > 5. Paste it in `.env.local`

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

##  Technology Stack

- **Framework**: [Next.js 16.1.6](https://nextjs.org/) - React framework with App Router
- **UI Library**: [React 19.2.3](https://react.dev/) - Component-based UI library
- **Language**: [TypeScript 5.x](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Styling**: [Tailwind CSS 4.x](https://tailwindcss.com/) - Utility-first CSS framework
- **API**: [Giphy API](https://developers.giphy.com/) - GIF search and discovery
- **Fonts**: [Geist](https://vercel.com/font) - Modern font family by Vercel

##  Project Structure

```
sago/
├── app/
│   ├── globals.css          # Global styles and animations
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main application page
├── components/
│   ├── EmptyState.tsx       # Empty state component
│   ├── GifCard.tsx          # Individual GIF card
│   ├── GifGrid.tsx          # Responsive grid layout
│   ├── GifModal.tsx         # Modal for detailed view
│   ├── LoadingSpinner.tsx   # Loading indicator
│   └── SearchBar.tsx        # Search input with debouncing
├── lib/
│   ├── giphy.ts             # Giphy API service layer
│   └── utils.ts             # Utility functions
├── types/
│   └── gif.ts               # TypeScript type definitions
├── .env.local.example       # Environment variable template
├── .gitignore               # Git ignore rules (includes .env.local)
└── package.json             # Project dependencies
```

##  Key Features Explained

### Search Functionality
- **Debounced Input**: Search queries are debounced by 300ms to reduce unnecessary API calls
- **Auto-search**: Results update automatically as you type
- **Clear Button**: Quickly clear your search and return to trending GIFs

### GIF Display
- **Responsive Grid**: Adapts from 1 to 4 columns based on screen size
- **Lazy Loading**: Images load only when visible for better performance
- **Hover Effects**: Smooth animations reveal GIF titles and creators
- **Staggered Animations**: GIFs fade in sequentially for a polished look

### Modal View
- **Full-Size Display**: View GIFs in their original resolution
- **Keyboard Support**: Press `Escape` to close, `Tab` to navigate
- **Copy Link**: One-click to copy GIF URL to clipboard
- **External Link**: Open GIF directly on Giphy

### Load More
- **Infinite Scroll**: Load 25 more GIFs with each click
- **Smart Pagination**: Automatically tracks offset for seamless browsing

##  Security

- **Environment Variables**: API keys are stored in `.env.local` (git-ignored)
- **Client-Side Safety**: Uses `NEXT_PUBLIC_` prefix for safe client-side access
- **No Hardcoded Keys**: Template file (`.env.local.example`) contains no sensitive data
- **Content Rating**: All GIFs filtered to 'G' rating for family-friendly content

##  Design Highlights

- **Gradient Accents**: Purple, pink, and blue gradients throughout
- **Glassmorphism**: Frosted glass effects on search bar and modal
- **Dark Mode**: Automatic theme switching based on system preferences
- **Custom Scrollbar**: Gradient-styled scrollbar matching the theme
- **Micro-Animations**: Smooth transitions and hover effects
- **Modern Typography**: Geist font family for clean, readable text

##  Responsive Breakpoints

- **Mobile**: 1 column grid (< 640px)
- **Tablet**: 2 columns (640px - 1024px)
- **Desktop**: 3 columns (1024px - 1280px)
- **Large Desktop**: 4 columns (> 1280px)

##  Testing

### Build the project
```bash
npm run build
```

### Run linting
```bash
npm run lint
```

### Start production server
```bash
npm start
```

##  Deployment

This app is ready to deploy on [Vercel](https://vercel.com):

1. Push your code to GitHub (make sure `.env.local` is not committed!)
2. Import your repository on Vercel
3. Add your `NEXT_PUBLIC_GIPHY_API_KEY` in Vercel's environment variables
4. Deploy!

##  Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

##  Contributing

Feel free to submit issues and enhancement requests!

##  License

This project is open source and available under the MIT License.

##  Acknowledgments

- [Giphy](https://giphy.com) for providing the GIF API
- [Next.js](https://nextjs.org/) for the amazing framework
- [Vercel](https://vercel.com) for fonts and hosting platform

---

**Built with ❤️ using Next.js and TypeScript**
