export const ACADEMY_PORTAL_URL = "https://academy.goliathresearch.com";
export const ACADEMY_ELIGIBILITY_PATH = "/academy/#enrollment-eligibility";
export const FLORIDA_STATUTE_CITATION = "Chapter 1005, F.S.";
export const FLORIDA_RESTRICTION_CHIP = "Not available in Florida (Ch. 1005, F.S.)";
export const FLORIDA_RESTRICTION_SHORT =
  "Goliath Research Academy courses are not available to Florida residents or students physically located in Florida (Chapter 1005, F.S.).";
export const FLORIDA_RESTRICTION_NOTICE =
  "To comply with Chapter 1005, Florida Statutes (F.S.), Goliath Research Academy courses, assessments, and institutional course delivery are not offered or available to residents of Florida or students physically located in Florida. Goliath Research Inc.'s open-source software, technical tools, and non-course R&D services remain available without this restriction.";

export type AcademyLocationChoice = "unset" | "non-florida" | "florida";

export function isEligibleForAcademy(choice: AcademyLocationChoice): boolean {
  return choice === "non-florida";
}

export function resolveAcademyPortalHref(choice: AcademyLocationChoice): string | null {
  return isEligibleForAcademy(choice) ? ACADEMY_PORTAL_URL : null;
}
