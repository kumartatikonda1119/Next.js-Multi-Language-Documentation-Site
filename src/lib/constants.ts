export const SUPPORTED_LOCALES = ["en", "es", "fr", "de"] as const;
export const SUPPORTED_VERSIONS = ["v1", "v2", "v3"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];
export type Version = (typeof SUPPORTED_VERSIONS)[number];

export const DEFAULT_LOCALE: Locale = "en";
