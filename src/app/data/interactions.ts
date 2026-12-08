/*
 * Edit descriptions, examples, or external "Go deeper" links below anytime.
 */

export type InteractionType = {
  id: string;
  name: string;
  effect: string;
  effectLabel: string;
  summary: string;
  exampleSpecies: string;
  exampleStory: string;
  learnMoreLabel: string;
  learnMoreUrl: string;
};

export const interactionTypes: InteractionType[] = [
  {
    /*works!*/
    id: "mutualism",
    name: "Mutualism",
    effect: "+ / +",
    effectLabel: "Both species benefit",
    summary:
      "A cooperative partnership where each organism gains food, shelter, dispersal, or defense from the other.",
    exampleSpecies: "Ruby-throated Hummingbird & Native Wildflowers",
    exampleStory:
      "Hummingbirds drink energy-rich nectar while transferring pollen from flower to flower across meadows and forest edges.",
    learnMoreLabel: "National Geographic: Symbiosis & Mutualism",
    learnMoreUrl:
      "https://education.nationalgeographic.org/resource/symbiosis-art-living-together/",
  },
  {
    /*not found!*/
    id: "commensalism",
    name: "Commensalism",
    effect: "+ / 0",
    effectLabel: "One benefits, one unaffected",
    summary:
      "One species gets a boost—like a ride, a perch, or leftover food—while the other species experiences little to no measurable cost or gain.",
    exampleSpecies: "Songbirds & Mature Oak Trees",
    exampleStory:
      "Small songbirds weave sheltered nests high in oak branches without helping or harming the tree itself.",
    learnMoreLabel: "National Geographic: Commensalism",
    learnMoreUrl: "https://education.nationalgeographic.org/resource/commensalism/",
  },
  {
    /*not found!*/
    id: "parasitism",
    name: "Parasitism",
    effect: "+ / −",
    effectLabel: "One benefits at the other’s expense",
    summary:
      "A parasite draws nutrients, shelter, or parental care from a host species, lowering the host’s fitness without usually killing it immediately.",
    exampleSpecies: "Brown-headed Cowbird & Host Songbirds",
    exampleStory:
      "Cowbirds lay their eggs in other birds’ nests, outsourcing chick-rearing while the host parents raise the cowbird young.",
    learnMoreLabel: "National Geographic: Parasitism",
    learnMoreUrl: "https://education.nationalgeographic.org/resource/parasitism/",
  },
  {
    /*just added new link*/
    id: "mobbing",
    name: "Mobbing",
    effect: "Defense",
    effectLabel: "Group defense against a predator",
    summary:
      "Prey species—often joining forces across multiple species—call loudly, swoop, and harass a perched predator until it leaves the territory.",
    exampleSpecies: "Red-winged Blackbirds & Great Horned Owl",
    exampleStory:
      "Blackbirds and chickadees rally together with alarm calls to chase a resting owl away from active nesting areas.",
    learnMoreLabel: "Cornell Lab: Why Birds Mob Predators",
    learnMoreUrl: "https://www.audubon.org/news/mobbing-when-smaller-birds-join-forces-fend-larger-birds/",
  },
  {
    /*New link?*/
    id: "predation",
    name: "Predation",
    effect: "+ / −",
    effectLabel: "Predator consumes prey",
    summary:
      "One organism hunts and eats another, shaping population sizes, movement corridors, and how energy flows up a food web.",
    exampleSpecies: "Red-tailed Hawk & Meadow Vole",
    exampleStory:
      "Raptors scan open fields for small mammals, keeping herbivore numbers balanced across grasslands.",
    learnMoreLabel: "National Geographic: Predation & Food Webs",
    learnMoreUrl: "https://bio.libretexts.org/Courses/CT_State_Northwestern/General_Ecology_Ecology/Chapter_16%3A_Antagonistic_Interactions/16.1%3A_Predation/",
  },
  {
    /*NOT FOUND!*/
    id: "competition",
    name: "Competition",
    effect: "− / −",
    effectLabel: "Shared limited resource",
    summary:
      "Two species rely on the same limited food, nesting space, or territory, pushing each other to adapt, specialize, or shift ranges.",
    exampleSpecies: "Eastern Gray Squirrel & Blue Jay",
    exampleStory:
      "Both harvest and cache autumn acorns, competing for winter food stores while inadvertently planting future oak trees.",
    learnMoreLabel: "National Geographic: Ecological Competition",
    learnMoreUrl: "https://www.nature.com/scitable/knowledge/library/species-interactions-and-competition-102131429/",
  },
];
