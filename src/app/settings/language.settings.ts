import { QUECHUA_LANGUAGE_ID, QUECHUA_LANGUAGE_NAME, SPANISH_LANGUAGE_ID, SPANISH_LANGUAGE_NAME } from "../constants/language.constants";

export type AppLanguage = typeof SPANISH_LANGUAGE_ID | typeof QUECHUA_LANGUAGE_ID;
export const SUPPORTED_LANGUAGES_ID: AppLanguage[] = [SPANISH_LANGUAGE_ID, QUECHUA_LANGUAGE_ID];

export const LANGUAGE_NAMES: {[key in AppLanguage]: string} = {
  es: SPANISH_LANGUAGE_NAME,
  qu: QUECHUA_LANGUAGE_NAME
};
