import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react'
import en from './en'
import zh from './zh'
import ja from './ja'
import ko from './ko'

export const languages = { zh: '简体中文', en: 'English', ja: '日本語', ko: '한국어' }
export type Locale = keyof typeof languages
export type Preference = Locale | 'system'
const tags = { zh: 'zh-CN', en: 'en', ja: 'ja', ko: 'ko' }
const messages: Record<Locale, typeof en> = { zh, en, ja, ko }
const storageKey = 'snoop-language'

function matchLocale(input?: string | null): Locale {
  const primary = input?.toLowerCase().split(/[-_]/)[0]
  return primary === 'zh' || primary === 'ja' || primary === 'ko' ? primary : 'en'
}

function readPreference(): Preference {
  const requested = new URLSearchParams(window.location.search).get('lang')
  if (requested !== null) return matchLocale(requested)
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved && saved !== 'system') return matchLocale(saved)
  } catch {}
  return 'system'
}

export function useLanguageSettings() {
  const [preference, setPreference] = useState(readPreference)
  const [system, setSystem] = useState(() => matchLocale(navigator.language))
  const locale = preference === 'system' ? system : preference
  const copy = messages[locale]

  useEffect(() => {
    const update = () => setSystem(matchLocale(navigator.language))
    window.addEventListener('languagechange', update)
    return () => window.removeEventListener('languagechange', update)
  }, [])

  useLayoutEffect(() => {
    document.documentElement.lang = tags[locale]
    document.title = copy.metaTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', copy.metaTitle)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', copy.description)
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', locale === 'zh' ? '/share.jpg' : `/share-${locale}.jpg`)
  }, [locale, copy])

  function choose(next: Preference) {
    setPreference(next)
    try { localStorage.setItem(storageKey, next) } catch {}
    const url = new URL(window.location.href)
    if (next === 'system') url.searchParams.delete('lang')
    else url.searchParams.set('lang', next)
    window.history.replaceState(window.history.state, '', url)
  }

  function screenshot(id: string, dark = false) {
    const directory = locale === 'zh' ? '' : locale + '/'
    return `/shots/${directory}${id}${dark && id !== 'annual' ? '-dark' : ''}.webp`
  }

  return { copy, locale, preference, choose, screenshot }
}

export const LanguageContext = createContext<ReturnType<typeof useLanguageSettings> | null>(null)
export function useLanguage() {
  return useContext(LanguageContext)!
}
