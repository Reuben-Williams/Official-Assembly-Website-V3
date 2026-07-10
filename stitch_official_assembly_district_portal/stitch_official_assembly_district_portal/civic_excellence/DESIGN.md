---
name: Civic Excellence
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#43474f'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#747780'
  outline-variant: '#c4c6d0'
  surface-tint: '#415f8f'
  primary: '#001430'
  on-primary: '#ffffff'
  primary-container: '#002855'
  on-primary-container: '#7490c3'
  inverse-primary: '#aac7fd'
  secondary: '#765a00'
  on-secondary: '#ffffff'
  secondary-container: '#fecf51'
  on-secondary-container: '#735800'
  tertiary: '#320004'
  on-tertiary: '#ffffff'
  tertiary-container: '#59000d'
  on-tertiary-container: '#ff4f59'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#aac7fd'
  on-primary-fixed: '#001b3d'
  on-primary-fixed-variant: '#284775'
  secondary-fixed: '#ffdf95'
  secondary-fixed-dim: '#eec145'
  on-secondary-fixed: '#251a00'
  on-secondary-fixed-variant: '#594400'
  tertiary-fixed: '#ffdad8'
  tertiary-fixed-dim: '#ffb3b1'
  on-tertiary-fixed: '#410007'
  on-tertiary-fixed-variant: '#92001c'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Public Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-bold:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  button:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

The design system is engineered to project a balance of institutional authority and grassroots accessibility. The brand personality is rooted in public service—reliable, transparent, and dignified. It avoids the visual clutter of traditional political campaigning in favor of a clean, service-oriented aesthetic that prioritizes the constituent's needs.

The style is **Modern Corporate with a Humanist touch**. It utilizes a structured grid and generous whitespace to ensure clarity of information. The emotional response should be one of "approachable leadership"—the sense that the Assemblywoman is both a high-level official and a neighbor. High contrast and clean lines ensure the interface feels professional, while the choice of warm serif accents prevents it from feeling cold or bureaucratic.

## Colors

The palette is a sophisticated evolution of patriotic tones, optimized for WCAG AA/AAA compliance.

*   **Primary (Navy Blue):** Used for global navigation, headers, and primary text to establish authority and trust.
*   **Secondary (Gold):** Reserved for high-value Call-to-Actions (CTAs) and interactive highlights. This gold is chosen for its warmth and distinction from the primary blue.
*   **Tertiary (Deep Red):** Used sparingly for urgent notifications or specific status indicators to maintain its impact without overwhelming the user.
*   **Backgrounds:** A base of pure white (#FFFFFF) is used for main content areas to maximize legibility, with a soft neutral gray (#F8F9FA) used for section alternating and container backgrounds.

## Typography

The typography strategy leverages a "Traditional-meets-Functional" pairing. 

**Playfair Display** provides the editorial authority expected of a government office. It should be used for page titles and section headings to create a sense of occasion and history.

**Public Sans** is used for all functional text. Designed for the US government, it is exceptionally readable at all sizes and provides a neutral, institutional weight that balances the decorative nature of the serif headings. 

**Application Rules:**
- Use `display-lg` for the hero section message.
- Use `label-bold` for category tags and small eyebrows above headlines.
- Maintain a line height of at least 1.5x for body text to ensure maximum accessibility for users with visual impairments.

## Layout & Spacing

The layout utilizes a **Fixed Grid** system for desktop to maintain a professional, structured appearance. 

*   **Desktop (1200px+):** 12-column grid with 24px gutters. Main content should be centered with wide external margins to reduce eye strain.
*   **Tablet (768px - 1199px):** 8-column grid with 24px gutters and 32px side margins.
*   **Mobile (Below 768px):** 4-column grid with 16px gutters and 16px side margins. 

The vertical rhythm is strictly 8px-based. Use `lg` (48px) spacing between major sections and `md` (24px) for padding within cards and containers.

## Elevation & Depth

To maintain a clean and authoritative look, depth is used sparingly. This design system avoids heavy shadows in favor of **Tonal Layers** and **Soft Ambient Shadows**.

*   **Level 0 (Base):** White (#FFFFFF) or light neutral (#F8F9FA).
*   **Level 1 (Cards/Surface):** White background with a very subtle, diffused shadow: `0px 4px 12px rgba(0, 40, 85, 0.05)`.
*   **Level 2 (Interactive):** When a user hovers over a card or button, the shadow deepens slightly and the element lifts by 2px to provide tactile feedback.
*   **Outlines:** Use a 1px border in a light neutral (#DEE2E6) for form fields and secondary buttons to define boundaries without adding visual weight.

## Shapes

The shape language is **Rounded**, utilizing a 0.5rem (8px) base radius. This softens the formal nature of the color palette, making the interface feel more "community-focused" and modern. 

- **Standard Buttons & Inputs:** 8px (rounded)
- **Content Cards:** 16px (rounded-lg)
- **Badges/Chips:** Full pill-shape for distinct visual separation from buttons.

## Components

### Buttons
- **Primary:** Navy background with white text. High contrast, used for the main action (e.g., "Sign Up for Updates").
- **Secondary:** Gold background with dark navy text. Used for critical "Get Involved" or "Donate" actions.
- **Outline:** Transparent background with 2px navy border. Used for secondary navigation or less critical actions.

### Cards
Cards are the primary way to organize news, events, and legislative updates. They should feature:
- 16px corner radius.
- Level 1 elevation (soft shadow).
- 24px internal padding.
- Clear separation between the image and content.

### Input Fields
- Clear, 1px neutral borders.
- Labels must always be visible (no placeholder-only labels) for accessibility.
- Focus states must use a 2px Gold (#B38B06) ring to ensure high visibility.

### Lists
- Use for legislative agendas or resource links.
- Each item should be separated by a subtle 1px divider.
- Large tap targets (minimum 44px height) for mobile accessibility.

### Government-Specific Components
- **Bill Tracker:** A progress-bar styled component showing the status of a bill (e.g., Introduced, Committee, Passed).
- **Constituent Badge:** Small pill-shaped tags used to categorize news by district or topic (e.g., "Education," "Housing").