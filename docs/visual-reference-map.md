# Visual Reference Map: Clinia Layout Language & Net Bangla Implementation

**Reference Subject**: [Clinia](https://clinia.com/) (Inspected via Headless Browser at 1440px desktop and 390px mobile)  
**Target Application**: Net Bangla Limited Official Platform  
**Purpose**: Document the composition, visual hierarchy, typography, button architecture, and section flow of the reference design, establishing the exact mapping to Net Bangla's identity and original content.

---

## 1. Technical Inspection Findings & Visual Access Note

- **Browser Access**: Chrome DevTools Protocol direct attachment to the user's interactive Chrome instance failed because the local browser was not running with `--remote-debugging-port=9222`.
- **Automated Puppeteer Inspection**: High-fidelity headless Chromium was executed directly, successfully navigating to `https://clinia.com/` and capturing complete screenshots, computed design tokens, DOM hierarchies, and component structures:
  - `artifacts/clinia-inspection/clinia-homepage-1440px-full.png` (Desktop Full Page)
  - `artifacts/clinia-inspection/clinia-homepage-390px-full.png` (Mobile Full Page)
  - `artifacts/clinia-inspection/clinia-desktop-hero.png`
  - `artifacts/clinia-inspection/clinia-nav-dropdown-hover.png`
  - `artifacts/clinia-inspection/clinia-design-tokens.json`
- **Reference Theme Observation**: Clinia's live website implements a dark aesthetic (`#1a1a1e` charcoal canvas) with large editorial serif typography, monospace utility labels, and an open, unbordered graph visualization.
- **Translation Directive**: Per project requirements, Clinia's compositional language, typographic proportion, interaction pacing, and button system are translated into an **enterprise light mode** for Net Bangla:
  - Warm off-white canvas (`#faf9f5`)
  - Deep charcoal text (`#18181b`)
  - Restrained violet (`#5c4eb4`) and cyan (`#0ea5e9`) accents from Net Bangla's authentic logo
  - Crisp fine borders (`#e8e7e1`)
  - Zero generic SaaS dashboard mockups, zero full-width dark stock-photo hero, zero fake metrics.

---

## 2. Section-by-Section Visual Mapping

| Progression | Clinia Reference Section | Observed Composition & Style | Net Bangla Corresponding Content | Intended Implementation |
| :--- | :--- | :--- | :--- | :--- |
| **00. Header & Nav** | Floating/sticky header with logo, monospace nav links (`PRODUCT`, `RESOURCES`, `COMPANY`), right CTA with arrow tile, and dropdown card menu. | Single clean bar (`h-[76px]`), uppercase monospace links (`12px`, letter-spacing `0.08em`), opaque dropdown with grouped sub-links, and distinct CTA button with arrow tile. | Net Bangla logo (`public/brand/net-bangla-logo.png`), navigation links (`Services`, `About Us`, `Sectors`, `Experience`), phone (`+880 1970 711632`), and primary CTA `Let’s talk`. | Single sticky bar (`#faf9f5`/95 backdrop blur, border-b `#e8e7e1`), clean logo, monospace nav links, opaque 4-pillar Mega Menu with 12 services, and `Button` variant with arrow tile. |
| **01. Hero** | Centered editorial display heading in serif (`56px`, -1.12px tracking), monospace kicker, constrained paragraph, two balanced buttons (`BOOK A DEMO`, `EXPLORE SOLUTIONS`), and large open network visualization directly on canvas. | High-contrast editorial typography, generous vertical whitespace, no boxed border around the network visual, fine connection curves, and subtle moving signal particles. | Verbatim original headline: *"Empowering Businesses with Expert Outsourcing Services"*, verbatim original paragraph, Primary CTA *"Schedule a Meeting with Us"*, Secondary CTA *"Our Services"*. | Large editorial serif (`Newsreader`, 52px–72px), comfortable sans-serif paragraph (17px, line-height 1.75), balanced CTA pair, and **open animated service-network illustration directly on the warm canvas** without widget borders. |
| **02. Partner Strip** | Minimalist typographic / monochrome logo strip across full width. | Restrained, non-distracting partner logo row with fine top and bottom dividing lines. | Infobip, Serimag, elitbuzz, AllGoVision, Techshino (clean typographic badges). | Clean horizontal strip with fine borders (`border-y border-[#e8e7e1]`), monospace kicker, and clean typographic partner marks. |
| **03. Company Intro** | Split column section: large editorial heading on left, structured principle blocks on right. | Asymmetric editorial grid, generous padding, fine borders, and clean typography. | Rewritten prototype narrative (*“A capable partner. A shared commitment to progress.”*, adapted from `design-reference/index.html`) and 3 principles (*Business understanding*, *Integrated expertise*, *Long-term relationships*). Original company intro copy still needed. | Split grid layout on `#faf9f5`: left column with large serif headline and narrative; right column with placeholder workspace photo (`alt="Office workspace"`, unverified caption removed); below, 3 structured principle cards with Lucide icons. |
| **04. Sectors Showcase** | Image-led featured sector card paired with structured category cards. | High-contrast visual focus, deep accent card for core sector, and clean informational list. | **Government & Public Sector** focus plus 5 commercial sectors (`Finance & banking`, `Telecommunications`, `Healthcare & pharmaceuticals`, `Education & NGOs`, `Commerce & industry`) with copy adapted from `design-reference/index.html`. | Featured institutional card with `Landmark` icon and consultation CTA, paired with 5 clean sector cards without false link affordances. |
| **05. Services Showcase** | Interactive category tablist with substantial split-layout content panel. | Horizontal tab buttons with active contrast state, large content area with visual overview on one side and structured capabilities on the other. | Verbatim original heading *"Our Services"*, introductory text *"Your strategic partner for outsourcing and digital transformation."*, and 4 category tabs displaying the **12 original service titles** (individual service descriptions omitted until client source text is supplied). | Accessible tablist (`tablist`/`tab`/`tabpanel` with keyboard arrow support). Active panel **visible on initial load** with content-hugging pillar overview card on left and 3 compact capability cards on right with direct enquiry triggers. |
| **06. Operations / Approach** | Architecture & process explanation featuring large visual area and sequential steps. | Large image container paired with sequential numbered methodology stages. | Rewritten prototype 3-step approach (*Understand the requirement*, *Shape the solution*, *Deliver with accountability*, adapted from `design-reference/index.html`) and placeholder workspace photo. | Split layout: workspace photo (`alt="Office workspace"`, unverified badge/caption removed) on left; 3-step structured engagement approach with clear typographic hierarchy on right. |
| **07. Client Testimonials** | Large editorial serif pull-quotes with authentic attribution. | Editorial quotation layout, large serif typography, generous whitespace, zero star ratings. | Verbatim client quote excerpts from **NESCO, Bogura** and **Sterling BPO (Prasad Siriwardena)** preserved from supplied materials/`design-reference/index.html`. | Editorial quote cards in `#faf9f5` with quotation marks, authentic client details, and clean borders. |
| **08. Memberships** | High-contrast compliance / credential badges. | Clean framed logos with accurate descriptive status. | Official BASIS (`basis-logo.jpg`) and BACCO (`bacco-logo.png`) marks. | Accurate membership title (*"Industry Association Memberships"*), high-resolution logos, and factual association category labels (`Software & Information Services`, `Contact Center & Outsourcing`). |
| **09. Leadership** | Executive profile cards with authentic photography and role titles. | Consistent portrait proportions, refined card surfaces, and clear typography. | Original executive names/roles/portraits: **Engr. Md Mamunur Rahman** (CEO, `portrait-01.jpg`), **MD Abu Sama** (CTO, `portrait-02.png`). Card bios & section heading adapted from `design-reference/index.html`. | Two balanced executive cards with authentic portraits, biographies, and link to `/about#leadership`. |
| **10. Contact & Footer** | Large closing headline with direct contact action, followed by clean multi-column footer. | Prominent closing CTA block, telephone number with direct link, and structured footer links. | Original client phone `+880 1970 711632` and Dhaka headquarters address; closing headline *"Let’s discuss your next requirement."* and footer tagline adapted from `design-reference/index.html`. | Large editorial closing section with native enquiry dialog button, followed by redesigned cohesive footer with verified routes and logo contrast. |

---

## 3. Typographic System

| Token | Family | Fallback | Style & Usage |
| :--- | :--- | :--- | :--- |
| `--font-serif` | `Newsreader` (`next/font/google`) | `"Georgia", serif` | Large editorial display headings (`H1`, `H2`, `H3`), weights 400 & 500, tight tracking (`-0.03em`), line-height `1.08` to `1.15`. |
| `--font-sans` | `Plus Jakarta Sans` (`next/font/google`) | `-apple-system, sans-serif` | Body text, service titles, descriptions, button labels, weights 400, 500, 600, line-height `1.7` to `1.75`. |
| `--font-mono` | `JetBrains Mono` (`next/font/google`) | `monospace` | Eyebrow badges, pillar numbers (`01 / BPO`), section tags, telephone numbers, weights 500, uppercase, tracking `0.12em` to `0.16em`. |

---

## 4. Button System Architecture

Inspired by Clinia's `--cta` button construction:
```
+-------------------------------------------------------+
|  Label: "Schedule a Meeting with Us"      +---------+ |
|                                           |  ↗      | |  <- Separate Arrow Tile
+-------------------------------------------------------+
```
- **Primary**: `#18181b` charcoal background, white text, separate tile with translucent white border.
- **Secondary**: `#ffffff` background, `#18181b` text, fine `#e4e3dd` border, separate tile with `#faf9f5` background inverting on hover.
- **Fixed Hit-Area**: Clickable container remains fixed; arrow tile translates subtly (`translate-x-0.5 -translate-y-0.5`) on hover.
- **Accessibility**: 44px minimum touch target, high-contrast `:focus-visible` ring.

