// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time (it switches to a custom domain once one
// is added). Locally the site falls back to the dev server address.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const profile = {
  name: "John Benedict C. Pantalla",
  initials: "JBP",
  title: "Computer Engineering Student",
  intro:
    "Building intelligent systems at the intersection of software, hardware, and artificial intelligence.",
  school: "FEU Institute of Technology",
  degree: "BS Computer Engineering",
  graduation: "Expected October 2027",
  email: "jbpantalla05@gmail.com",
  github: "https://github.com/jbpantalla",
  linkedin: "https://linkedin.com/in/jbpantalla",
  // Public copy in /public. Replace that file to update it; set to null to hide the button.
  resume: "/John-Benedict-Pantalla-Resume.pdf" as string | null,
  focus: [
    "AI & Machine Learning",
    "Internet of Things",
    "Embedded Systems",
    "Full-Stack Web",
  ],
};

/** The hero's four chips and headline line, in the order they light up. */
export const heroPhrases = ["Embedded Systems", "Software Development", "Internet of Things", "Edge AI & Computer Vision"];

export const navItems = [
  { id: "projects", label: "Projects" },
  { id: "toolkit", label: "Toolkit" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

/** Section markers, named like parts on a board. U1 to U4 are the hero's chips. */
export const refdes = { projects: "U5", toolkit: "RN1", about: "Y1", experience: "K1", credentials: "TP1", contact: "J1" };
