import { LanguageCode } from "./types";

// Predefined (empty) language packs. Library users can enrich these as needed.
export const DEFAULT_TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
    en: {},
    zh: {},
    es: {},
};

// Lightweight translation function: returns the translated string if available,
// otherwise falls back to the provided key.
export function t(key: string, lang: string): string {
    const code = lang as LanguageCode;
    const pack = DEFAULT_TRANSLATIONS[code];
    if (pack && Object.prototype.hasOwnProperty.call(pack, key)) {
        return pack[key];
    }
    return key;
}
