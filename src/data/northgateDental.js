// Source-managed showcase; a published CMS record with this slug takes priority.
export const northgateDental = {
  id: "case-study-northgate-dental-studio",
  slug: "northgate-dental-studio",
  title: "Northgate Dental Studio — Dental Clinic Demo",
  category: "Dental Clinic Website / Demo Concept",
  short_description:
    "Sample demo website for a dental clinic: treatments, online appointment request form, opening hours and FAQ. Demo concept, not a real client.",
  description:
    "Northgate Dental Studio is a sample demo website built to show what a modern dental clinic website can look like. It is a demo concept, not a real client project; the clinic name, hours and contact details are placeholders that would be replaced with a real clinic's information in a live version. Features include a treatments section, an online appointment request form (name, WhatsApp number, treatment and preferred time), opening hours, an FAQ section and a fully responsive mobile-first layout. Built with plain HTML, CSS and JavaScript and deployed on Vercel.",
  technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
  live_url: "https://northgate-dental-studio.vercel.app/",
  github_url: "https://github.com/awaljanhematyar/northgate-dental-studio",
  cover_url: null,
  featured: false,
  published: true,
};

export function includeNorthgateDental(projects = []) {
  const publishedProjects = Array.isArray(projects) ? projects : [];
  return publishedProjects.some((project) => project.slug === northgateDental.slug)
    ? publishedProjects
    : [...publishedProjects, northgateDental];
}
