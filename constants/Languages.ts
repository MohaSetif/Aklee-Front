export type LanguageKey = "ara" | "fr" | "en" | "esp" | "ita" | "deu" | "hun";

interface Language {
  name: string;
}

type Languages = Record<LanguageKey, Language>;

export const languages: Languages = {
  ara: {
    name: "العربية",
  },
  fr: {
    name: "Français",
  },
  en: {
    name: "English",
  },
  esp: {
    name: "Español",
  },
  ita: {
    name: "Italiano",
  },
  deu: {
    name: "Deutsch",
  },
  hun: {
    name: "Magyar",
  },
};
