# Spanidea Website — React Migration

Full migration of the **Spanidea** WordPress site (`spanidea.com`) to a modern **React + Tailwind CSS** web application, built with Vite.

---

## About Spanidea

**Spanidea Systems Inc.** is a global engineering and technology company headquartered in Santa Clara, CA.

> "Engineering Innovation. Driving Digital. Powering AI."

They provide end-to-end engineering services across:
- Embedded systems, silicon/chip design, firmware
- IoT, 5G, networking, and wireless
- Software product engineering, cloud, AI/ML
- Cybersecurity, data analytics, digital transformation

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool + dev server |
| Tailwind CSS v4 | Utility-first styling |
| React Router v7 | Client-side routing |
| Vanilla CSS (index.css) | Brand styles, WP content renderer |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Production build → dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```
spanidea-react/
├── index.html                  # Entry HTML with meta tags + Google Fonts
├── vite.config.js              # Vite + Tailwind plugin config
│
├── src/
│   ├── main.jsx                # React root mount
│   ├── App.jsx                 # Router setup + layout wrapper
│   ├── index.css               # Global styles: Tailwind, brand colors, wp-content renderer
│   │
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky header with 4-section dropdown menus + mobile hamburger
│   │   ├── Footer.jsx          # Site-wide footer with all nav links, social icons, address
│   │   └── HeroSlider.jsx      # Auto-rotating hero carousel (4 slides, arrows, dot indicators)
│   │
│   ├── pages/
│   │   ├── Home.jsx            # Homepage: hero slider, stats, capabilities, industries, case studies, blog, CTA
│   │   ├── DynamicPage.jsx     # Generic page template — renders any of the 52 WordPress pages by slug
│   │   ├── Blog.jsx            # Blog listing grid with thumbnails and excerpts
│   │   ├── BlogPost.jsx        # Single blog post with sidebar, related posts, LinkedIn share
│   │   └── Contact.jsx         # Contact page with form + address/email/social info
│   │
│   └── data/                   # Static data extracted from WordPress SQL dump
│       ├── pages.js            # 52 pages with cleaned HTML content (905 KB)
│       ├── blog.js             # 11 blog posts with thumbnails and full content
│       ├── navigation.js       # Main menu structure (4 top-level items, 33 child links)
│       └── heroSliders.js      # 4 hero slider entries with titles, subtitles, and CTAs
│
├── dist/                       # Production build output (after npm run build)
└── node_modules/
```

---

## Navigation Structure

The site has one main menu with four top-level sections:

### Services (15 items)
| Page | URL |
|---|---|
| Embedded Systems & Firmware Engineering | `/embedded-systems-firmware-engineering` |
| Silicon Engineering & Hardware Design | `/silicon-engineering-hardware-design` |
| IoT Engineering & Smart Connectivity | `/iot-engineering-smart-connectivity` |
| Software Product Engineering | `/software-product-engineering` |
| Edge AI & Intelligent Systems | `/edge-ai-intelligent-systems` |
| 5G & Next-Gen Wireless Services | `/5g-next-gen-wireless-services` |
| OpenSync | `/opensync` |
| Networking & Wi-Fi Solutions | `/networking-wi-fi-solutions` |
| RISC-V Software Engineering | `/risc-v-software-engineering` |
| Application Development and Modernization | `/application-development-and-modernization` |
| Artificial Intelligence and Machine Learning | `/artificial-intelligence-and-machine-learning` |
| Digital Transformation and Strategy Consulting | `/digital-transformation-and-strategy-consulting` |
| Cloud Services | `/cloud-services` |
| Cybersecurity Services | `/cybersecurity-services` |
| Data & Analytics | `/data-analytics` |

### Solutions (5 items)
| Page | URL |
|---|---|
| UConnect | `/uconnect` |
| Umanage | `/umanage` |
| UCWMP | `/ucwmp` |
| ANDSF | `/andsf` |
| silRTOS | `/silrtos` |

### Industries (8 items)
| Page | URL |
|---|---|
| Automotive | `/automotive` |
| Banking, Financial Services & Insurance | `/banking-financial-services-insurance` |
| Telecom, Media & Entertainment | `/telecom-media-entertainment` |
| Hi-Tech | `/hi-tech` |
| Retail | `/retail` |
| Healthcare & Life Sciences | `/healthcare-life-sciences` |
| Manufacturing & Industrial Engineering | `/manufacturing-industrial-engineering` |
| Clean Energy & Utility Sector | `/clean-energy-utility-sector` |

### About Us (5 items)
| Page | URL |
|---|---|
| Company Overview | `/company-overview` |
| Awards | `/awards` |
| Partner Ecosystem | `/partner-ecosystem` |
| Quality and ISO Certifications | `/quality-and-iso-certifications` |
| Locations | `/locations` |

---

## All Pages (52 total)

Pages are rendered by `DynamicPage.jsx` which looks up content from `src/data/pages.js` by URL slug.

### Service Pages
| Page | URL |
|---|---|
| Embedded Systems & Firmware Engineering | `/embedded-systems-firmware-engineering` |
| Silicon Engineering & Hardware Design | `/silicon-engineering-hardware-design` |
| Software Product Engineering | `/software-product-engineering` |
| IoT Engineering & Smart Connectivity | `/iot-engineering-smart-connectivity` |
| 5G & Next-Gen Wireless Services | `/5g-next-gen-wireless-services` |
| OpenSync | `/opensync` |
| Networking & Wi-Fi Solutions | `/networking-wi-fi-solutions` |
| Application Development and Modernization | `/application-development-and-modernization` |
| Cloud Services | `/cloud-services` |
| Artificial Intelligence and Machine Learning | `/artificial-intelligence-and-machine-learning` |
| Analytics, Data Science & AI | `/analytics-data-science-ai` |
| Data & Analytics | `/data-analytics` |
| Edge AI & Intelligent Systems | `/edge-ai-intelligent-systems` |
| Cybersecurity Services | `/cybersecurity-services` |
| Digital Transformation and Strategy Consulting | `/digital-transformation-and-strategy-consulting` |
| RISC-V Software Engineering | `/risc-v-software-engineering` |
| Digital Accessibility Services | `/digital-accessibility-services` |

### Industry Pages
| Page | URL |
|---|---|
| Automotive | `/automotive` |
| Banking, Financial Services & Insurance | `/banking-financial-services-insurance` |
| Hi-Tech | `/hi-tech` |
| Retail | `/retail` |
| Telecom, Media & Entertainment | `/telecom-media-entertainment` |
| Manufacturing & Industrial Engineering | `/manufacturing-industrial-engineering` |
| Clean Energy & Utility Sector | `/clean-energy-utility-sector` |
| Healthcare & Life Sciences | `/healthcare-life-sciences` |

### Solution / Product Pages
| Page | URL |
|---|---|
| UConnect | `/uconnect` |
| Umanage | `/umanage` |
| silRTOS | `/silrtos` |
| ANDSF | `/andsf` |
| UCWMP | `/ucwmp` |
| StudioX | `/studiox` |
| BrainChip Partner | `/brainchip` |

### About / Company Pages
| Page | URL |
|---|---|
| Company Overview | `/company-overview` |
| Awards | `/awards` |
| Partner Ecosystem | `/partner-ecosystem` |
| Quality and ISO Certifications | `/quality-and-iso-certifications` |
| Locations | `/locations` |

### Case Study Pages
| Page | URL |
|---|---|
| Edge innovation powers US semiconductor giant | `/edge-innovation-powers-us-semiconductor-giant` |
| AI posture alignment transforms global yoga experience | `/ai-powered-posture-alignment-transforms-global-yoga-experience-for-leading-wellness-platform` |
| LiDAR-based object tracking boosts vehicle safety | `/enhancing-urban-autonomy-lidar-based-object-tracking-system-boosts-vehicle-safety-perception-accuracy` |
| Time-series forecasting drives 80% accurate decisions | `/time-series-forecasting-enhances-decision-making-with-80-accuracy-for-global-tech-firm` |
| Success Stories (index) | `/success-stories` |

### Resources
| Page | URL |
|---|---|
| Blog (listing) | `/blog` |
| Videos | `/videos` |
| Brochures | `/brochures` |
| White Papers | `/whitepapers` |

### Legal & Utility
| Page | URL |
|---|---|
| Privacy Policy | `/privacy-policy` |
| Terms & Conditions | `/terms-conditions` |
| Cookie Policy | `/cookie-policy` |
| Contact | `/contact` |

---

## Blog Posts (11 total)

All posts are at `/blog/<slug>` and rendered by `BlogPost.jsx`.

| Date | Title | URL |
|---|---|---|
| 2025-10-07 | How Verification & Validation Drive Chip Reliability | `/blog/chip-verification-validation-reliability` |
| 2025-09-24 | From Devices to Data: Engineering for Smarter Healthcare | `/blog/from-devices-to-data-engineering-for-smarter-healthcare` |
| 2025-09-17 | Semiconductor & Chip Design: Powering the Future of Technology | `/blog/semiconductor-chip-design-spanidea` |
| 2025-09-12 | Sustainability and Technology – Building a Greener Future | `/blog/sustainability-and-technology-building-a-greener-future` |
| 2025-09-12 | IoT-Driven Smart Enterprises | `/blog/iot-driven-smart-enterprises` |
| 2025-09-12 | Cybersecurity in the Era of Connected Devices | `/blog/cybersecurity-in-the-era-of-connected-devices` |
| 2025-09-12 | Cloud-First Strategies – Accelerating Enterprise Transformation | `/blog/cloud-first-strategies-accelerating-enterprise-transformation` |
| 2025-09-12 | 5G and Beyond – Building the Networks of the Future | `/blog/5g-and-beyond-building-the-networks-of-the-future` |
| 2025-09-12 | Driving Innovation in the Automotive Industry | `/blog/driving-innovation-in-the-automotive-industry` |
| 2025-09-12 | AI-Powered Transformation – From Data to Decisions | `/blog/ai-powered-transformation-from-data-to-decisions` |
| 2025-09-12 | Reimagining Embedded Systems for Next-Gen Devices | `/blog/reimagining-embedded-systems-for-next-gen-devices` |

---

## Hero Slider (4 slides)

The homepage hero rotates through these 4 slides automatically (6-second interval):

1. **AI-Powered Innovation Driving Real-World Impact** → links to `/artificial-intelligence-and-machine-learning`
2. **Engineering Intelligent, Connected Systems for a Smarter World** → links to `/embedded-systems-firmware-engineering`
3. **Building Scalable, High-Performance Software Products for the Digital Enterprise** → links to `/software-product-engineering`
4. **Spanidea + BrainChip: Ultra-Low-Power Neuromorphic AI for the Intelligent Edge** → links to `/partner-ecosystem/brainchip`

---

## Brand Colors

| Name | Hex | Usage |
|---|---|---|
| Navy | `#050a44` | Primary brand, headings, navbar, footer background |
| Blue | `#0a22c0` | CTAs, links, dropdown accent, hero gradient |
| Cyan | `#05a2d2` | Accent, hover states, logo highlight |
| Light blue bg | `#f0f4ff` | Section backgrounds, card hover tints |

---

## How Page Content Works

All 52 WordPress pages are stored as cleaned HTML in `src/data/pages.js`.

`DynamicPage.jsx` does the following for every inner page:
1. Matches the current URL path to a page by `slug`
2. Extracts the `<h1>` title, subtitle `<p>`, and first banner image to render as a styled page hero
3. Strips duplicate header blocks (WordPress/Elementor repeated them 2–3x)
4. Converts all internal `spanidea.com` links to relative React Router links
5. Renders the remaining HTML in a `.wp-content` div with brand-styled typography

Blog posts in `src/data/blog.js` follow the same HTML content pattern and are rendered in `BlogPost.jsx`.

---

## Images

All images load directly from the live Spanidea CDN:
```
https://spanidea.com/wp-content/uploads/...
```
No images need to be re-uploaded or hosted separately. If you are deploying to a new domain without access to the original CDN, you will need to download and re-host the images.

---

## Deploying

This is a standard Vite SPA. Build with `npm run build` and deploy the `dist/` folder to any static host.

### Netlify / Vercel
Add a rewrite rule so all routes serve `index.html` (required for React Router):

**Netlify** — create `public/_redirects`:
```
/*  /index.html  200
```

**Vercel** — create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Apache** — add to `.htaccess`:
```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

**Nginx** — add to server block:
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

---

## Contact Information

| Type | Value |
|---|---|
| Address | 5201 Great America Pkwy, Ste 256, Santa Clara CA-95054 |
| General enquiry | info@spanidea.com |
| Sales | sales@spanidea.com |
| Careers | hr@spanidea.com |
| LinkedIn | https://www.linkedin.com/company/spanidea-systems/ |
| YouTube | https://www.youtube.com/@spanideasystem |

---

## Data Source

This site was migrated from a WordPress installation using a SQL database dump (`spanidea.sql`, 486 MB).
The extraction script is at `../spanidea-website/extract_sql.py` and produced JSON files in `../spanidea-website/extracted/`.

The original WordPress site used:
- **Theme:** Hello Elementor
- **Page builder:** Elementor
- **Plugins:** WPForms, Yoast SEO, Wordfence, ACF, WP Mail SMTP, CookieYes
