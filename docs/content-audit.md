# Net Bangla Limited — Content Audit & Source Traceability

**Audit Date**: November 2026  
**Scope**: Verification of website copy, labels, and media assets across `/` and `/about` against actual files in this workspace (`public/brand/`, `public/assets/`, `design-reference/index.html`, `src/`) and materials supplied in the owner's chat.

---

## 1. Traceability Standard

Every element on the live site is classified into one of three categories:
1. **Original Client Content (Supplied in owner's chat or local brand assets)**: Verbatim client copy, service titles, executive details, client quotes, contact details, and official brand files supplied by the client. Where screenshots or certificates were referenced in chat rather than committed to this repository, they are cited as `"source supplied in the owner’s chat; local source file needed."`
2. **Rewritten Prototype Copy / UI Framing**: Headlines, editorial section introductions, descriptive summaries, principle cards, and structural labels adapted from `design-reference/index.html` or written as layout scaffolding during the UI redesign. **These lines are NOT original client website copy** and remain subject to client replacement.
3. **Source Needed**: Original materials not yet committed to the repository.

Staging disclaimers, audit notes, and pending-confirmation badges are excluded from the public UI and documented exclusively in this file.

---

## 2. Classification Matrix: Original Client Content vs. Rewritten Prototype Copy

### A. Global Header, Footer & Contact Details
| Element | Current Copy / Asset | Classification & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Legal Entity Name** | `Net Bangla Limited` / `Net Bangla Ltd` | **Original Client Content** — source supplied in the owner’s chat; also present in `design-reference/index.html`. | Consistent across UI. |
| **Primary Brand Logo** | `public/brand/net-bangla-logo.png` | **Original Client Brand Asset** — local workspace file (`public/brand/net-bangla-logo.png`). | Displayed in header and on light surface in footer. |
| **Favicon Emblem** | `public/brand/net-bangla-symbol.png` | **Original Client Brand Asset** — local workspace file (`public/brand/net-bangla-symbol.png`). | Site icon and hero network center emblem. |
| **Contact Phone** | `+880 1970 711632` | **Original Client Content** — source supplied in the owner’s chat; local source file needed. Also in `design-reference/index.html`. | Direct `tel:` link across header, services advisory, contact section, and footer. |
| **Dhaka Office Address** | `Level 02 & 03, House 07, Road 11, Block L, Sector 03, Aftabnagar, Dhaka 1212, Bangladesh` | **Original Client Content** — source supplied in the owner’s chat; local source file needed. Also in `design-reference/index.html`. | Displayed in contact section and footer. |
| **Regional Presence** | `Bangladesh (Headquarters)`, `Denmark`, `Canada` | **Original Client Content** — source supplied in the owner’s chat; local source file needed. Also in `design-reference/index.html`. | Listed in footer. |
| **Footer Tagline & Section Headings** | `“People, technology and expertise. Working together for your business.”`, `Explore`, `Our presence`, `Start a conversation` | **Rewritten Prototype Copy** — adapted from `design-reference/index.html`. | Layout scaffolding / prototype copy. |
| **Working Routes / Links** | `/`, `/about`, `/#services`, `/#sectors`, `/#experience`, `/#capability-*`, `tel:+8801970711632` | **Verified Local Destinations** | Zero dead links or staging disclaimers. |

---

### B. Homepage Hero & Partner Strip (`EnterpriseHero.tsx`, `ExpertiseBar.tsx`)
| Element | Current Copy / Asset | Classification & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Hero Eyebrow** | `Net Bangla Limited · Technology & BPO Services` | **Rewritten Prototype / UI Framing** — local workspace component (`src/components/home/EnterpriseHero.tsx`). | Restrained category identifier. |
| **Main Headline (`h1`)** | `“Empowering Businesses with Expert Outsourcing Services”` | **Original Client Content** — supplied verbatim in owner’s chat (`local source file needed`). | Editorial serif display heading. |
| **Lead Paragraph** | `“Welcome to Net Bangla Ltd, where innovation meets excellence in BPO services. Transform your business operations with our comprehensive suite of services, tailored to elevate your efficiency and drive success. Discover a strategic partnership that goes beyond outsourcing – it’s about achieving unparalleled excellence together.”` | **Original Client Content** — supplied verbatim in owner’s chat (`local source file needed`). | Preserved verbatim without edits. |
| **Primary CTA** | `“Schedule a Meeting with Us”` | **Original Client Content** — supplied verbatim in owner’s chat (`local source file needed`). | Opens accessible `<dialog>` enquiry modal. |
| **Secondary CTA** | `“Our Services”` | **Original Client Content** — supplied verbatim in owner’s chat (`local source file needed`). | Links to `#services`. |
| **Hero Network Graphic** | SVG network connecting `Net Bangla` (`Integrated Service Hub`) to the 4 service categories and 12 service titles | **Local Workspace Component** (`src/components/home/EnterpriseHero.tsx`) using the 12 client service titles. | Illustrative service overview only; no fabricated KPIs. |
| **Partner Strip Names** | `infobip`, `Serimag`, `elitbuzz`, `AllGoVision`, `Techshino` | **Client Partner Names** — sourced from `design-reference/index.html` and owner’s supplied old-site screenshots (`local source file needed`). | Typographic wordmarks; label `Collaborative Ecosystem & Technology Affiliations` is **UI Framing**. |

---

### C. Company Introduction (`CompanyIntroSection.tsx`)
| Element | Current Copy / Asset | Classification & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Heading, Lead, Narrative Paragraphs & 3 Principles** | `“A capable partner. A shared commitment to progress.”`, `“Bringing business, people and technology together.”`, two overview paragraphs, and 3 principle cards (`Business understanding`, `Integrated expertise`, `Long-term relationships`) | **Rewritten Prototype Copy** — adapted from `design-reference/index.html`. | **Original old-site company introduction copy still needed from client archives.** |
| **Workspace Photo** | `public/assets/operations.jpg` (`alt="Office workspace"`) | **Local Workspace Stock/Placeholder File** (`public/assets/operations.jpg`). | Neutral alt text; unverified caption removed. Does not claim to depict a verified Net Bangla facility. |

---

### D. Sectors We Serve (`SectorsSection.tsx`)
| Element | Current Copy / Asset | Classification & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Featured Sector** | `Government & Public Sector` | **Original Client Focus** — confirmed in owner’s correspondence (`local source file needed`). | Featured card copy (`“Dedicated business process support...”`) and CTA framing are **Rewritten Prototype Copy** from `design-reference/index.html`. |
| **Section Heading & 5 Sector Cards** | `“Diverse industries. Proven accountability.”`, Finance & banking, Telecommunications, Healthcare & pharmaceuticals, Education & NGOs, Commerce & industry | **Rewritten Prototype Copy** — adapted from `design-reference/index.html`. | Informative non-clickable cards. |

---

### E. Services Catalog & Split Tabs (`src/lib/services.ts`, `CapabilitiesPortfolioSection.tsx`)
| Element | Current Copy | Classification & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Section Heading & Intro** | `“Our Services”` · `“Your strategic partner for outsourcing and digital transformation.”` | **Original Client Content** — supplied verbatim in owner’s chat (`local source file needed`). | Editorial header in `CapabilitiesPortfolioSection.tsx`. |
| **12 Service Titles** | 1. `BPO & Contact Center with CRM/CX`<br>2. `Finance & Accounting (F&A) BPO`<br>3. `IT BPO`<br>4. `Full Stack Website Development and UI/UX Design`<br>5. `E-commerce Solutions`<br>6. `Backend Development & Cloud Deployment (AWS / Azure)`<br>7. `AI-Powered Services`<br>8. `Data Analytics and Visualization`<br>9. `Analytics Services & Business Intelligence (BI)`<br>10. `B2B & B2C Lead Generation (AI based)`<br>11. `Digital Marketing, Graphic & Branding`<br>12. `IT & Security Services` | **Original Client Content** — 12 service titles from owner’s supplied old-site screenshots (`source supplied in the owner’s chat; local source file needed`). | Shared single source of truth across Desktop Mega Menu, Mobile Navigation Accordion, Hero Network, and Services Tabs. |
| **4 Category Tab Titles & Pillar Summaries** | `01 BPO & Operations`, `02 Software & Web Development`, `03 AI & Analytics`, `04 Growth, Marketing & Security` and their 1-line category descriptions | **UI Grouping / Rewritten Framing** (`src/lib/services.ts`). | Category tabs are navigation/organisation aids, not replacement service names. |
| **Individual Service Descriptions** | *(Omitted from UI)* | **Source Needed** | Previously drafted descriptions were removed from `src/lib/services.ts` and the UI so no unverified descriptions are presented. |

---

### F. Approach / Operations Section (`OperationsSection.tsx`)
| Element | Current Copy / Asset | Classification & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Heading, Intro & 3 Numbered Steps** | `“Built on expertise. Delivered through partnership.”`, 3 steps (`Understand the requirement`, `Shape the solution`, `Deliver with accountability`) | **Rewritten Prototype Copy** — adapted from `design-reference/index.html`. | Structural engagement copy only; no fabricated SLAs or metrics. |
| **Workspace Photo** | `public/assets/operations.jpg` (`alt="Office workspace"`) | **Local Workspace Stock/Placeholder File** (`public/assets/operations.jpg`). | Neutral alt text; overlay badge/caption removed. |

---

### G. Client Testimonials (`TestimonialsSection.tsx`)
| Element | Current Copy | Classification & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Section Heading & Intro** | `“Relationships built through accountability.”`, `“Client perspectives from previously delivered enterprise engagements and technology partnerships.”` | **Rewritten Prototype Copy** — adapted from `design-reference/index.html`. | Editorial framing around client excerpts. |
| **Quote 01 (NESCO)** | `“Net Bangla Limited successfully designed and developed our complete Data Center Infrastructure.”` — **NESCO, Bogura** (`Data centre design and development`) | **Original Client Record** — present in `design-reference/index.html` and cited as excerpt from previous company website (`source supplied in the owner’s chat; local source file needed`). | Preserved verbatim without invented star ratings. |
| **Quote 02 (Sterling BPO)** | `“We always look forward to work with Net Bangla LTD, as they serve our clients like their own.”` — **Prasad Siriwardena**, `MD, Sterling BPO Solutions Pvt Ltd, Sri Lanka` | **Original Client Record** — present in `design-reference/index.html` and cited as excerpt from previous company website (`source supplied in the owner’s chat; local source file needed`). | Preserved verbatim without invented star ratings. |

---

### H. Industry Association Memberships (`PartnersCredentialsSection.tsx`, `CredentialsSection.tsx`)
| Element | Current Copy / Asset | Classification & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **BASIS & BACCO Logos** | `public/brand/basis-logo.jpg`, `public/brand/bacco-logo.png` | **Original Supplied Brand Files** (`public/brand/`). | 2025 certificates referenced in supplied materials (`local source file needed`); files in `public/brand/` do not by themselves establish current membership validity. |
| **Section Heading & Card Text** | `“Industry Association Memberships”`, `BASIS Member`, `BACCO Member`, and descriptive summaries | **Rewritten Prototype / UI Framing** — local components. | ISO/unsupported accreditation wording avoided. |

---

### I. Leadership (`LeadershipPreviewSection.tsx`, `LeadershipSection.tsx`)
| Element | Current Copy / Asset | Classification & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **CEO Profile** | **Engr. Md Mamunur Rahman**, Chief Executive Officer · `public/brand/portrait-01.jpg` | **Original Client Content & Supplied Portrait** (`public/brand/portrait-01.jpg`; name/role supplied in owner’s chat & `design-reference/index.html`). | Portrait order confirmed by owner. |
| **CTO Profile** | **MD Abu Sama**, Chief Technology Officer · `public/brand/portrait-02.png` | **Original Client Content & Supplied Portrait** (`public/brand/portrait-02.png`; name/role supplied in owner’s chat & `design-reference/index.html`). | Portrait order and purple treatment preserved. |
| **Section Heading & Short Bios** | `“People who take partnership personally.”` and profile blurbs | **Rewritten Prototype Copy** — adapted from `design-reference/index.html`. | — |

---

### J. Contact Section (`EnquirySection.tsx`) & `/about` Page
| Element | Current Copy / Asset | Classification & Source Citation | Notes |
| :--- | :--- | :--- | :--- |
| **Contact Heading, Subheading & Prompt Copy** | `“Let’s discuss your next requirement.”`, `“How can we support your organisation?”` | **Rewritten Prototype Copy** — adapted from `design-reference/index.html`. | Phone and Dhaka office address inside this section are **Original Client Content**. |
| **`/about` Page Headings & Prose** | `AboutHero.tsx`, `WhoWeAreSection.tsx`, `MissionVisionSection.tsx` | **Rewritten Prototype Copy** — adapted from `design-reference/index.html` (Mission/Vision/Who We Are adapted from supplied screenshots into prototype prose; verbatim archive needed). | Interactive native `<dialog>` runs in explicit demo mode. |

---

## 3. Inventory of Source Materials Needed From Client

To replace all remaining rewritten prototype copy and placeholder photography, the following source files should be added to the workspace from client archives:
1. **Original Service Descriptions**: Exact copy for each of the 12 services (currently omitted from the UI so no descriptions are fabricated).
2. **Original Website Text / Old-Site Screenshots**: Verbatim old-site copy for Company Introduction, Who We Are, Mission/Vision, Sectors, and Case Studies (`local source files needed`).
3. **Current Trade Association Certificates**: Updated BASIS and BACCO membership documents to verify current active status before publication.
4. **High-Resolution Partner Artwork**: Official vector/PNG logos for `infobip`, `Serimag`, `elitbuzz`, `AllGoVision`, and `Techshino`.
5. **Authentic Facility & Team Photography**: Real photographs of Net Bangla's Dhaka office/operations to replace placeholder stock imagery (`public/assets/operations.jpg`).
