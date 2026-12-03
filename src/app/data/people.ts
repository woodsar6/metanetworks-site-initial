/**
 * Structure: 1 PI, 3 Postdocs, 2 Graduate Students in the interactive web,
 * plus all Undergraduate Researchers in the credit roll sidebar.
 * Swap names, roles, bios, and photo URLs below anytime-easy insert fr.
 */

export type TeamRole = "pi" | "postdoc" | "grad";

export type TeamNode = {
  id: string;
  name: string;
  roleTitle: string;
  roleGroup: TeamRole;
  focus: string;
  bio: string;
  image: string;
  /** Coordinates on the 720 x 470 interaction web canvas */
  x: number;
  y: number;
};

export type TeamEdge = {
  from: string;
  to: string;
  label: string;
};

export type UndergradMember = {
  name: string;
  contribution: string;
  term: string;
};

/**
 * randomly populated trough quarto gisting-see if they like the UI and THEN change
 */

export const teamNodes: TeamNode[] = [
  {
    id: "pi",
    name: "Dr. [PI Name]",
    roleTitle: "Principal Investigator · SPaCE Lab",
    roleGroup: "pi",
    focus: "Spatial & community ecology, macro-scale metanetworks",
    bio: "Leads the SPaCE Lab at Michigan State University, connecting spatial ecology, biodiversity synthesis, and species interaction networks across scales.",
    image:
      "https://images.unsplash.com/photo-1792377880270-2b8178173003?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=700",
    x: 360,
    y: 230,
  },
  {
    id: "postdoc-1",
    name: "Dr. Elena Morales",
    roleTitle: "Postdoctoral Researcher",
    roleGroup: "postdoc",
    focus: "Network structure & cross-continental synthesis",
    bio: "Analyzes how species interaction webs shift across climate gradients and coordinates data standards across collaborators.",
    image:
      "https://images.unsplash.com/photo-1589138347609-43352738c10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=700",
    x: 155,
    y: 120,
  },
  {
    id: "postdoc-2",
    name: "Dr. Marcus Osei",
    roleTitle: "Postdoctoral Researcher",
    roleGroup: "postdoc",
    focus: "Statistical modeling & interaction prediction",
    bio: "Builds quantitative models to infer missing links in ecological networks and quantify uncertainty in open interaction datasets.",
    image:
      "https://images.unsplash.com/photo-1610450377974-65ede8936122?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=700",
    x: 565,
    y: 118,
  },
  {
    id: "postdoc-3",
    name: "Dr. Hannah Park",
    roleTitle: "Postdoctoral Researcher",
    roleGroup: "postdoc",
    focus: "Trait ecology & biodiversity databases",
    bio: "Links organism traits with documented ecological interactions to understand why certain species become network hubs.",
    image:
      "https://images.unsplash.com/photo-1752110382999-15e510962691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=700",
    x: 360,
    y: 72,
  },
  {
    id: "grad-1",
    name: "Jordan Avery",
    roleTitle: "Graduate Student",
    roleGroup: "grad",
    focus: "Avian interactions, mobbing & science outreach",
    bio: "Studies behavioral interactions in bird communities, mentors undergraduate taggers, and translates metanetwork science for public audiences.",
    image:
      "https://images.unsplash.com/photo-1630161647092-67d80215f272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=700",
    x: 185,
    y: 368,
  },
  {
    id: "grad-2",
    name: "Samira Patel",
    roleTitle: "Graduate Student",
    roleGroup: "grad",
    focus: "Plant–pollinator webs & spatial turnover",
    bio: "Investigates how habitat fragmentation rewires plant–animal mutualisms and leads undergraduate literature curation workflows.",
    image:
      "https://images.unsplash.com/photo-1610079874731-5103e6157648?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=85&w=700",
    x: 535,
    y: 368,
  },
];

/**
 * populated, check with the real poeple on if they want to personally change anything
 * or just have me go crazy
 */
export const teamEdges: TeamEdge[] = [
  { from: "pi", to: "postdoc-1", label: "Mutualism · Lab direction & synthesis" },
  { from: "pi", to: "postdoc-2", label: "Mutualism · Quantitative modeling" },
  { from: "pi", to: "postdoc-3", label: "Mutualism · Trait integration" },
  { from: "pi", to: "grad-1", label: "Mentorship · Advising & field design" },
  { from: "pi", to: "grad-2", label: "Mentorship · Advising & network theory" },
  { from: "postdoc-1", to: "postdoc-3", label: "Co-authorship · Data harmonization" },
  { from: "postdoc-2", to: "postdoc-3", label: "Data flow · Trait-model pipeline" },
  { from: "postdoc-1", to: "grad-1", label: "Collaboration · Dataset curation" },
  { from: "postdoc-2", to: "grad-2", label: "Collaboration · Spatial code review" },
  { from: "grad-1", to: "grad-2", label: "Symbiosis · Coffee, stats & undergrad mentoring" },
];

/**
 * Replace with your real undergraduate researcher roster
 */
export const undergradRoster: UndergradMember[] = [
  { name: "Maya Lin", contribution: "Species interaction tagging", term: "2024–2025" },
  { name: "Caleb Novak", contribution: "Taxonomy & synonym QA", term: "2024–2025" },
  { name: "Tessa Kowalski", contribution: "Literature extraction", term: "2024–2025" },
  { name: "Devon Brooks", contribution: "CSV cleaning & R scripts", term: "2024–2025" },
  { name: "Priya Nair", contribution: "Pollinator web coding", term: "2024–2025" },
  { name: "Noah Alvarez", contribution: "Avian mobbing records", term: "2023–2025" },
  { name: "Chloe Bennett", contribution: "Parasitism record review", term: "2024–2025" },
  { name: "Liam Gallagher", contribution: "Data visualization & QA", term: "2024–2025" },
  { name: "Aaliyah Foster", contribution: "Science communication", term: "2024–2025" },
  { name: "Ethan Choi", contribution: "Database verification", term: "2023–2024" },
  { name: "Grace Whitman", contribution: "Mammal interaction logs", term: "2023–2025" },
  { name: "Owen Ramirez", contribution: "Literature search & tagging", term: "2024–2025" },
];
