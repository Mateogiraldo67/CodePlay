import { GHTLanguage } from "./GHTLanguage.js";
import { es } from "./dictionaries/es.js";
import { en } from "./dictionaries/en.js";

export const ghtI18n = new GHTLanguage({
  defaultLanguage: "en",
  dictionaries: { es, en },
});

export const t = (key, language) => ghtI18n.t(key, language);
