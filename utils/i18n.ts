import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import ara from '../locales/ara.json';

export const languages = {    
    en: { translation: en },
    ara: { translation: ara },
}


i18next.use(initReactI18next) // bind react-i18next to the instance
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