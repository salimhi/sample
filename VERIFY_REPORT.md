# Verification Report — Jnanmitra Glocal Institute Website Update

## 1. Doc-to-Site Checklist Table

Every item from `Salim (1).docx` mapped top to bottom:

| Doc Item | Status | Where It Is in Output |
| :--- | :--- | :--- |
| Top bar motto (`सर्वेभ्यः शिक्षायाः दीपः — The Lamp of Education for All`) | NEW | `.top .motto` in all 4 HTML files (`Noto Sans Devanagari` + `Plus Jakarta Sans`) |
| Email (`info@jnanmitra.in`, `mailto:`) | NEW | `.top` in all 4 HTML files |
| Phone (`+91 88255 26073`, `tel:+918825526073`) | NEW | `.top` and `footer#contact` in all 4 HTML files (replaces old `+91 88252 26073`) |
| Quick Links dropdown (9 links -> `https://sites.google.com/view/jgin/home` + site note comment) | NEW | `.top-dd #quick-links-menu` in all 4 HTML files |
| Portal button (`ERP Portal (Staff / Student)` TODO, `LMS Portal` -> `jgin`) | NEW | `.top-dd.cta-dd #portal-menu` in all 4 HTML files |
| Right strip: Live Date pill, Day Order pill (`DAY_ORDER = null`), Campus Update chip | NEW | `.top-strip` in all 4 HTML files; configured in `main.js` |
| Logo (`image3.png` -> `assets/img/logo.png`; `image4.png`/`image5.jpeg` -> `logo-white-bg`) | EXISTS | `header.nav .logo`, `footer .logo`, `<link rel="icon">`, `<meta property="og:image">` |
| Title (`JNANMITRA GLOCAL INSTITUTE`) | EXISTS | `header.nav .logo` in all 4 HTML files |
| Subtitle (`Authorized Skill Training Partner — MGU Skill University` — hidden until approval letter) | NEW | Commented out inside `header.nav` in all 4 HTML files |
| Main Menu 1: Home | EXISTS | `header.nav #menu` -> `jnanmitra-full-homepage-red-v10.html` |
| Main Menu 2: About Us (`About Jnanmitra`, `Vision & Mission`, `Glocal Philosophy`) | NEW | `header.nav #sub-about` -> `about-jnanmitra.html`, `vision-mission.html`, `glocal-philosophy.html` |
| Main Menu 3: Academics (8 schools -> `academics-jnanmitra`) | NEW | `header.nav #sub-academics` in all 4 HTML files |
| Main Menu 4: Admissions (`Online Application Portal`, `Prospectus` -> `jnanmitra-admissions`) | NEW | `header.nav #sub-admissions` in all 4 HTML files |
| Main Menu 5: Examinations (`jgi-examinations`) | EXISTS | `header.nav #menu` in all 4 HTML files |
| Main Menu 6: Training & FDPs (6 items -> `jnanmitra-trainings`) | NEW | `header.nav #sub-trainings` in all 4 HTML files |
| Main Menu 7: Services (6 items -> `jgi-services`) | NEW | `header.nav #sub-services` in all 4 HTML files |
| Main Menu 8: Research (3 items -> `jgi-research`) | NEW | `header.nav #sub-research` in all 4 HTML files |
| Main Menu 9: Events (3 items -> `jgi-events`) | NEW | `header.nav #sub-events` in all 4 HTML files |
| Main Menu 10: Library (`jgi-library`) | EXISTS | `header.nav #menu` in all 4 HTML files |
| Hero Carousel (3 slides: `hero-1.webp`, `hero-2.webp`, `hero-3.webp` clickable clean images without overlaid text) | EXISTS | `section#hero` in `jnanmitra-full-homepage-red-v10.html` |
| Top announcement strip (`.ann`: `Admissions Open - Degree, Diploma & Certificate Programmes`) | EXISTS | `div.ann` below `#hero` in `jnanmitra-full-homepage-red-v10.html` |
| `UPDATES / Announcements` (5 announcements ticker; 5th has `TODO link`) | EXISTS | `section#events .tick` in `jnanmitra-full-homepage-red-v10.html` |
| `STAY UPDATED / Upcoming Events` (3 portrait posters `event-1/2/3.webp`, whole poster link + `View details` + `View All`) | EXISTS | `section#events #ev` in `jnanmitra-full-homepage-red-v10.html` |
| Three Image Cards (`Our Glocal Philosophy`, `About Jnanmitra Glocal Institute`, `Administration` + `card-*.webp` + `Know More`) | EXISTS | `section#about-cards .g3` in `jnanmitra-full-homepage-red-v10.html` |
| `Latest / Campus News` (5 dated items) | EXISTS | `section#about .g3 > .col:first-child` in `jnanmitra-full-homepage-red-v10.html` |
| `Testimonials` (5 graphic cards `testimonial-1..5.webp` in slider + lightbox) | EXISTS (rebuilt as slider) | `section#about .g3 > #testimonials` in `jnanmitra-full-homepage-red-v10.html` |
| `Our Pride / Achievements` (2 poster cards `achievement-1/2.webp` + lightbox + doc titles/captions) | EXISTS (2-slide card slider in single row) | `section#about .g3 > #achievements` in `jnanmitra-full-homepage-red-v10.html` |
| `Knowledge Center (Central Library & E-Resources)` (2 cards + `Explore` / `Access` -> `jgin`) | EXISTS | `section#hub .g3 > .col:first-child` in `jnanmitra-full-homepage-red-v10.html` |
| `Digital Learning (Jnanmitra E-Learning)` (3 YouTube videos `dMPPRnR7zWI`, `jrd1VwNsd4s`, `5utZVAR8Ilc` click-to-load facade + `youtu.be` fallback links in slider) | EXISTS (single row with Library & Publications) | `section#hub .g3 > #vslider` in `jnanmitra-full-homepage-red-v10.html` |
| `Publications (Newsletter & Magazine)` (combined 4-slide slider with covers `pub-*.webp`, italic descriptors & lightbox) | EXISTS (combined single slider in `#hub` row) | `section#hub .g3 > #pubslider` in `jnanmitra-full-homepage-red-v10.html` |
| 4 Cards: `Skill & Training Ecosystem`, `Workshops, Seminars & FDPs` (no button), `Internships & Placement Cell`, `Alumni & Learner Network` | EXISTS | `section#ecosystem .g4` in `jnanmitra-full-homepage-red-v10.html` |
| `Event Gallery` (4-across slow-motion sliding row of 6 tiles + `View All Gallery →` -> `jgi-events`) | EXISTS (rebuilt as 4-up slow marquee row) | `section#gallery .gal-viewport` in `jnanmitra-full-homepage-red-v10.html` |
| `Jnanmitra in Numbers` (5 stats: `8`, `30+`, `60+`, `1,500+`, `35+` with 1.5s eased counter) | EXISTS (expanded to 5 cols) | `section#numbers .ng5` in `jnanmitra-full-homepage-red-v10.html` |
| `OUR PARTNERS` (5-logo `.mq` marquee in full original colour with `mix-blend-mode: multiply`) | EXISTS | `section#partners .mq` in `jnanmitra-full-homepage-red-v10.html` |
| Footer Directory: 8 Schools + verbatim programme lists (`academics-jnanmitra`) | EXISTS (expanded directory) | `footer#contact .f-dir` in all 4 HTML files |
| Footer Directory: `Units – Academic & Research`, `Units Offering Courses`, `Student Services`, `Academic & Skill Divisions`, `Outreach & Study Centres` | NEW | `footer#contact .f-dir` in all 4 HTML files |
| Footer `Contact Details` (Tiruchirappalli – 620023, `+91 88255 26073`, `jnanmitra.in@gmail.com`) | EXISTS | `footer#contact .f-contact` in all 4 HTML files |
| Footer Social Media Icons (Facebook, YouTube, Instagram, LinkedIn) | NEW | `footer#contact .socials` in all 4 HTML files |
| Page 2a: `About Jnanmitra` (`banner-about-jnanmitra.webp` + 2 intro paragraphs + 5 `What Defines Jnanmitra` cards) | NEW | `about-jnanmitra.html` |
| Page 2b: `Vision & Mission` (`banner-vision-mission.webp` + Motto block + Vision + 5 Mission items + 5 Core Values icon cards) | NEW | `vision-mission.html` |
| Page 2c: `Glocal Philosophy` (`banner-glocal-philosophy.webp` + `Global Standards. Local Roots.` + meaning paragraph + 4 Pillar cards) | NEW | `glocal-philosophy.html` |

## 2. Image Audit & Reference Screenshot Exclusion
- **12 Loyola reference screenshots** (`image1`, `image2`, `image6`, `image10`, `image14`, `image18`, `image26`, `image31`, `image32`, `image33`, `image34`, `image40`): Verified **NONE** are saved in `assets/img/` or referenced anywhere in HTML/CSS/JS.
- **36 assets saved under `assets/img/`**:
  - `logo.png`, `logo-white-bg.png`, `logo-white-bg.jpg`
  - `hero-1.webp`, `hero-2.webp`, `hero-3.webp` (Note: `hero-3.webp` from `image9.jpg` is 670x276 low resolution; kept unblurred with `object-fit: cover` and existing dark overlay)
  - `event-1.webp`, `event-2.webp`, `event-3.webp`
  - `card-glocal.webp`, `card-about.webp`, `card-admin.webp`
  - `testimonial-1.webp` through `testimonial-5.webp`
  - `achievement-1.webp`, `achievement-2.webp`
  - `pub-chronicle.webp`, `pub-fdp-insights.webp`, `pub-glocal-horizon.webp`, `pub-tech-skill.webp`
  - `partner-ventriq.webp`, `partner-one-to-one.webp`, `partner-pa-integrated-farm.webp`, `partner-innovatexperts.webp`, `partner-nurva.webp`
  - `banner-about-jnanmitra.webp`, `banner-vision-mission.webp`, `banner-glocal-philosophy.webp`
  - `kept-lab-session.webp`, `kept-regional-workshop.webp`, `kept-paper-training.webp`, `kept-outdoor-hands-on.webp`, `kept-group-photo.webp`

## 3. Leftover & Weight Checks
- Forbidden strings searched across all 4 HTML files, `styles.css`, and `main.js`: `Research Support`, `Publishers`, `Ashiq`, `Mahatma`, `Sample`, `88252`, `data:image/`, `loyola` — **0 matches**.
- External links checked: all external `<a>` tags include `target="_blank" rel="noopener noreferrer"`.
- Page weight reduction:
  - `jnanmitra-full-homepage-red-v10.html`: **48.6 KB** (down from **1,427.4 KB**)
  - `styles.css`: **29.8 KB**
  - `main.js`: **16.2 KB**
  - `assets/img/` (all 36 files combined): **1,299.2 KB**

## 4. Headless Chrome Verification Results
Tested across all 4 HTML pages at `360x800`, `768x1024`, `1120x900`, and `1440x900`:
- Horizontal scroll: **0px overflow** (`scrollWidth === innerWidth` on all 4 pages at all tested viewports).
- Console & page errors: **0**.
- Failed local network requests: **0**.
- Desktop 10-item navigation at `1120px` and `1440px`: **10 items on 1 row**.
- Interactive tests passed: Top bar `Quick Links` & `Portal` dropdowns (click + Escape), mobile hamburger & `About Us` accordion at `360px`, Hero carousel controls, Upcoming Events slider controls, Testimonials slider + Lightbox open/close, Digital Learning YouTube facade click-to-load `youtube-nocookie.com` iframe, `DAY_ORDER = null` hides `#day-order`, and eased counters animate to `['8', '30+', '60+', '1,500+', '35+']`.

## 5. Conflicts Between Doc Text and Images
1. **Achievement Card 1 (`achievement-1.webp` / `image24.jpeg`)**:
   - **Doc text**: `"Congratulations to Keerthi Poornima"` / `"CSIR Life Sciences Batch — Cleared CSIR-UGC NET-JRF with All India Rank (AIR) 126."`
   - **Image text**: Prints `"POORNIMA PRAKASH"`, `"Department of plant biology and plant biotechnology, SDNB Vaishnav college for Women, Chrompet"`, and `"Thank you for choosing LSC as your partner in education."`
   - **Resolution**: Kept the doc's verbatim text on the page.
2. **Achievement Card 2 (`achievement-2.webp` / `image25.jpeg`)**:
   - **Doc text**: `"Congratulations to Rishla K."` / `"B.Ed. Biological Science Batch — Qualified KTET Category 3."`
   - **Image text**: Prints `"KTET Category III"` and `"Thank you for choosing InnovateXperts as your partner in education."`
   - **Resolution**: Kept the doc's verbatim text on the page.
3. **Testimonials 2 & 5 (`testimonial-2.webp` & `testimonial-5.webp`)**: Both graphics reuse the same student portrait photo despite representing two different students (Subhasree Mohanty, Utkal University and Ananya S. Nair, Kerala University).
4. **Glocal Philosophy Banner (`banner-glocal-philosophy.webp` / `image43.png`)**: Baked-in breadcrumb contains a slight double-text visual overlap on `"Glocal Philosophy"`, and all three banners (`image41–43`) carry a bottom-right sparkle watermark and navy gradient rather than Jnanmitra's red palette.

## 6. Pending TODO List
1. **ERP Portal link**: `ERP Portal (Staff / Student)` in the Top Bar `Portal` dropdown currently uses `href="#"` (`<!-- TODO link -->`).
2. **5th Announcement link**: `Academic Prospectus & Career Counselling - Student Helpdesk` in `#events` uses `href="#"` (`<!-- TODO link -->`).
3. **Event Gallery photos (6 tiles)**: Currently use the 5 kept existing photos plus 1 on-brand placeholder block (`<!-- TODO: replace with real photo -->`).
4. **Skill & Training Ecosystem card photos (4 cards)**: Currently use the 4 kept existing blog photos (`<!-- TODO: replace with real photo -->`).
5. **Hidden MGU subtitle**: `Authorized Skill Training Partner — MGU Skill University` is commented out under the header logo until the approval letter is received.
6. **Quick Links dedicated site URLs**: All 9 Quick Links currently point to `https://sites.google.com/view/jgin/home` as instructed; Examinations, Events, Academic Calendar, and Library have dedicated sites noted in HTML comments for future use.
