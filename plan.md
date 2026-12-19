# Website Plan: Priyanka Singh, Beauty Artist (Surat)

## 1. Positioning

Since she's 20 and early in her career, lead with **skill, proof and professionalism** rather than years of experience.

- **Tagline idea:** "Bridal & Beauty Artistry in Surat, Gujarat. Makeup, Hair, Mehendi & Massage."
- **Audience:** local clients in Surat (the main source of bookings), destination-wedding and NRI families who plan Indian weddings from abroad, and visitors who want to book in advance.
- **Note:** you listed massage twice. I'd treat it as one service, or split it into "Relaxation Massage" and "Pre-bridal Massage" if she offers both.

## 2. Site structure (single-page with anchor sections, plus a few sub-pages for SEO)

| Page / Section | Purpose |
|---|---|
| **Home / Hero** | Name, tagline, one strong photo, "Book on WhatsApp" button |
| **Services** | Makeup, hair cut and styling, mehendi, massage, with a short description for each |
| **Portfolio gallery** | Filterable by category (Bridal, Party, Mehendi, Hair) with before/after where possible |
| **About** | Her story, education (college name to be added), approach |
| **Credentials** | Certificates as thumbnails with a lightbox, plus college and course details |
| **Testimonials** | Real client reviews with first name and city, only with permission |
| **Pricing / Packages** | Starting prices or "request a quote", with INR and a currency note for international clients |
| **FAQ** | Doubles as SEO and AI-answer content (see section 5) |
| **Contact / Booking** | WhatsApp, phone, email, Instagram, LinkedIn, a simple enquiry form, a Surat service-area note |

Optional later: a `/bridal-makeup-surat` and a `/mehendi-artist-surat` landing page, each with its own keywords.

## 3. Design direction (professional and aesthetic)

- **Mood:** soft, editorial, luxe-minimal.
- **Palette:** warm ivory, blush or rose-gold accents, deep charcoal text, and a touch of gold.
- **Type:** an elegant serif for headings (Cormorant Garamond or Playfair Display) and a clean sans for body (Inter or DM Sans).
- **Imagery:** her real work, with consistent lighting and cropping. Photography matters more than any design trick.
- **Motion:** subtle fade-ins and a smooth lightbox only.
- **Credibility cues:** a certificate strip, verified testimonials, a real phone number and location, and Instagram embeds or links.

## 4. Responsive and performance requirements

- Mobile-first, with breakpoints around 480, 768, 1024 and 1440px. Wide-laptop layouts get a max content width and a multi-column gallery grid.
- Touch targets of at least 44px, a sticky "Book on WhatsApp" button on mobile, and no horizontal scroll.
- Images in WebP or AVIF with `srcset`, lazy loading, and width/height set to avoid layout shift.
- Targets: Lighthouse 90+ across all categories, LCP under 2.5s.
- Accessibility: alt text on every image, proper contrast, and keyboard-navigable gallery and lightbox.

## 5. SEO and AIEO (AI engine optimization)

**Classic SEO**
- Unique `<title>` and meta description per page, e.g. "Priyanka Singh | Bridal Makeup & Mehendi Artist in Surat".
- One H1 per page, clean heading hierarchy, descriptive URLs, `sitemap.xml`, `robots.txt`, canonical tags, and Open Graph/Twitter cards.
- **Google Business Profile**, kept consistent with the site (name, area, phone). This is the biggest lever for local search. She can list as a service-area business if she doesn't have a studio.
- Link to and from her Instagram and LinkedIn, using `sameAs` in schema.

**Structured data (JSON-LD)**
- `Person` (name, jobTitle, alumniOf, sameAs)
- `LocalBusiness` or `BeautySalon`, with areaServed, telephone and services
- `Service` / `OfferCatalog`, `FAQPage`, and `ImageObject` for the gallery
- Only add `Review` or `AggregateRating` markup for reviews that are real and visible on the page.

**AIEO (to be cited by ChatGPT, Gemini, Perplexity and similar)**
- Write FAQ answers that are direct and self-contained, 40 to 60 words each. Examples: "Does Priyanka travel for destination weddings?", "How far in advance should I book bridal makeup in Surat?", "What mehendi styles does she offer?", "Which products does she use?"
- Use plain, factual statements in the About and Services copy, such as "Priyanka Singh is a beautician based in Surat, Gujarat, offering…".
- Add an `/llms.txt` file summarizing who she is, her services, her location and her contact details.
- Keep her name, location and services identical across the site, Instagram, LinkedIn and Google profile.
- Don't block AI crawlers (GPTBot, Google-Extended, PerplexityBot) in `robots.txt`.

## 6. Credibility and trust

- Certificates go in a "Credentials" section with the issuer and year. Add them when you have them.
- College and course name in the About section.
- Be honest about her experience. Don't invent years, client counts or awards.
- Get written or message-based consent before posting client photos or testimonials.
- Add a short privacy note, since the contact form collects data.
- Show a clear service area and travel policy: Surat and Gujarat by default, with travel on request for destination events.

## 7. What I need from you

1. 10 to 20 of her best photos, grouped by service.
2. Her college, course, and the year she finished.
3. Certificates (scans or photos).
4. Instagram and LinkedIn handles, plus WhatsApp number and email.
5. A price range or package list, if she wants it public.
6. 3 to 5 testimonials, if she has them.
7. A preferred domain, such as `priyankasinghbeauty.com` or `.in`.

## 8. Build and tooling

- **Stack:** plain HTML, CSS and JS, or a static framework like **Astro** or Next.js static export. A beautician's site doesn't need a backend, and static is fastest and easiest to host.
- **Hosting:** Netlify, Vercel or Cloudflare Pages (free tiers work) with a custom domain and HTTPS.
- **Form:** Formspree or Netlify Forms, with WhatsApp click-to-chat as the main call to action.
- **Analytics:** Google Search Console and a privacy-friendly analytics tool.

## 9. Phases

1. **Content gathering:** photos, bio, certificates, services.
2. **Design and structure:** colours, fonts, layout, wireframe.
3. **Build:** responsive layout, gallery, and a placeholder credentials section.
4. **SEO/AIEO layer:** meta tags, schema, `llms.txt`, sitemap, FAQ.
5. **Testing:** phone, tablet and laptop, Lighthouse, and structured-data validation (Google Rich Results Test).
6. **Launch:** domain, hosting, Search Console and Business Profile submission.
7. **Maintenance:** add new work and reviews monthly.

## 10. Prompt for your Gemini model

> Build a responsive, mobile-first, static website for **Priyanka Singh**, a 20-year-old beautician in Surat, Gujarat, India, offering makeup, hair cutting/styling, mehendi and massage. Style: luxe-minimal and editorial, with an ivory, blush and rose-gold palette, Cormorant Garamond headings and Inter body text. Sections: Hero, Services, Filterable Portfolio Gallery with lightbox, About, Credentials (placeholder cards for certificates and college), Testimonials (placeholders), Pricing/Packages, FAQ, Contact with a WhatsApp click-to-chat button and an enquiry form, and a footer with Instagram and LinkedIn links. Requirements: separate responsive layouts for phone, tablet and laptop; a sticky mobile booking button; lazy-loaded WebP images with alt text; Lighthouse 90+; WCAG AA contrast; unique title and meta tags; Open Graph tags; JSON-LD for Person, BeautySalon, Service and FAQPage; `sitemap.xml`; `robots.txt` that allows AI crawlers; `/llms.txt`; and FAQ copy written as short, self-contained answers. Use clearly marked placeholders for anything I haven't supplied, and do not invent credentials, reviews or statistics.
