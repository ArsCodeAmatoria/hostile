export const locales = ["en", "fr"] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "en"

export const LOCALE_COOKIE = "atc_locale"

/** Set by middleware from the URL segment so the root layout can render `<html lang>`. */
export const LOCALE_REQUEST_HEADER = "x-atc-locale"

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "fr"
}
