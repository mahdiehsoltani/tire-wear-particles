export interface ScientificReference {
  number: string;
  authorsAndYear: string;
  title: string;
  publication?: string;
  doiUrl: string;
}

export const TWP_REFERENCES: ScientificReference[] = [
  {
    number: "01",
    authorsAndYear: "Baensch-Baltruschat, B., et al. (2020).",
    title:
      "Tyre and road wear particles (TRWP) – A review of generation, properties, emissions, human health risk, ecotoxicity, and fate in the environment.",
    publication: "Science of the Total Environment, 733, 137823.",
    doiUrl: "https://doi.org/10.1016/j.scitotenv.2020.137823",
  },
  {
    number: "02",
    authorsAndYear: "Baensch-Baltruschat, B., et al. (2021).",
    title:
      "Tyre and road wear particles – A calculation of generation, transport and release to water and soil with special regard to German roads.",
    publication: "Science of the Total Environment, 752, 141939.",
    doiUrl: "https://doi.org/10.1016/j.scitotenv.2020.141939",
  },
  {
    number: "03",
    authorsAndYear: "Wagner, S., Klöckner, P., & Reemtsma, T. (2022).",
    title:
      "Aging of tire and road wear particles in terrestrial and freshwater environments – A review on processes, testing, analysis and impact.",
    publication: "Chemosphere, 288, 132467.",
    doiUrl: "https://doi.org/10.1016/j.chemosphere.2021.132467",
  },
  {
    number: "04",
    authorsAndYear: "Weyrauch, S., et al. (2025).",
    title:
      "Environmental aging of tire and road wear particles and tire additives: A long-term field study.",
    doiUrl: "https://doi.org/10.1039/D5EM00444F",
  },
];