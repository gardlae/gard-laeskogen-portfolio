import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  name: "Gard Laeskogen",
  // Matches the CV of 2026-11-18. The previous address was gard@sundvolden.no.
  email: "gardlae@berkeley.edu",
  linkedin: "https://www.linkedin.com/in/gard-laeskogen",
  github: "https://github.com/gardlae",
  yCombinator: "https://www.startupschool.org/cofounder-matching",
  location: "California, USA",
  headline: "Visiting graduate student at UC Berkeley · MSc Cybernetics and Robotics, NTNU",
  portrait: { src: "/media/gard-laeskogen-portrait.jpg", alt: "Gard Laeskogen" },
  roles: [
    "Visiting graduate student, UC Berkeley",
    "MSc Cybernetics and Robotics, NTNU",
  ],
  canonicalUrl: "https://www.gardlaeskogen.com",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "https://cal.com/gard-laeskogen-s4byyh/quick-chat",
};

// Homepage introduction, under the contact links. Shortened at the user's request (2026-11-28); facts follow the CV of 2026-11-18.
export const intro: string[] = [
  "I'm a visiting graduate student at UC Berkeley, researching learned world models for drone control. My question: how much does the small computer a drone carries decide how well it flies? At home I study Cybernetics and Robotics at NTNU.",
  "Before Berkeley I co-founded a UAV unit in the Norwegian Armed Forces and coordinated its R&D branch. I have built or modified more than 20 drone configurations. This summer I wrote computer-vision software for a counter-UAS startup in the UK.",
  "I still race: I won the Berkeley Trail Adventure 50 km in August 2026 and my class at the Trondheim Marathon. I grew up working in my family's hotel, Sundvolden.",
];

export const recruiterOverview = {
  focus: "Cybernetics / UAV systems / leadership",
  summary:
    "I combine engineering work with practical execution, leadership, and experience from operational environments.",
  proof: [
    { value: "20+", label: "UAV configurations built or modified" },
    { value: "5+", label: "Leadership roles across engineering and organisations" },
    { value: "Startup", label: "Computer vision internship experience" },
  ],
};
