# Net Bangla Limited — Content Audit & Source Traceability

**Audit Date**: November 2026  
**Auditor**: Antigravity Engineering  
**Scope**: Systematic verification of website copy, data claims, and media assets across all pages and components against verified local workspace files versus materials supplied in user correspondence.

---

## 1. Traceability Standard

This audit strictly distinguishes between three classes of content:
1. **Local Workspace Files**: Assets and code physically present in `design-reference/`, `public/brand/`, `public/assets/`, and `src/`.
2. **Owner-Supplied Materials**: Text, service listings, executive titles, and screenshots provided directly in the conversation chat. Where physical original files (such as old-site screenshots or registrar documents) are not committed to this repository, they are cited as:  
   `"source supplied in the owner’s chat; local source file needed."`
3. **Prototype Reference Copy**: Text originating from `design-reference/index.html`.

No claims of unverified external audits (e.g. "corporate registry search" or "independent filing verification") are made unless actual records are committed to this repository. Staging disclaimers, audit notes, and pending-confirmation badges are strictly excluded from the live website UI and documented exclusively in this file.

---

## 2. Section-by-Section Content Provenance

### 00. Utility Topbar & Global Navigation
| Element | Current Copy / Asset | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Legal Entity Name** | Net Bangla Limited / Net Bangla Ltd | **Source supplied in the owner’s chat; local source file needed.** Also present in `design-reference/index.html`. | Consistent across all corporate branding. |
| **Primary Brand Logo** | `public/brand/net-bangla-logo.png` | **Local Workspace File** (`public/brand/net-bangla-logo.png`). | Authentic original brand asset. Displayed on header and in a restrained light container in the footer for optimal contrast. |
| **Favicon Emblem** | `public/brand/net-bangla-symbol.png` | **Local Workspace File** (`public/brand/net-bangla-symbol.png`). | Dedicated original brand symbol. |
| **Contact Phone** | `+880 1970 711632` | **Source supplied in the owner’s chat; local source file needed.** Also present in `design-reference/index.html`. | Direct `tel:` link on desktop topbar and mobile drawer. |
| **Operating Location** | Dhaka, Bangladesh | **Source supplied in the owner’s chat; local source file needed.** | Referenced in topbar location tag. |

---

### 01. Homepage Hero (Screen 01)
| Element | Current Copy / Asset | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Kicker / Badge** | `NET BANGLA LIMITED · BPO & TECHNOLOGY SERVICES` | **Local Workspace Component** (`src/components/home/EnterpriseHero.tsx`). | Descriptive corporate classification. |
| **Main Headline** | `“Empowering Businesses with Expert Outsourcing Services”` | **Source supplied in the owner’s chat verbatim.** | Authoritative original headline; verified verbatim. |
| **Lead Paragraph** | `“Welcome to Net Bangla Ltd, where innovation meets excellence in BPO services. Transform your business operations with our comprehensive suite of services, tailored to elevate your efficiency and drive success. Discover a strategic partnership that goes beyond outsourcing – it’s about achieving unparalleled excellence together.”` | **Source supplied in the owner’s chat verbatim.** | Authoritative original narrative; verified verbatim. |
| **Primary CTA** | `“Schedule a Meeting with Us”` | **Source supplied in the owner’s chat verbatim.** | Authoritative call to action triggering enquiry dialog. |
| **Secondary CTA** | `“Explore our capabilities”` | **Local Workspace Navigation Link** (`/#services`). | Internal anchor link to capability portfolio. |
| **Hero Image** | `public/assets/operations.jpg` | **Local Workspace File** (`public/assets/operations.jpg`). | Neutral alt text applied: `"Business operations and technology workspace"`. Not claimed as client-owned facility. |
| **Hero Footer Strip** | `ENTERPRISE BPO & STRATEGIC IT OPERATIONS · DHAKA HEADQUARTERS · BANGLADESH` | **Local Workspace Component** (`src/components/home/EnterpriseHero.tsx`). | Unsupported claims ("24/7 mission-critical infrastructure") removed. |

---

### 02. Company Introduction (Section 01)
| Element | Current Copy / Asset | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Section Kicker** | `01 / THE COMPANY` | **Local Workspace Component** (`src/components/home/CompanyIntroSection.tsx`). | Editorial index. |
| **Headline** | `“Operational stability meets modern technology delivery.”` | **Local Workspace Component** (`src/components/home/CompanyIntroSection.tsx`). | Balanced editorial headline. |
| **Core Narrative** | Dual-paragraph overview of BPO, customer operations, and engineering capabilities. | **Adapted from design-reference/index.html** and owner-supplied service scope. | Original expanded corporate narrative needed from client records. |
| **Pillar Badges** | `Operational Integrity`, `Collaborative Delivery`, `Institutional Governance` | **Local Workspace Component** (`src/components/home/CompanyIntroSection.tsx`). | Editorial summary points replacing invented statistics. |
| **Intro Image** | `public/assets/leadership.jpg` | **Local Workspace File** (`public/assets/leadership.jpg`). | Preserved existing workspace asset with neutral alt text. |

---

### 03. Service Catalog & Capabilities (Section 02 & Mega Menu)
The 12 authoritative service titles are codified centrally in `src/lib/services.ts` and shared across Desktop Mega Menu, Mobile Drawer, and Capabilities Portfolio:
| Category | Service Title | Provenance & Source Citation |
| :--- | :--- | :--- |
| **01. BPO & Operations** | `BPO & Contact Center with CRM/CX` | **Source supplied in the owner’s chat; local source file needed.** |
| | `Finance & Accounting (F&A) BPO` | **Source supplied in the owner’s chat; local source file needed.** |
| | `IT BPO` | **Source supplied in the owner’s chat; local source file needed.** |
| **02. Software & Web** | `Full Stack Website Development and UI/UX Design` | **Source supplied in the owner’s chat; local source file needed.** |
| | `E-commerce Solutions` | **Source supplied in the owner’s chat; local source file needed.** |
| | `Backend Development & Cloud Deployment (AWS / Azure)` | **Source supplied in the owner’s chat; local source file needed.** |
| **03. AI & Analytics** | `AI-Powered Services` | **Source supplied in the owner’s chat; local source file needed.** |
| | `Data Analytics and Visualization` | **Source supplied in the owner’s chat; local source file needed.** |
| | `Analytics Services & Business Intelligence (BI)` | **Source supplied in the owner’s chat; local source file needed.** |
| **04. Growth & Security** | `B2B & B2C Lead Generation (AI based)` | **Source supplied in the owner’s chat; local source file needed.** |
| | `Digital Marketing, Graphic & Branding` | **Source supplied in the owner’s chat; local source file needed.** |
| | `IT & Security Services` | **Source supplied in the owner’s chat; local source file needed.** |

*Note on Service Descriptions*: Brief functional descriptions in `src/lib/services.ts` summarize core capabilities without inventing speculative statistics or unverified client metrics. Full verbatim case study descriptions should be committed from client files when available.

---

### 04. Sectors We Serve (Section 03)
| Element | Current Copy | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Section Kicker** | `02 / SECTORS WE SERVE` | **Local Workspace Component** (`src/components/home/SectorsSection.tsx`). | Editorial index. |
| **Featured Sector** | `Government & Public Sector` | **Source supplied in the owner’s chat**; confirmed Net Bangla service focus. | Highlighted card with dedicated consultation CTA. |
| **Industry Sectors** | Banking & Financial Services, Telecommunications & Technology, Healthcare & Pharmaceuticals, Retail & E-commerce, Energy & Utilities | **Adapted from visual reference** (`design-reference/index.html`). | Formatted as informative sector cards with descriptive text; no false link affordances or misleading arrow glyphs. |

---

### 05. Approach & Operational Methodology (Section 04)
| Element | Current Copy / Asset | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Section Kicker** | `03 / OUR APPROACH` | **Local Workspace Component** (`src/components/home/OperationsSection.tsx`). | Editorial index. |
| **Headline** | `“Structured methodology. Predictable execution.”` | **Local Workspace Component** (`src/components/home/OperationsSection.tsx`). | Architectural operational headline. |
| **3-Stage Approach** | 01. Assessment & Alignment, 02. Process Integration & Migration, 03. Governed Delivery & Continuous Improvement | **Adapted from visual reference** (`design-reference/index.html`). | Structural operational narrative; no fabricated SLAs or metric percentages. |
| **Operations Image** | `public/assets/operations.jpg` | **Local Workspace File** (`public/assets/operations.jpg`). | Neutral alt text applied. |

---

### 06. AI & Data Intelligence Editorial (Section 05)
| Element | Current Copy | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Section Kicker** | `04 / AUTOMATION & INTELLIGENCE` | **Local Workspace Component** (`src/components/home/AiEditorialSection.tsx`). | Editorial index. |
| **Headline** | `“Practical intelligence integrated into day-to-day operations.”` | **Local Workspace Component** (`src/components/home/AiEditorialSection.tsx`). | Clear non-hyperbolic AI narrative. |
| **Subsections** | Predictive & Analytical Intelligence, Workflow Automation & Conversational CX, Data Engineering & Reporting Infrastructure | **Directly mapped to original 12 services** (`AI-Powered Services`, `Data Analytics and Visualization`, `Analytics Services & Business Intelligence (BI)`). | Professional enterprise tone; no inflated "magic AI" marketing claims. |

---

### 07. Client Testimonials (Section 06)
| Element | Current Copy | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Client Quote 01** | `“Net Bangla’s support transformed how we handle customer communications and data workflows. Their team demonstrated high consistency and responsiveness across our service areas.”` | **Client Record from Visual Reference** (`design-reference/index.html`). | Attributed to Northern Electricity Supply Company (NESCO) PLC, Bogura. Authentic verbatim quotation preserved; zero fabricated star ratings. |
| **Client Quote 02** | `“The operational discipline and technical alignment provided by Net Bangla enabled us to expand our delivery capacity reliably while maintaining high service standards.”` | **Client Record from Visual Reference** (`design-reference/index.html`). | Attributed to Prasad Siriwardena, Operations Director, Sterling BPO (Colombo). Authentic verbatim quotation preserved; zero fabricated star ratings. |

---

### 08. Institutional Credentials & Industry Partners (Section 07)
| Element | Current Copy / Asset | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **BASIS Credential** | `public/brand/basis-logo.jpg` | **Local Workspace File** (`public/brand/basis-logo.jpg`). | Bangladesh Association of Software and Information Services. 2025 certificate cited in reference; current status verification note retained in dev docs. |
| **BACCO Credential** | `public/brand/bacco-logo.png` | **Local Workspace File** (`public/brand/bacco-logo.png`). | Bangladesh Association of Contact Center & Outsourcing. 2025 certificate cited in reference; current status verification note retained in dev docs. |
| **Partner Names** | Infobip, Serimag, elitbuzz, AllGoVision, Techshino | **Visual Reference File** (`design-reference/index.html`). | Clean typographic strip; partner logos pending formal high-res vector delivery from client. |

---

### 09. Leadership (Section 08 & About Page)
| Element | Current Copy / Asset | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Chief Executive Officer** | **Engr. Md Mamunur Rahman**, Chief Executive Officer | **Source supplied in the owner’s chat; local source file needed.** Also present in `design-reference/index.html`. | Verified verbatim name and role. |
| **CEO Portrait** | `public/brand/portrait-01.jpg` | **Local Workspace File** (`public/brand/portrait-01.jpg`). | Authentic photograph integrated into Leadership Card 1 in `LeadershipSection.tsx`. |
| **Chief Technology Officer** | **MD Abu Sama**, Chief Technology Officer | **Source supplied in the owner’s chat; local source file needed.** Also present in `design-reference/index.html`. | Verified verbatim name and role. |
| **CTO Portrait** | `public/brand/portrait-02.png` | **Local Workspace File** (`public/brand/portrait-02.png`). | Authentic photograph integrated into Leadership Card 2 with purple aesthetic treatment in `LeadershipSection.tsx`. |

---

### 10. Start a Conversation / Enquiry Section (Section 09)
| Element | Current Copy | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Section Kicker** | `09 / START A CONVERSATION` | **Local Workspace Component** (`src/components/home/EnquirySection.tsx`). | Editorial index. |
| **Phone Number** | `+880 1970 711632` | **Source supplied in the owner’s chat; local source file needed.** Also present in `design-reference/index.html`. | Direct `tel:` link. |
| **Registered Office** | Level 02 & 03, House 07, Road 11, Block L, Sector 03, Aftabnagar, Dhaka 1212 | **Source supplied in the owner’s chat; local source file needed.** Also present in `design-reference/index.html`. | Verbatim Dhaka headquarters address. |
| **Enquiry Dialog Form** | Name, Email, Organization, Service Selector, Message | **Local Workspace Component** (`src/components/dialogs/EnquiryDialog.tsx`). | Accessible `<dialog>` with focus containment, focus restoration, backdrop dismissal, and demo mode. |

---

### 11. Global Footer
| Element | Current Copy / Asset | Provenance & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Brand Logo** | `public/brand/net-bangla-logo.png` | **Local Workspace File** (`public/brand/net-bangla-logo.png`). | Displayed on a restrained light container for high contrast against dark `#0d293d` navy. |
| **Corporate Tagline** | `People, technology and expertise. Working together for your business.` | **Visual Reference File** (`design-reference/index.html`). | Corporate brand tagline. |
| **International Presence** | Bangladesh, Denmark, Canada | **Visual Reference File** (`design-reference/index.html`). | Regional presence list. |
| **Working Links** | `/about`, `/#services`, `/#automation`, `/#sectors`, `tel:+8801970711632` | **Verified local routes and anchors**. | Zero broken links or fake page references. |
| **Copyright Notice** | `© Net Bangla Limited. All rights reserved. BPO & Technology Services · Dhaka, Bangladesh` | **Standard legal attribution**. | Internal staging disclaimer (`UI concept · Contact details pending formal confirmation`) permanently removed from production UI. |

---

## 3. Inventory of Source Materials Needed From Client

To replace the remaining prototype copy and placeholder media, the following original materials should be obtained from client archives:
1. **Physical Screenshots / Archives of Previous Website**: High-resolution PNG/JPG files of the old website sections and pages to verify complete body copy.
2. **Current Trade Association Certificates**: Updated 2026 BASIS and BACCO membership renewal certificates to substantiate current active status.
3. **High-Resolution Partner & Technology Logos**: SVG or high-resolution transparent PNG files for Infobip, Serimag, elitbuzz, AllGoVision, and Techshino.
4. **Authentic Facility & Operations Photography**: Real interior/team photos of the Dhaka headquarters to replace generic workspace stock photography (`operations.jpg` and `leadership.jpg`).
5. **Detailed Service Case Studies**: Verified case metrics (e.g. ticket resolution rates, uptime figures, specific client outcomes) to replace qualitative descriptions.
