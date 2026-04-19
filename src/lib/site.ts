export const site = {
  name: "Hostile Occupancy",
  tagline: "Independent film production",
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
      description:
        "Feature mockumentary — rival doc crews, articulate ghosts, and a deadpan legal fight over who gets to stay.",
    },
  ] as const,
}
