import { Check, Translate } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { languages, useLanguage, type Preference } from '../i18n'

const options: Preference[] = ['system', 'zh', 'en', 'ja', 'ko']

export function LanguagePicker({ onOpen }: { onOpen: () => void }) {
  const { copy, preference, choose, locale } = useLanguage()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    root.current?.querySelector<HTMLInputElement>('input:checked')?.focus({ preventScroll: true })
    const outside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  function close() {
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  return (
    <div className="language-picker" ref={root} onKeyDown={event => {
      if (open && event.key === 'Escape') close()
    }}>
      <button type="button" ref={trigger} className="icon-btn" aria-expanded={open}
        aria-label={`${copy.language} · ${languages[locale]}`} title={copy.language}
        onClick={() => { if (!open) onOpen(); setOpen(!open) }}>
        <Translate size={22} />
      </button>
      {open && <div className="language-options" role="radiogroup" aria-label={copy.language}>
        {options.map(option => (
          <label key={option} lang={option === 'system' ? undefined : option}>
            <input type="radio" name="language" value={option} checked={option === preference}
              onChange={() => choose(option)} onClick={event => { if (event.detail) close() }}
              onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') close() }} />
            {option === 'system' ? copy.system : languages[option]}
            {option === preference && <Check size={17} weight="bold" />}
          </label>
        ))}
      </div>}
    </div>
  )
}
