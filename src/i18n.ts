// Simple i18n helper. Add languages in /locales/*.json and register here.

import en from "./locales/en.json";
import ja from "./locales/ja.json";

type LocaleMap = {
  [key: string]: Record<string, string>;
};

const LOCALES: LocaleMap = {
  en,
  ja
};

export type Lang = keyof typeof LOCALES;

export function t(lang: Lang, key: string): string {
  const dict = LOCALES[lang] || LOCALES["en"];
  return dict[key] ?? key;
}