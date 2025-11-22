# Radix UI Multipurpose Dashboard

A modern, multipurpose dashboard built with **Radix UI primitives**, **Next.js 16**, and **Tailwind CSS**. This project showcases the power and flexibility of Radix UI's unstyled, accessible components with beautiful, bespoke styling.

## Features

- **Next.js 16** with App Router and React 19
- **Radix UI Primitives** - Unstyled, accessible components
- **Tailwind CSS** - Utility-first styling
- **TypeScript** - Full type safety
- **Dark Mode** - Beautiful dark theme by default
- **Responsive Design** - Works seamlessly across all devices
- **Framer Motion** - Smooth animations (ready to use)
- **Lucide Icons** - Modern, consistent iconography

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: Radix UI Primitives
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Utilities**: clsx, tailwind-merge, class-variance-authority

## Radix UI Components Included

This dashboard includes styled implementations of the following Radix UI primitives:

- **Dialog** - Modal dialogs with overlay
- **Dropdown Menu** - Context menus and dropdowns
- **Tabs** - Tabbed interfaces
- **Avatar** - User profile images with fallbacks
- **Switch** - Toggle switches
- **Progress** - Progress indicators
- **Separator** - Visual dividers
- **Accordion** - Collapsible content sections
- **Alert Dialog** - Confirmation dialogs
- **Checkbox** - Checkbox inputs
- **Hover Card** - Hover-triggered content
- **Label** - Accessible form labels
- **Navigation Menu** - Navigation components
- **Popover** - Popover content
- **Radio Group** - Radio button groups
- **Select** - Custom select dropdowns
- **Slider** - Range sliders
- **Toast** - Notification toasts
- **Toggle** - Toggle buttons
- **Tooltip** - Contextual tooltips

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd radixui-multipurpose-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
radixui-multipurpose-dashboard/
├── app/                      # Next.js App Router
│   ├── components/          # Components showcase page
│   ├── globals.css          # Global styles & CSS variables
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page (dashboard)
├── components/
│   ├── dashboard/           # Dashboard-specific components
│   │   ├── dashboard-layout.tsx
│   │   ├── header.tsx
│   │   └── sidebar.tsx
│   └── ui/                  # Radix UI components with styling
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── dropdown-menu.tsx
│       ├── progress.tsx
│       ├── separator.tsx
│       ├── switch.tsx
│       └── tabs.tsx
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
└── public/                 # Static assets
```

## Pages

- **/** - Main dashboard with stats, charts, and project cards
- **/components** - Showcase of all Radix UI components with examples

## Customization

### Colors

The project uses CSS variables for theming. Modify the colors in `app/globals.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  /* ... more variables */
}

.dark {
  --background: 240 10% 3.9%;
  --foreground: 0 0% 98%;
  /* ... more variables */
}
```

### Adding New Components

1. Create a new component in `components/ui/`
2. Style it using Tailwind CSS
3. Export it for use in your pages

### Tailwind Configuration

Customize the design system in `tailwind.config.ts`:
- Colors
- Border radius
- Animations
- Spacing
- Typography

## Design Philosophy

This project follows these design principles:

1. **Accessibility First** - Radix UI handles ARIA attributes, focus management, and keyboard navigation
2. **Customizable** - All components are styled with Tailwind, easy to modify
3. **Type Safe** - Full TypeScript support throughout
4. **Performance** - Optimized with Next.js 16 and Turbopack
5. **Modern** - Uses latest React patterns and best practices

## Inspiration

This dashboard takes design inspiration from modern enterprise products like WorkOS, featuring:
- Clean, professional aesthetic
- Sophisticated dark mode
- Subtle animations and microinteractions
- Excellent typography and spacing
- Clear visual hierarchy

## License

See [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Radix UI](https://www.radix-ui.com/) - For the excellent primitive components
- [Tailwind CSS](https://tailwindcss.com/) - For the utility-first CSS framework
- [Next.js](https://nextjs.org/) - For the React framework
- [Lucide](https://lucide.dev/) - For the beautiful icons
