/**
 * Identité légale affichée dans les mentions légales.
 * Un champ laissé à `null` n'apparaît pas sur la page : à compléter avec les vraies informations.
 */
export const LEGAL_ENTITY: {
  name: string;
  legalForm: string | null;
  registrationNumber: string | null;
  publicationDirector: string | null;
  address: string;
  email: string;
  phone: string;
} = {
  name: "Ynuka Labs",
  legalForm: null, // ex. « Association sans but lucratif », « SARL »
  registrationNumber: null, // ex. RCCM, identification nationale, numéro d'impôt
  publicationDirector: null, // nom de la personne responsable du site
  address: "Goma, Nord-Kivu, République démocratique du Congo",
  email: "contact@ynukalabs.com",
  phone: "+243 974 973 061",
};

/** Date de la dernière modification des deux pages (AAAA-MM-JJ). */
export const LEGAL_UPDATED_AT = "2026-12-27";
