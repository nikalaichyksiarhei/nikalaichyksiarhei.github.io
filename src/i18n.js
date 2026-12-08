import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import ru from './locales/ru.json'

export const SITE_LANG_KEY = 'site_lang'

export function resolveInitialLocale() {
  try {
    const params = new URLSearchParams(window.location.search)
    const q = params.get('lang')
    if (q === 'en' || q === 'ru') {
      localStorage.setItem(SITE_LANG_KEY, q)
      return q
    }
    const saved = localStorage.getItem(SITE_LANG_KEY)
    if (saved === 'en' || saved === 'ru') {
      return saved
    }
  } catch (_) {}
  return 'en'
}

export function saveLocale(lang) {
  const normalized = lang === 'ru' ? 'ru' : 'en'
  try {
    localStorage.setItem(SITE_LANG_KEY, normalized)
  } catch (_) {}
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalized
  }
  return normalized
}

const initialLocale = resolveInitialLocale()
if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLocale
}

const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: 'en',
  messages: {
    en,
    ru
  }
})

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === SITE_LANG_KEY && (event.newValue === 'en' || event.newValue === 'ru')) {
      i18n.global.locale.value = event.newValue
      document.documentElement.lang = event.newValue
    }
  })
}

export default i18n
