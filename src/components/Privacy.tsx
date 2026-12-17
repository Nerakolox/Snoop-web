import { useLanguage } from '../i18n'
import { useState } from 'react'
import { ArrowsOut } from '@phosphor-icons/react'
import { Station } from './Station'
import { Viewer } from './Viewer'

export function Privacy({ dark }: { dark: boolean }) {
  const { copy, screenshot } = useLanguage()
  const choices = [copy.local, copy.pause, copy.optional]
  const [choice, setChoice] = useState(0)
  const [preview, setPreview] = useState(false)
  return (
    <section className="privacy container" id="privacy" data-reveal>
      <div>
        <h2>{copy.privacyTitle}<em>{copy.privacyEnd}</em></h2>
        <div role="group" aria-label={copy.privacyLabel} className="privacy-choices">
          {choices.map(({ name }, index) => (
            <button type="button" key={name} onClick={() => setChoice(index)} aria-pressed={choice === index}>{name}</button>
          ))}
        </div>
        <div className="privacy-detail" aria-live="polite">
          <p key={choice}>{choices[choice].body}</p>
          {choice === 2 && <button type="button" className="boundary-preview" onClick={() => setPreview(true)}>
            {copy.sendPreview} <ArrowsOut size={17} />
          </button>}
        </div>
      </div>
      <div className="radio" data-choice={choice}><Station /></div>
      {preview && <Viewer title={copy.boundary} src={screenshot('boundary', dark)}
        onClose={() => setPreview(false)} />}
    </section>
  )
}
