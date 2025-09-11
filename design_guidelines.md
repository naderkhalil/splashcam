# Splash Cam Design Guidelines

## Design Approach
**Reference-Based Approach** - Drawing inspiration from Strava (sports community), Surfline (live cams + conditions), and Foursquare (location discovery) to create a modern sports discovery platform that balances utility with visual appeal.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Brand Orange: 25 85% 55% (energetic basketball orange)
- Deep Navy: 220 25% 15% (professional, reliable)

**Supporting Colors:**
- Light Gray: 210 10% 95% (backgrounds, cards)
- Medium Gray: 210 8% 60% (secondary text)
- Success Green: 120 70% 45% (busy meter - low)
- Warning Amber: 40 90% 55% (busy meter - medium)
- Alert Red: 0 75% 50% (busy meter - high)

### Typography
- **Primary Font:** Inter (Google Fonts) - clean, modern readability
- **Display Font:** Outfit (Google Fonts) - bold headings and CTAs
- **Hierarchy:** 
  - Hero: text-4xl font-bold
  - Section headers: text-2xl font-semibold
  - Card titles: text-lg font-medium
  - Body: text-base font-normal

### Layout System
**Spacing Units:** Consistent use of Tailwind units 2, 4, 8, 12, 16
- Small gaps: gap-2, p-2
- Standard spacing: p-4, m-4, gap-4
- Section spacing: py-8, my-8
- Large sections: py-12, py-16

### Component Library

**Navigation:**
- Fixed header with logo, city selector, and user actions
- Mobile: Hamburger menu with slide-out navigation
- Breadcrumb navigation for court details

**Court Cards:**
- Clean white cards with subtle shadows
- Court image, name, neighborhood, key stats
- Busy meter indicator with color-coded dots
- Favorite heart icon (outline/filled states)

**Busy Meter:**
- Horizontal bar with color segments
- Live dot indicator showing current status
- Vote buttons for user input
- Recent activity timestamps

**Data Displays:**
- Icon + label pairs for court amenities
- Grid layouts for court listings
- List views for detailed information

**Forms & Interactions:**
- Rounded buttons with brand orange primary
- Subtle hover states and transitions
- Form inputs with focus states

## Visual Treatment

**Cards & Surfaces:**
- White backgrounds with subtle shadows (shadow-sm)
- Rounded corners (rounded-lg)
- Clean borders when needed (border-gray-200)

**Interactive Elements:**
- Primary buttons: Orange background, white text
- Secondary buttons: Outline style with orange border
- Hover: Subtle scale (hover:scale-105) and shadow increases

**Status Indicators:**
- Busy meter: Colored bars with smooth gradients
- Online/offline indicators: Green/gray dots
- Favorite status: Filled/outline heart icons

## Images
**Court Photos:**
- Landscape aspect ratio (16:9 or 4:3)
- High contrast, clear court visibility
- Consistent lighting and saturation
- Placeholder images showing basketball courts from various angles

**City Headers:**
- Wide banner images of city skylines or iconic courts
- Subtle overlay gradients for text readability
- No large hero image on homepage - focus on quick city selection

**Icon Usage:**
- Heroicons for UI elements (location, heart, camera, etc.)
- Consistent stroke width and style
- 20px default size, 24px for emphasis

## Layout Principles
- **Mobile-first responsive design**
- **Clean typography hierarchy** with ample whitespace
- **Card-based layouts** for easy scanning
- **Sticky navigation** for quick city switching
- **Bottom-heavy information** - most important data prominently displayed

This creates a trustworthy, sports-focused platform that feels both modern and functional for basketball players discovering courts in their area.