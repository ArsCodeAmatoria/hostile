export const site = {
  name: "Hostile Occupancy",
  tagline: "Independent film production",
  /** Parent production company (footer copyright, etc.). */
  productionCompanyUrl: "https://1000cuts.vercel.app/",
  email: "1000cutsfilms@gmail.com",
  location: "British Columbia, Canada",
  person: {
    name: "Leigh Akin",
    roles: ["Producer", "Director", "Writer"],
  },
  /** Primary screenplay surfaced in nav and on the home page. */
  screenplays: [
    {
      title: "Hostile Occupancy",
      href: "/scripts/hostile-occupancy",
      /** Built by `npm run build:pdf` → `public/pdf/Hostile-Occupancy.pdf`. */
      pdfHref: "/pdf/Hostile-Occupancy.pdf",
      description:
        "Feature mockumentary — rival doc crews, articulate ghosts, and a deadpan legal fight over who gets to stay.",
    },
  ] as const,
}
