import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import ara from '../locales/ara.json';
import fr from '../locales/fr.json';
import ita from '../locales/ita.json';
import deu from '../locales/deu.json';
import hun from '../locales/hun.json';
import esp from '../locales/esp.json'
import * as SecureStore from "expo-secure-store";

export const languages = {    
    en: { translation: en },
    ara: { translation: ara },
    fr: { translation: fr },
    ita: { translation: ita },
    deu: { translation: deu },
    hun: { translation: hun },
    esp: { translation: esp }
}


const languageDetector = {
  type: "languageDetector" as const,
  async: true,
  detect: async (callback: (lng: string) => void) => {
    try {
      const storedLang = await SecureStore.getItemAsync("user-language");
      if (storedLang) {
        console.log("Detected stored language:", storedLang);
        callback(storedLang);
        return;
      }
    } catch (e) {
      console.warn("Failed to load stored language", e);
    }
    callback("en"); // fallback if none stored
  },
  init: () => {},
  cacheUserLanguage: async (lng: string) => {
    try {
      await SecureStore.setItemAsync("user-language", lng);
      console.log("Saved language:", lng);
    } catch (e) {
      console.warn("Failed to save language", e);
    }
  },
};


i18next
  .use(languageDetector) // use custom language detector
  .use(initReactI18next) // bind react-i18next to the instance
  .init({
    lng: 'en', // default language
    fallbackLng: 'ara', // use arabic if detected lng is not available
    resources: languages,
    debug: true,

    interpolation: {
      escapeValue: false, // not needed for react!!
    },

    // react i18next special options (optional)
    // override if needed - omit if ok with defaults
    /*
    react: {
      bindI18n: 'languageChanged',
      bindI18nStore: '',
      transEmptyNodeValue: '',
      transSupportBasicHtmlNodes: true,
      transKeepBasicHtmlNodesFor: ['br', 'strong', 'i'],
      useSuspense: true,
    }
    */
  });


export default i18next;