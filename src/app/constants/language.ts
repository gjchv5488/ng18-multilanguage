// Definimos el tipo restringido AppLanguage que solo puede ser 'es' o 'qu'
export type AppLanguage = 'es' | 'qu';

// Arreglo constante con los idiomas permitidos en la app
export const SUPPORTED_LANGUAGES_ID: AppLanguage[] = ['es', 'qu'];

// Objeto que asocia cada idioma con su nombre legible
export const LANGUAGE_NAMES: Record<AppLanguage, string> = {
  es: 'Español',
  qu: 'Quechua'
};

// ID de idioma por defecto
export const DEFAULT_LANGUAGE_ID: string = 'es';

// Nombre de idioma por defecto
export const DEFAULT_LANGUAGE_NAME: string = 'Español';
