export const ACADEMY_PORTAL_URL = "https://academy.goliathresearch.com";
export const ACADEMY_NOTICE_PATH = "/academy/#avocational-notice";
export const AVOCATIONAL_STATUTE_CITATION = "§ 1005.02(3) & § 1005.06(1)(d), F.S.";
export const AVOCATIONAL_CHIP = "Avocational · Personal Enrichment (§ 1005.02(3), F.S.)";
export const AVOCATIONAL_STATUTORY_STATEMENT =
  "This program is not designed or intended to qualify its participants and graduates for employment. It is intended solely for the avocation, personal enrichment, and enjoyment of its participants.";
export const AVOCATIONAL_SHORT_NOTICE =
  "Avocational, non-credit courses for personal enrichment only—not designed or intended to qualify participants or graduates for employment (§ 1005.02(3), F.S.).";

export function isAvocationalAcknowledged(acknowledged: boolean): boolean {
  return acknowledged === true;
}

export function resolveAcademyPortalHref(acknowledged: boolean): string | null {
  return isAvocationalAcknowledged(acknowledged) ? ACADEMY_PORTAL_URL : null;
}
