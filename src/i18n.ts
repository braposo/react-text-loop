import { LanguageCode } from "./types";

// Predefined language packs. Extend these as needed.
const LANGUAGE_PACKS: Record<LanguageCode, Record<string, string>> = {
    en: {},
    zh: {},
    es: {},
};

/**
 * Lightweight translation function.
 * Returns the translated string for a given key and language code,
 * or the original key if no translation is available.
 */
export function t(key: string, lang: string): string {
    const pack = LANGUAGE_PACKS[lang as LanguageCode];
    if (pack && Object.prototype.hasOwnProperty.call(pack, key)) {
        return pack[key];
    }
    return key;
}

export { LANGUAGE_PACKS };
