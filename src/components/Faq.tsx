import { useLanguage } from '../i18n'
import { useState } from 'react'
import { ArrowUpRight, Plus } from '@phosphor-icons/react'
import { GITHUB_RELEASES } from '../lib/download'

export function Faq() {
  const { copy } = useLanguage()
  const faq = [copy.support, copy.install, copy.duration, copy.tray, copy.storage, copy.seal]
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="faq" className="container faq">
      <div>
        <h2>{copy.faq}</h2>
        <a href="https://github.com/Nerakolox/Snoop/issues" target="_blank" rel="noopener noreferrer">{copy.feedback} <ArrowUpRight size={17} /></a>
      </div>
      <div>
        {faq.map(({ title, body }, index) => (
          <article key={title}>
            <h3>
              <button aria-expanded={open === index} aria-controls={`answer-${index}`}
                onClick={() => setOpen(open === index ? null : index)}>
                {title}<Plus size={21} />
              </button>
            </h3>
            <div id={`answer-${index}`} inert={open !== index} className="faq-answer">
              <div><p>{body.includes('{checksums}') ? <>
                {body.split('{checksums}')[0]}<a href={GITHUB_RELEASES} target="_blank" rel="noopener noreferrer">checksums.txt</a>{body.split('{checksums}')[1]}
              </> : body}</p></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
