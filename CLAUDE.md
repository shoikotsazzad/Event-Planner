# CLAUDE.md — Bloom Events (Portfolio Demo)

## Project Overview

**Project Name:** Bloom Events  
**Type:** Portfolio demo — fictional luxury wedding & event planning company in Dhaka, Bangladesh  
**Stack:** Next.js 14 (App Router), Tailwind CSS, Framer Motion  
**Vibe:** Light, romantic, soft — white/blush/dusty rose. Elegant script meets clean sans-serif. Emotional and beautiful.  
**Goal:** Show BD wedding planners & event companies what a premium visual website looks like

---

## Brand Identity

**Company Name:** Bloom Events  
**Tagline:** *"Every Moment, Perfectly Planned"*  
**Sub-tagline:** Weddings · Receptions · Corporate Events · Gaaye Holud  
**Location (fictional):** House 5, Road 3, Gulshan-1, Dhaka 1212  
**Phone:** +880 1700-000000  
**WhatsApp:** +880 1700-000000  
**Email:** hello@bloomevents.com.bd  
**Instagram:** @bloomeventsbd  
**Founded:** 2017

---

## Design Tokens

### Colors
```
--white:          #FFFFFF
--cream:          #FDF8F5   (alt section bg — warm off-white)
--blush:          #F9EDE8   (card bg, tinted sections)
--rose:           #D4847A   (primary accent — CTAs, borders, highlights)
--rose-dark:      #B5635A   (hover states)
--rose-light:     #EAB5AF   (subtle tints, icon fills)
--mauve:          #C4A0A0   (secondary accent, captions)
--deep:           #2D1B1B   (headings — dark warm brown, not pure black)
--grey:           #7A6E6E   (body text)
--light:          #EDE5E5   (borders, dividers)
```

### Typography
```
Script font:    'Cormorant Garamond' italic — hero H1, section eyebrows, pull quotes
Heading font:   'DM Serif Display' — section H2s, card titles
Body font:      'DM Sans' — nav, body text, buttons, labels
```

### Type Scale
```
Hero H1:        76px / Cormorant Garamond / italic / font-weight 400 / deep color
Section H2:     48px / DM Serif Display / font-weight 400
Card H3:        22px / DM Serif Display
Eyebrow:        11px / DM Sans / letter-spacing 0.25em / uppercase / rose color
Body:           15px / DM Sans / line-height 1.85 / grey color
Script accent:  Cormorant Garamond italic — used inline for emotional words
Button:         13px / DM Sans / font-weight 600 / letter-spacing 0.1em / uppercase
```

### Spacing
```
Section padding:    py-24 md:py-32
Container:          max-w-6xl mx-auto px-6 md:px-12
Card radius:        rounded-2xl
Button:             rounded-full
Divider:            1px solid #EDE5E5
```

### Signature Aesthetic Details
- **Petal divider SVG** between hero and first section — a horizontal row of soft rose petal shapes, full width, blush color. Use once after hero only.
- **Script + serif pairing** in headings: e.g., "Plan Your" in Cormorant italic + "Perfect Day" in DM Serif Display on the next line — alternating fonts create romantic elegance
- **Soft grain texture overlay** on hero image — CSS `noise` filter or SVG feTurbulence, very subtle (opacity 0.03)
- **Floating rose accent dots** — 3–4 tiny blush circle elements (8px, rose-light bg) scattered around hero as decoration, CSS positioned, not interactive

---

## File Structure

```
bloom-events/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Home (teasers)
│   ├── portfolio/
│   │   ├── page.tsx                # All events portfolio
│   │   └── [slug]/
│   │       └── page.tsx            # Single event detail
│   ├── packages/
│   │   └── page.tsx                # Packages & pricing
│   ├── gallery/
│   │   └── page.tsx                # Full photo gallery
│   ├── testimonials/
│   │   └── page.tsx                # All testimonials
│   └── contact/
│       └── page.tsx                # Contact + inquiry form
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── PetalDivider.tsx        # SVG petal divider
│   │   ├── WhatsAppButton.tsx
│   │   └── SectionEyebrow.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── IntroStrip.tsx          # "What we do" brief
│   │   ├── PortfolioTeaser.tsx     # 3 featured events
│   │   ├── PackagesTeaser.tsx      # 3 packages brief
│   │   ├── ProcessSection.tsx      # Timeline / how we work
│   │   ├── GalleryTeaser.tsx       # 6 photo grid
│   │   ├── TestimonialsTeaser.tsx  # 3 quotes
│   │   └── CTASection.tsx
├── data/
│   ├── events.ts
│   └── testimonials.ts
└── package.json
```

---

## Pages

---

### PAGE 1: Home (`/`)

Every section is a SHORT TEASER. Each ends with a link to the full page.

#### Hero
- Background: cream (`#FDF8F5`)
- Full viewport height
- **Center-aligned layout (not two-column):**
  - Eyebrow: "Dhaka's Premier Event Planners"
  - H1 (two-line, mixed font):
    - Line 1: *"Creating Moments"* — Cormorant Garamond, italic, 76px
    - Line 2: "That Last Forever" — DM Serif Display, 64px, deep color
  - Body (center): "From intimate weddings to grand receptions — we plan every detail so you can live every moment."
  - Two buttons: "Explore Our Work" (rose filled, white text) | "Get a Quote" (rose outline)
  - WhatsApp line: 💬 "Chat on WhatsApp" — small, mauve text, below buttons
- **Background:** Full-width hero image behind a soft white gradient overlay (left 50% is white-to-transparent, right shows image)
  - Image: `https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200`
- **Floating elements:**
  - Small card (white, rounded-2xl, shadow): "200+ Events Planned ✓" — bottom left
  - Small card (white, rounded-2xl, shadow): "⭐ 4.9 Rating" — bottom right
  - 3–4 tiny blush dot decorations (CSS absolutely positioned)
- Below hero: `<PetalDivider />` SVG separator

---

#### Intro Strip
- Background: white
- 4 event type blocks in a row, centered, with thin dividers between:
  - 💍 Weddings
  - 🎊 Gaaye Holud
  - 🥂 Reception
  - 🏢 Corporate Events
- Each: rose icon + bold name + 1-line count ("50+ Weddings Planned")
- No CTA — purely informational trust signal

---

#### Portfolio Teaser
- Background: cream
- Eyebrow: "Our Work"
- H2 (mixed font):
  - "Events We've" — Cormorant italic
  - "Brought to Life" — DM Serif Display
- 3 featured event cards in a horizontal row
  - Each: full-bleed image (aspect-[4/5]), event name + type tag on hover overlay (rose bg, white text)
- CTA: "View Full Portfolio →" → `/portfolio`

---

#### Packages Teaser
- Background: blush (`#F9EDE8`)
- Eyebrow: "What We Offer"
- H2: "Packages for\nEvery Dream"
- 3 package cards — name + 1-line description + "Starting from ৳X" — NO full details
- CTA: "See Full Packages & Pricing →" → `/packages`

---

#### Process / Timeline Section
- Background: white
- Eyebrow: "How It Works"
- H2: "Your Journey\nWith Us"
- 5 steps in a horizontal timeline (desktop) / vertical (mobile):
  - 01 · First Consultation
  - 02 · Vision & Mood Board
  - 03 · Planning & Booking
  - 04 · Coordination Day
  - 05 · Your Perfect Day
- Each step: number in rose, title in DM Serif, 1-line description
- Connected by a dashed rose line
- No CTA — this lives fully on home

---

#### Gallery Teaser
- Background: cream
- Eyebrow: "Captured Moments"
- H2: "A Glimpse\nof Our Events"
- 6 images in a 3×2 grid — all square, object-cover, slight rounded corners
- Hover: soft rose overlay + zoom
- CTA: "Explore Full Gallery →" → `/gallery`

---

#### Testimonials Teaser
- Background: blush
- Eyebrow: "Love Notes"
- H2 (Cormorant italic): *"What Our Couples Say"*
- 3 testimonial cards — quote, couple name, event type, date
- CTA: "Read All Reviews →" → `/testimonials`

---

#### CTA Section
- Background: rose (`#D4847A`) gradient to rose-dark
- Center aligned
- H2 (white, Cormorant italic): *"Your Big Day\nDeserves the Best"*
- Subtext (white/80): "Let's plan something extraordinary together. Consultations are free."
- Button (white bg, rose text, rounded-full): "Book a Free Consultation"
- Below: "Or WhatsApp us directly →" with WhatsApp icon, white text

---

### PAGE 2: Portfolio (`/portfolio`)

#### Hero strip
- Rose gradient bg
- H1 (white): "Our Portfolio"
- Subtext: "200+ events across Bangladesh. Each one unique."

#### Filter Tabs
- All | Weddings | Gaaye Holud | Reception | Corporate | Birthday

#### Event Cards Grid
- 3-column desktop, 2-column tablet, 1-column mobile
- 9 event cards total
- Each card:
  - Full-bleed image (aspect-[4/5])
  - Bottom: event name + type badge + location
  - Hover: overlay with "View Details →" in rose

#### Event Detail (`/portfolio/[slug]`)
- Full-width hero image (65vh) with event name overlaid bottom-left (white, DM Serif)
- Below: 2-column
  - Left (65%): 4-image masonry gallery from the event
  - Right (35%): Event info card:
    - Type, Date, Location, Guest Count, Venue
    - "What we handled" list (Decor, Catering Coord, Photography, etc.)
- Full-width: "About This Event" — 2 paragraphs
- Bottom: couple/client quote in a rose blockquote
- "Next Event →" navigation

---

### Events Data (`data/events.ts`)

```typescript
export const events = [
  {
    slug: "riya-and-rafid-wedding",
    title: "Riya & Rafid",
    type: "Wedding",
    location: "Radisson Blu, Dhaka",
    date: "February 2024",
    guests: 400,
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800",
    images: [
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=700",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=700",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=700",
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=700",
    ],
    description: "A fairy-tale wedding at the Radisson with 400 guests, a rose-gold theme, and a ceremony that left everyone in tears.",
    quote: "Bloom made our wedding feel like a dream we never wanted to wake up from.",
    quoteBy: "Riya & Rafid",
    scope: ["Full Decor", "Guest Management", "Catering Coordination", "Photography Brief", "Stage Design"],
  },
  {
    slug: "nadia-holud",
    title: "Nadia's Gaaye Holud",
    type: "Gaaye Holud",
    location: "Private Residence, Gulshan",
    date: "January 2024",
    guests: 150,
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800",
    images: [
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=700",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=700",
    ],
    description: "A vibrant yellow-themed Gaaye Holud in a garden setting — marigold canopies, dhol, and pure joy.",
    quote: "The marigold setup was beyond anything I imagined. Every detail was perfect.",
    quoteBy: "Nadia's Family",
    scope: ["Marigold Decor", "Stage Setup", "Entertainment Coordination", "Catering"],
  },
  {
    slug: "corporate-gala-finova",
    title: "Finova Annual Gala",
    type: "Corporate",
    location: "Pan Pacific Sonargaon, Dhaka",
    date: "December 2023",
    guests: 250,
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
    images: [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=700",
    ],
    description: "An elegant corporate gala with award ceremony, gourmet dining, and live entertainment for 250 guests.",
    quote: "Seamless from start to finish. Our leadership was thoroughly impressed.",
    quoteBy: "Finova Capital HR",
    scope: ["Venue Dressing", "Stage & AV", "Catering Coord", "Guest Registration"],
  },
  {
    slug: "sara-reception",
    title: "Sara & Imran Reception",
    type: "Reception",
    location: "Le Méridien, Dhaka",
    date: "November 2023",
    guests: 500,
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1470509037663-253d2d33b6be?w=800",
    images: [],
    description: "A grand 500-guest reception with white florals, chandelier draping, and an outdoor cake cutting under the stars.",
    quote: "Our guests still talk about this evening.",
    quoteBy: "Sara & Imran",
    scope: ["Full Decor", "Stage Design", "Guest List Management", "Photography Coord"],
  },
  {
    slug: "tasmia-birthday-bash",
    title: "Tasmia's 30th Birthday",
    type: "Birthday",
    location: "Private Villa, Baridhara",
    date: "October 2023",
    guests: 80,
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800",
    images: [],
    description: "An intimate 30th birthday soirée — midnight blue and gold theme, custom cake, and surprise moments.",
    quote: "I cried happy tears. It was everything I wanted.",
    quoteBy: "Tasmia",
    scope: ["Theme Design", "Decor", "Cake Coordination", "Entertainment"],
  },
  {
    slug: "mehjabin-wedding",
    title: "Mehjabin & Tanvir",
    type: "Wedding",
    location: "Hotel Intercontinental, Dhaka",
    date: "March 2024",
    guests: 350,
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800",
    images: [],
    description: "A blush and ivory wedding with over 5,000 roses, a custom mandap, and a floral tunnel entrance.",
    quote: "Bloom turned our vision into something even more beautiful than we imagined.",
    quoteBy: "Mehjabin & Tanvir",
    scope: ["Full Planning", "Floral Design", "Stage", "Lighting", "Photography Brief"],
  },
  {
    slug: "techrise-conference",
    title: "TechRise Summit 2023",
    type: "Corporate",
    location: "BSEC Auditorium, Dhaka",
    date: "September 2023",
    guests: 600,
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800",
    images: [],
    description: "A 600-person tech conference with keynote stage design, branding, and full venue coordination.",
    quote: "Professionally executed. Couldn't have asked for a better partner.",
    quoteBy: "TechRise BD Organizer",
    scope: ["Stage Design", "Branding Setup", "Venue Dressing", "AV Coordination"],
  },
  {
    slug: "rubaiya-holud",
    title: "Rubaiya's Holud Night",
    type: "Gaaye Holud",
    location: "Rooftop, Dhanmondi",
    date: "August 2023",
    guests: 120,
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800",
    images: [],
    description: "A rooftop Holud under fairy lights — turmeric yellow drapes, banana leaf décor, and a full live baul band.",
    quote: "The rooftop looked like paradise. Every photo came out magical.",
    quoteBy: "Rubaiya's Mother",
    scope: ["Full Decor", "Entertainment", "Lighting", "Catering Coordination"],
  },
  {
    slug: "diamond-anniversary",
    title: "Diamond Anniversary Gala",
    type: "Reception",
    location: "Six Seasons Hotel, Dhaka",
    date: "July 2023",
    guests: 180,
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800",
    images: [],
    description: "A 25th wedding anniversary celebration — silver and white, intimate but grand, emotional and elegant.",
    quote: "Our children gave us this gift and Bloom made it unforgettable.",
    quoteBy: "The Karim Family",
    scope: ["Venue Styling", "Floral", "Lighting", "Slideshow Production"],
  },
]
```

---

### PAGE 3: Packages (`/packages`)

#### Hero strip
- Blush bg
- H1 (DM Serif): "Our Packages"
- Subtext: "Flexible plans for every budget and dream."

#### Package Tiers

4 packages, each as a full-width alternating section (not just cards):

**01 — Blush Package** *(From ৳50,000)*
For intimate gatherings up to 100 guests.
- Event consultation (2 sessions)
- Basic stage & seating decor
- Floral arrangements
- Day-of coordination (1 coordinator)
- Vendor referrals

**02 — Petal Package** *(From ৳1,20,000)*
For weddings and receptions up to 250 guests.
- Full planning (unlimited consultations)
- Custom theme & mood board
- Stage, entrance & table decor
- Floral design
- 2 day-of coordinators
- Vendor management (catering, photography, cake)
- Lighting setup

**03 — Bloom Package** *(From ৳2,50,000)* ⭐ Most Popular
For grand weddings up to 500 guests.
- Everything in Petal +
- Full venue transformation
- Custom backdrop & draping
- Bridal suite setup
- Guest welcome experience
- Entertainment coordination
- 4 day-of coordinators
- Post-event cleanup management

**04 — Signature Package** *(Custom Quote)*
For multi-day events, luxury weddings, destination events.
- Everything in Bloom +
- Multi-day event management
- Destination coordination
- International vendor sourcing
- Personal bridal concierge
- 6+ coordinators
- Exclusive design elements

Each package section: image left/right alternating, package details right/left, rose CTA "Book This Package" → `/contact`

#### Add-Ons Section
- H2: "Customize Your Package"
- Grid of add-ons (small cards):
  - 📸 Photography Coordination — ৳15,000
  - 🎂 Custom Cake Arrangement — ৳8,000
  - 🎤 Entertainment Booking — ৳20,000
  - 🚗 Guest Transportation — ৳12,000
  - 💐 Extra Floral Arrangements — ৳10,000
  - 🎥 Videography Coordination — ৳18,000

#### FAQ (bottom)
- 6 questions, accordion:
  - How far in advance should we book?
  - Do you plan events outside Dhaka?
  - What's your payment structure?
  - Can we customize a package?
  - Do you work with our chosen vendors?
  - What happens if something goes wrong on event day?

---

### PAGE 4: Gallery (`/gallery`)

#### Hero strip
- Rose bg
- H1 (white): "Our Gallery"
- Subtext: "Every photo tells a story."

#### Filter Tabs
- All | Weddings | Gaaye Holud | Reception | Corporate | Decor Details

#### Masonry Gallery
- CSS columns (4 on desktop, 2 on tablet, 1 on mobile)
- 20+ images from Unsplash (weddings, flowers, decor, events)
- `break-inside: avoid` on each image
- Hover: soft rose overlay + slight zoom
- Click: Lightbox — full-screen image, prev/next arrows, close button (X)
  - Lightbox: black overlay (90% opacity), centered image, white arrows
  - Use React state for lightbox (selectedIndex, isOpen) — NO external library

**Gallery image URLs:**
```
https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600
https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600
https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600
https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600
https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600
https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600
https://images.unsplash.com/photo-1470509037663-253d2d33b6be?w=600
https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600
https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600
https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600
https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600
https://images.unsplash.com/photo-1511578314322-379afb476865?w=600
https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600
https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600
https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=600
https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=600
https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600
https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600
https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?w=600
https://images.unsplash.com/photo-1525328437458-0c4d4db7cab4?w=600
```

---

### PAGE 5: Testimonials (`/testimonials`)

#### Hero strip
- Blush bg
- H1 (Cormorant italic): *"Love Notes"*
- Subtext: "Words from couples and clients who trusted us with their most important days."
- ⭐⭐⭐⭐⭐ 4.9/5 · 200+ Reviews

#### Testimonials Grid
- 3-column masonry, 10 testimonials
- Card: white bg, thin blush border, rose quotation mark (large, decorative), quote text, name, event type + date, star rating

```typescript
export const testimonials = [
  { quote: "Bloom turned our wedding into a fairytale. Every flower, every light, every moment was perfect. We still can't believe it was real.", name: "Riya & Rafid", event: "Wedding · February 2024", stars: 5 },
  { quote: "The Holud setup was beyond my wildest dreams. The marigolds, the lighting — everyone kept asking who the planner was.", name: "Nadia & Family", event: "Gaaye Holud · January 2024", stars: 5 },
  { quote: "Our corporate gala ran flawlessly. The Bloom team handled everything professionally and our leadership was thoroughly impressed.", name: "Finova Capital", event: "Corporate Gala · December 2023", stars: 5 },
  { quote: "I cried happy tears at my own birthday party. I never thought a 30th birthday could feel this magical.", name: "Tasmia R.", event: "Birthday · October 2023", stars: 5 },
  { quote: "From the first consultation to the last dance, Bloom was there every step. We felt taken care of the entire time.", name: "Mehjabin & Tanvir", event: "Wedding · March 2024", stars: 5 },
  { quote: "500 guests and not a single hiccup. That's the Bloom guarantee. We couldn't be more grateful.", name: "Sara & Imran", event: "Reception · November 2023", stars: 5 },
  { quote: "The attention to detail is unmatched. They remembered every small thing we mentioned in our first call months later.", name: "Rubaiya's Family", event: "Holud Night · August 2023", stars: 5 },
  { quote: "Our 25th anniversary gala was more beautiful than our original wedding. Bloom made time feel irrelevant.", name: "Mr. & Mrs. Karim", event: "Anniversary · July 2023", stars: 5 },
  { quote: "Coordinating 600 people at TechRise Summit was no small task. Bloom handled it like clockwork.", name: "TechRise BD", event: "Conference · September 2023", stars: 5 },
  { quote: "The best investment we made for our wedding. Hiring Bloom meant we actually enjoyed our own day instead of stressing.", name: "Lamia & Arif", event: "Wedding · April 2024", stars: 5 },
]
```

---

### PAGE 6: Contact (`/contact`)

#### Two column layout

**Left — Inquiry Form:**
- H1 (Cormorant italic): *"Let's Plan\nYour Day"*
- Subtext: "Tell us about your event. We'll reach out within 24 hours."
- Fields (React state + onClick, NO `<form>` tag):
  - Full Name
  - Phone Number (required)
  - Email Address
  - Event Type (select): Wedding / Gaaye Holud / Reception / Corporate / Birthday / Other
  - Estimated Guest Count (select): Under 50 / 50–150 / 150–300 / 300–500 / 500+
  - Event Date (date input)
  - Venue (text — "Do you have a venue in mind?")
  - Package Interest (select): Blush / Petal / Bloom / Signature / Not Sure
  - Tell us your vision (textarea, 5 rows)
  - Submit: "Send Inquiry" — rose bg, white, full width, rounded-full, large
- Success: animated rose checkmark + "We received your inquiry! Expect a WhatsApp message within a few hours."

**Right — Info Card:**
- White card (rose border), rounded-2xl, p-8
- Studio name + address
- 📞 Phone (clickable)
- 💬 WhatsApp (green button, rounded-full)
- 📧 Email
- 🕐 Office hours: Sat–Thu 10am–7pm / Fri Closed
- Instagram link (rose icon)
- Divider
- Small note: "Walk-in visits by appointment only."

#### Map Placeholder
- Full-width blush box below the form, centered text: "📍 Gulshan-1, Dhaka 1212" with "Get Directions →" in rose

---

## Floating WhatsApp Button

All pages, bottom-right, fixed.

```tsx
// components/ui/WhatsAppButton.tsx
// Fixed bottom-6 right-6, z-50
// Round green button 56px, WhatsApp icon white
// Soft pulse ring animation (CSS keyframes)
// Tooltip on hover: "Chat with us"
// Link: https://wa.me/8801700000000
```

---

## Navbar

- Background: white, `border-b border-light`, fixed top, `backdrop-blur-sm`
- **Left:** "Bloom" in Cormorant italic, rose color + "Events" in DM Sans, deep color, font-weight 600
- **Center:** Home | Portfolio | Packages | Gallery | Testimonials | Contact
- **Right:** "Book Now" — rose bg, white, rounded-full, px-5 py-2
- Active: rose color + rose underline
- Mobile: hamburger (2 thin rose lines + 1 shorter) → slide-down blush overlay menu

---

## Footer

- Background: deep (`#2D1B1B`)
- 3 columns:
  - Col 1: Logo + tagline + "Est. 2017 · Dhaka" + social icons (rose)
  - Col 2: Quick Links (all pages)
  - Col 3: Contact info + "Plan your event with us →" rose button
- Bottom bar (darker):
  - "© 2025 Bloom Events · Gulshan, Dhaka"
  - "Crafted with love in Bangladesh 🌸"

---

## Animations (Framer Motion)

```
Hero H1:            Line-by-line fade up (line 1 first, line 2 after 0.2s)
Floating cards:     CSS keyframe — gentle float (translateY -6px ↔ 0, 4s infinite)
Petal divider:      SVG petals scale from 0.8 fade in on mount
Portfolio cards:    whileInView scale 0.96 → 1 + opacity, stagger 0.1s
Package sections:   whileInView fade-up alternating left/right
Gallery images:     whileInView scale 0.98 → 1, stagger 0.05s per image
Testimonial cards:  whileInView fade-up, stagger 0.08s
Timeline steps:     Each step fades in as user scrolls, dashed line draws progressively
Stats counters:     Count-up on viewport entry
Page transitions:   AnimatePresence — soft fade, 250ms
WhatsApp button:    Pulse ring CSS animation on load
```

Animations should feel slow and graceful — not snappy. Use `ease: [0.25, 0.1, 0.25, 1]` easing.
No motion on mobile — use `useReducedMotion()` or media query to disable.

---

## Mobile Responsiveness

```
Navbar:           h-16, logo left, "Book Now" right (small), hamburger at lg:hidden
Hero:             Center layout works on all sizes. H1 drops to 48px mobile.
                  Floating cards hide on mobile (too cluttered)
Intro strip:      2×2 grid on mobile
Portfolio cards:  1-col mobile, 2-col tablet, 3-col desktop
Packages:         Single column stack on mobile
Gallery:          2-col on mobile, 4-col on desktop
Testimonials:     1-col mobile, 3-col desktop
Contact:          Form on top, info card below on mobile
Footer:           Single column on mobile

Section padding:  py-20 mobile, py-32 desktop
Container:        px-6 mobile, px-12 desktop
All grids:        gap-4 mobile, gap-8 desktop
Touch targets:    All buttons min h-12
```

---

## PetalDivider Component

```tsx
// components/ui/PetalDivider.tsx
// Inline SVG: 5–7 soft petal/leaf shapes in a row, centered
// Colors: rose-light (#EAB5AF), blush (#F9EDE8) — alternating
// Width: full container width
// Height: ~40px
// No animation — purely decorative
// Use ONLY once — between Hero and Intro Strip on home page
```

---

## Setup

```bash
npx create-next-app@latest bloom-events --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"
cd bloom-events
npm install framer-motion
```

`tailwind.config.ts`:
```ts
extend: {
  colors: {
    cream: '#FDF8F5',
    blush: '#F9EDE8',
    rose: '#D4847A',
    'rose-dark': '#B5635A',
    'rose-light': '#EAB5AF',
    mauve: '#C4A0A0',
    deep: '#2D1B1B',
    grey: '#7A6E6E',
    light: '#EDE5E5',
  },
  fontFamily: {
    cormorant: ['Cormorant Garamond', 'serif'],
    dm: ['DM Sans', 'sans-serif'],
    'dm-serif': ['DM Serif Display', 'serif'],
  }
}
```

`app/layout.tsx`:
```ts
import { Cormorant_Garamond, DM_Sans, DM_Serif_Display } from 'next/font/google'
```

---

## Build Order

1. `tailwind.config.ts`
2. `app/globals.css` — CSS vars, float keyframes, pulse keyframe for WhatsApp
3. `data/events.ts` + `data/testimonials.ts`
4. `components/ui/PetalDivider.tsx`
5. `components/ui/WhatsAppButton.tsx`
6. `components/layout/Navbar.tsx`
7. `components/layout/Footer.tsx`
8. `app/layout.tsx`
9. All home components → `app/page.tsx`
10. `app/portfolio/page.tsx`
11. `app/portfolio/[slug]/page.tsx`
12. `app/packages/page.tsx`
13. `app/gallery/page.tsx` (with lightbox)
14. `app/testimonials/page.tsx`
15. `app/contact/page.tsx`

---

## Notes for Claude Code

- NO `<form>` tags. React state + onClick only.
- Gallery lightbox: `useState({ open: false, index: 0 })` — show selected image full-screen with prev/next using arrow keys + click. No library.
- Masonry gallery: CSS `columns-4 md:columns-2` with `break-inside-avoid` on each `<img>` wrapper. No JS library.
- Script + serif heading pairing: wrap first line in `<span className="font-cormorant italic">` and second in `<span className="font-dm-serif">`. Both inside same H1 or H2 with `block` display spans.
- PetalDivider: simple inline SVG with ellipse or path shapes — 5–6 petals, use `fill` of rose-light and blush colors alternating.
- Floating hero cards: `position: absolute`, `bottom-8 left-8` and `bottom-8 right-8` inside a `relative` hero right column. CSS `@keyframes float` with `translateY`.
- WhatsApp number format for wa.me: `https://wa.me/8801700000000` (no +, no spaces).
- Animations: use `transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}` for slow graceful feel.
- Timeline: dashed rose line is `border-l-2 border-dashed border-rose` on a vertical div (mobile) or `border-t-2` on a horizontal div connecting step numbers (desktop).
- The overall feel should be ROMANTIC and WARM — like looking through a beautifully curated Instagram account. Every section should feel intentional and soft.
- Never use pure black (#000) anywhere. Use `deep` (#2D1B1B) for all dark text/backgrounds.