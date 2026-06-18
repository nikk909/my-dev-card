import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import zh from './locales/zh.json'
import en from './locales/en.json'

const STORAGE_KEY = 'portfolio-lang'

const savedLang = localStorage.getItem(STORAGE_KEY)
const defaultLang = savedLang === 'en' || savedLang === 'zh' ? savedLang : 'zh'

i18n.use(initReactI18next).init({
  resources: {
    zh: { translation: zh },
    en: { translation: en },
  },
  lng: defaultLang,
  fallbackLng: 'zh',
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', (lng) => {
  localStorage.setItem(STORAGE_KEY, lng)
  document.documentElement.lang = lng === 'zh' ? 'zh-CN' : 'en'
})

document.documentElement.lang = defaultLang === 'zh' ? 'zh-CN' : 'en'

export default i18n
