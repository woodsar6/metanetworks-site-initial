/**
 * Edit the links and paths below to customize the site (and add more if necessary!)
 */

export const siteConfig = {
  projectName: "Metanetworks",
  labName: "MSU SPaCE Lab",
  university: "Michigan State University",

  /**
   * TODO: PASTE YOUR MAIN SPaCE LAB WEBSITE URL HERE
   * Example: "https://spacelab.msu.edu" (or your lab's full homepage URL)
   */
  mainLabUrl: "https://www.communityecologylab.com/",
  mainLabLabel: "MSU SPaCE Lab",

  /**
   * TODO: PASTE YOUR GITHUB REPOSITORY URL HERE
   */
  githubRepoUrl: "https://github.com/your-org/metanetworks",

  /**
   * TODO: PASTE YOUR LIVE CSV PATH OR RAW GITHUB URL HERE
   * Expected CSV columns (privacy-safe):
   *   common_name, scientific_name, date_added, interaction_count
   *
   * Default reads from `public/data/interactions.csv`.
   * You can swap this for a GitHub raw URL like:
   *   "https://raw.githubusercontent.com/<org>/<repo>/main/data/interactions.csv"
   */
  liveDataCsvUrl: `${import.meta.env.BASE_URL}data/interactions.csv`, 

  /**
   * Optional summary JSON for overall total data points when the CSV only holds
   * recent highlights. Leave as-is or point to your repo's summary JSON.
   */
  summaryStatsJsonUrl: `${import.meta.env.BASE_URL}data/stats.json`,

  /**
   * TODO: INSERT INTERACTION WEB IMAGE HERE
   * Drop your image file into `public/images/interaction-web.png` and set:
   *   heroWebImage: `${import.meta.env.BASE_URL}images/interaction-web.png`
   * When set to `null`, the interactive built-in species interaction web renders.
   */
  heroWebImage: null as string | null,
  heroWebCaption: "Sample ecological interaction web — swap in your own diagram in siteConfig.ts",
};
