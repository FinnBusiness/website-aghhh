# Urban Archaeology Website Design Guidelines

## Design Approach
**Reference-Based with Vintage Modern Fusion**: Drawing inspiration from modern portfolio sites (like Airbnb for clean layouts, Stripe for restraint) while incorporating vintage/antique aesthetic sensibilities. The design should feel contemporary and accessible while honoring the character of the business.

## Core Design Principles
1. **Clean Modernism with Vintage Soul**: Contemporary layout structures paired with vintage-inspired typography and subtle textural elements
2. **Visual Storytelling**: Let the storefront photograph and category imagery communicate the shop's character
3. **Approachable Simplicity**: Clear hierarchy, easy scanning, no unnecessary complexity

## Typography System

**Primary Font Stack**:
- Headings: Serif font (Google Fonts: "Playfair Display" or "Crimson Text") - evokes vintage elegance
- Body: Sans-serif (Google Fonts: "Inter" or "DM Sans") - ensures modern readability

**Type Scale**:
- Hero Title (Business Name): text-5xl md:text-7xl, font-bold
- Section Headings: text-3xl md:text-4xl, font-semibold
- Subheadings: text-xl md:text-2xl
- Body Text: text-base md:text-lg
- Small Text (footer/captions): text-sm

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm
- Section padding: py-16 md:py-24
- Content spacing: space-y-8 to space-y-12
- Component gaps: gap-6 to gap-8

**Container Strategy**:
- Max width: max-w-6xl for content sections
- Full-width hero with contained overlay content
- Asymmetric layouts where appropriate for visual interest

## Page Sections & Components

### 1. Header/Navigation
Minimal fixed header with business name and optional "Contact" anchor link. Clean, unobtrusive design.

### 2. Hero Section
- Full-width storefront photograph as background (70-80vh)
- Overlay with subtle gradient for text readability
- Business name prominently displayed with serif typography
- Tagline: "Vintage, Antique & Unique Finds in Sioux Falls"
- Blurred-background CTA button: "Visit Us" or "Explore Our Collection"
- **Image**: Use provided storefront photo (305208232_495566542573691_1624711743443834745_n_1764181495173.jpg)

### 3. About Section
- Two-column layout on desktop (text + complementary image or graphic element)
- Single column on mobile
- Generous padding and whitespace
- Pull quote or highlighted text: "Curating history, one piece at a time"

### 4. Item Categories Section
- Four-card grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Each category card includes:
  - Icon or simple graphic representation
  - Category title (Antiques, Vintage Décor, Collectibles, Reclaimed Pieces)
  - Brief 1-sentence description
- Subtle hover elevation effect on cards

### 5. Contact Section
- Two-column layout: Map placeholder/location info + contact details
- Address prominently displayed with location icon
- Email as clickable mailto link
- "Find Us" or "Visit Our Shop" heading
- Operating hours placeholder (can note "Visit us in person")
- Google Maps embed suggestion (static image acceptable)

### 6. Footer
- Single row layout with centered content
- Business name, address, email
- Optional social media icon placeholders
- Copyright notice
- Subtle border-top separator

## Component Library

**Cards**: Rounded corners (rounded-lg), subtle shadow (shadow-md), padding p-6
**Buttons**: Medium size (px-6 py-3), rounded (rounded-md), with blurred backgrounds when over images
**Icons**: Use Heroicons via CDN for consistency

## Images Strategy

**Required Images**:
1. **Hero Background**: Provided storefront photo - full-width, background-cover
2. **Category Icons/Graphics**: Simple line icons or placeholder graphics for each category
3. **About Section**: Optional vintage texture or complementary shop interior photo

## Responsive Behavior

**Mobile (base)**:
- Single column layouts throughout
- Hero text reduced size but still prominent
- Category cards stack vertically
- Contact section stacks vertically

**Tablet (md:)**:
- Two-column category grid
- Two-column contact section
- Increased spacing and typography

**Desktop (lg:)**:
- Four-column category grid
- Full typographic scale
- Maximum container widths engaged

## Accessibility
- Semantic HTML structure (header, main, section, footer)
- Sufficient contrast ratios for text over images
- Alt text for all images
- Keyboard-navigable interactive elements
- Focus states for all clickable elements

## Visual Polish
- Subtle transitions on interactive elements (transition-all duration-300)
- Gentle hover states that don't distract
- Consistent border radius throughout (rounded-md to rounded-lg)
- No distracting animations or scroll effects
- Professional, curated feel appropriate for antique/vintage business

This design balances modern web standards with the vintage character of Urban Archaeology, creating an inviting digital presence for the local business.