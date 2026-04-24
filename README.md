# Training & Development Assessment (Next.js)

Converted from the provided HTML into a Next.js App Router project with Tailwind CSS (v4), semantic structure, reusable components, optimized images, and optimized fonts.

## Live URL

- Live deployment: [(https://frontend-intern-assessment-2mmrfrjel.vercel.app/)]

## Repository

- Public GitHub repository: [(https://github.com/Hyoketsu-112/frontend-intern-assessment)]

## Figma Reference

- Figma file: [https://www.figma.com/design/wuqCLkK1feTgB6xxSRRwZu/Frontend-Intern-Assessment?node-id=0-1&p=f&t=qxnAKp4Ael8QtLYz-0]

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- TypeScript
- next/image for all content images
- next/font (Nunito + Nunito Sans)

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build production bundle:

```bash
npm run build
```

4. Run lint checks:

```bash
npm run lint
```

## Component Structure

All major sections are split into reusable components in components:

- Header
- HeroSection
- LearningManagementSection
- TrainingProgramsSection
- ManagementSection
- TransformationSection
- ConsultantSection
- CtaSection
- TestimonialsSection
- Footer

## Design Decisions and Technical Assumptions

- Prioritized one-to-one section structure and spacing from the provided HTML source.
- Preserved the same content hierarchy and calls-to-action.
- Replaced inline style usage with Tailwind utility classes and theme variables.
- Used responsive Tailwind prefixes (sm, md, lg) and avoided custom media query workarounds in component styling.
- Preserved the fixed top header behavior and content offset.
- Kept social and navigation links as placeholder href="#" links because destination URLs were not provided.

## Accessibility Notes

- Semantic tags used: header, nav, main, section, article, footer.
- All images include meaningful alt text.
- Buttons and links are keyboard focusable and include visible focus styles.

## Known Gaps

- Exact pixel parity against Figma should be validated against the original Figma measurements after adding the Figma link above.
- Live and GitHub links are placeholders until you publish.

## AI Usage Disclosure

- AI assistance was used to accelerate refactoring, componentization, and migration from static HTML to Next.js.

## Submission Checklist

- Public GitHub repo link included in this README.
- Live deployment URL included in this README.
- README includes setup steps, live URL, stack, design decisions, and known issues.
- Figma link referenced in this README.
- Submitted before deadline via the requested email channel.
