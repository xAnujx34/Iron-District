# IRON DISTRICT — Built Different

Responsive industrial strength and conditioning gym web application for **IRON DISTRICT** (Dehradun, Uttarakhand).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **Lucide React** icons

## Project Structure

- `src/config/business.ts` — Central configuration for business name, address, phone, WhatsApp number, email, opening hours, map URL, and social links.
- `src/data/programs.ts` — Six training disciplines with modal curriculum details.
- `src/data/trainers.ts` — Fictional portfolio trainer profiles.
- `src/data/memberships.ts` — Monthly, Quarterly (recommended), and Annual INR plans.
- `src/data/schedule.ts` — Editable weekly class timetable with day and class-type filters.
- `src/data/gallery.ts` — Facility zone gallery items for the grid and lightbox.
- `src/data/faq.ts` — Frequently asked questions.
- `src/components/*` — Modular UI sections (`Header`, `HeroSection`, `HighlightsSection`, `ProgramsSection`, `ProgramModal`, `WhySection`, `TrainersSection`, `MembershipSection`, `GallerySection`, `ScheduleSection`, `BmiCalculatorSection`, `FreeTrialSection`, `FaqSection`, `Footer`).

## Configuration

Update `src/config/business.ts` to customize:

- `whatsappNumber`: Set to your business WhatsApp digits with country code (e.g. `919876500123`) to enable direct WhatsApp handoff, or leave empty (`''`) to use copy-only enquiry draft mode.
- `address`, `phone`, `email`, `openingHours`, `mapUrl`, and `socialLinks`.

## Setup & Scripts

```bash
npm install
npm run dev      # Start development server on port 3000
npm run lint     # Type-check with TypeScript
npm run build    # Production build into dist/
npm run preview  # Preview production build
```

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to any static host (Cloud Run static server, Vercel, Netlify, or Cloudflare Pages).
