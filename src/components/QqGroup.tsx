import { useLanguage } from '../i18n'
import { useRef, useState } from 'react'
import { ArrowUpRight, QrCode, X } from '@phosphor-icons/react'
import avatarSrc from '../assets/Snoop_qq_avatar.png'
import qrSrc from '../assets/Snoop_qq_qr.png'

export function QqGroup() {
  const { copy } = useLanguage()
  const dialog = useRef<HTMLDialogElement>(null)
  const [qrMissing, setQrMissing] = useState(false)

  return (
    <>
      <button className="qq-trigger" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <QrCode size={19} weight="bold" aria-hidden="true" />
        {copy.join}
      </button>
      <dialog className="qq-pop" ref={dialog} aria-labelledby="qq-name"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <div className="qq-box">
          <div className="qq-head">
            <img className="qq-avatar" src={avatarSrc} alt="" width={32} height={32} />
            <span id="qq-name">{copy.group}</span>
            <button type="button" className="icon-btn" aria-label={copy.closeGroup} onClick={() => dialog.current?.close()}><X size={19} /></button>
          </div>
          <div className="qq-qr">
            {qrMissing ? <span>{copy.qrError}</span> : (
              <img src={qrSrc} alt={copy.qrAlt} width={400} height={400} onError={() => setQrMissing(true)} />
            )}
          </div>
          <a className="qq-link" href="https://qm.qq.com/q/PmKmgf3aQC" target="_blank" rel="noopener noreferrer">
            {copy.joinLink} <ArrowUpRight size={16} />
          </a>
        </div>
      </dialog>
    </>
  )
}
