// Source-managed showcase; a published CMS record with this slug takes priority.
export const pureNest = {
  id: "case-study-purenest-cleaning-demo",
  slug: "purenest-cleaning-demo",
  title: "PureNest Cleaning",
  category: "Cleaning Company Website",
  short_description:
    "A premium, responsive cleaning company demo with an interactive quote estimator, accessible galleries, and privacy-conscious simulated forms.",
  description:
    "A fictional Calgary cleaning business website built with React 19 and Vite. Eight responsive pages present residential, deep, move-in, move-out, and office cleaning services through a navy and soft cyan design system. Features include an interactive CAD sample-price calculator, validated local-only demo forms with loading and confirmation states, a filterable gallery with a keyboard-accessible lightbox, FAQs, and clearly labelled fictional testimonials. Business content and pricing are centralized for rebranding. The production build, ESLint, and nine live browser test scenarios passed, including accessibility checks across 24 page and viewport combinations. This is a portfolio demonstration, not an operating cleaning company; no real bookings or customer information are collected.",
  technologies: ["React 19", "Vite", "Tailwind CSS", "React Router", "Lucide React", "JavaScript", "Vercel"],
  live_url: "https://purenest-cleaning-demo.vercel.app",
  github_url: "https://github.com/awaljanhematyar/purenest-cleaning-demo",
  cover_url: "/projects/purenest-cleaning-demo.jpg",
  featured: true,
  published: true,
};

export function includePureNest(projects = []) {
  const publishedProjects = Array.isArray(projects) ? projects : [];
  return publishedProjects.some((project) => project.slug === pureNest.slug)
    ? publishedProjects
    : [...publishedProjects, pureNest];
}
