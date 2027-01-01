import { de } from "./de";
import { en, type Texts } from "./en";

export interface Translation {
  /** Used to format dates, e.g. "de" or "en-GB" */
  language: string;
  texts: Texts;
}

const LANGUAGES: Record<string, Texts> = { de, en };

/** Texts for a Home Assistant language, English when it is not available */
export function getTranslation(language = "en"): Translation {
  const texts = LANGUAGES[language.split("-")[0]];
  return texts ? { language, texts } : { language: "en", texts: en };
}
