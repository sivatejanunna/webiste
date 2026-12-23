export const portfolioPageTitles = {
  about: "About Sivateja Nunna",
  experience: "Experience | Sivateja Nunna",
  projects: "Projects | Sivateja Nunna",
  skills: "Skills | Sivateja Nunna",
  contact: "Contact | Sivateja Nunna",
} as const;

export type PortfolioPageId = keyof typeof portfolioPageTitles;

export function isPortfolioPageId(section: string): section is PortfolioPageId {
  return Object.prototype.hasOwnProperty.call(portfolioPageTitles, section);
}

export function getPortfolioPageTitle(section?: string) {
  return section && isPortfolioPageId(section)
    ? portfolioPageTitles[section]
    : portfolioPageTitles.about;
}
