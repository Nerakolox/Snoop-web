import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { QrCode } from '@phosphor-icons/react'
import avatarSrc from '../assets/Snoop_qq_avatar.png'
import qrSrc from '../assets/Snoop_qq_qr.png'

const QQ_GROUP = {
  name: 'Snoop的猫(Bug)窝',
  url: 'https://qm.qq.com/q/PmKmgf3aQC',
  avatar: avatarSrc,
  qr: qrSrc,
}

const GAP = 10
const EDGE = 12

export function QqGroup() {
  const [open, setOpen] = useState(false)
  const [qrMissing, setQrMissing] = useState(false)
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const popRef = useRef<HTMLDivElement>(null)

  // 弹窗挂到 body，用 fixed 定位：既不受首屏容器裁切，也不会被下一区块盖住
  const place = useCallback(() => {
    const tr = triggerRef.current?.getBoundingClientRect()
    const pop = popRef.current
    if (!tr || !pop) return
    const { width: pw, height: ph } = pop.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight

    let top = tr.bottom + GAP
    if (top + ph > vh - EDGE) {
      const above = tr.top - GAP - ph
      top = above >= EDGE ? above : Math.max(EDGE, vh - ph - EDGE)
    }
    const left = Math.min(Math.max(EDGE, tr.left), Math.max(EDGE, vw - pw - EDGE))
    setPos({ top, left })
  }, [])

  useLayoutEffect(() => {
    if (!open) {
      setPos(null)
      return
    }
    place()
    const onMove = () => place()
    window.addEventListener('resize', onMove)
    window.addEventListener('scroll', onMove, true)
    return () => {
      window.removeEventListener('resize', onMove)
      window.removeEventListener('scroll', onMove, true)
    }
  }, [open, place])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (!triggerRef.current?.contains(t) && !popRef.current?.contains(t)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <button
        ref={triggerRef}
        className="qq-trigger"
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((v) => !v)}
      >
        <QrCode size={17} weight="duotone" aria-hidden="true" />
        加入 QQ 群
      </button>

      {open &&
        createPortal(
          <div
            ref={popRef}
            className="qq-pop"
            role="dialog"
            aria-label={`${QQ_GROUP.name} QQ 群`}
            style={{
              top: pos?.top ?? 0,
              left: pos?.left ?? 0,
              visibility: pos ? 'visible' : 'hidden',
            }}
          >
            <div className="qq-head">
              <img className="qq-avatar" src={QQ_GROUP.avatar} alt="" width={32} height={32} />
              <span className="qq-name">{QQ_GROUP.name}</span>
            </div>
            <div className="qq-qr">
              {qrMissing ? (
                <span className="qq-qr-empty">二维码加载失败</span>
              ) : (
                <img
                  src={QQ_GROUP.qr}
                  alt={`${QQ_GROUP.name} 群二维码`}
                  width={400}
                  height={400}
                  onError={() => setQrMissing(true)}
                />
              )}
            </div>
            <a className="qq-link" href={QQ_GROUP.url} target="_blank" rel="noopener noreferrer">
              点击链接加入群聊 →
            </a>
          </div>,
          document.body,
        )}
    </>
  )
}
