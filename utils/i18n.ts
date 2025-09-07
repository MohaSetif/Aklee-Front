import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import ara from '../locales/ara.json';
import fr from '../locales/fr.json';
import ita from '../locales/ita.json';
import deu from '../locales/deu.json';
import hun from '../locales/hun.json';
import esp from '../locales/esp.json'

export const languages = {    
    en: { translation: en },
    ara: { translation: ara },
    fr: { translation: fr },
    ita: { translation: ita },
    deu: { translation: deu },
    hun: { translation: hun },
    esp: { translation: esp }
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