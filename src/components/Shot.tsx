/** 双主题截图：跟随 html[data-theme]，与手动开关联动 */
export function Shot({ name, alt, eager = false }: { name: string; alt: string; eager?: boolean }) {
  const loading = eager ? 'eager' : 'lazy'
  return (
    <>
      <img
        className="shot-light"
        src={`/shots/${name}-light.png`}
        alt={alt}
        width={1231}
        height={903}
        loading={loading}
        decoding="async"
      />
      <img
        className="shot-dark"
        src={`/shots/${name}-dark.png`}
        alt=""
        aria-hidden="true"
        width={1231}
        height={903}
        loading={loading}
        decoding="async"
      />
    </>
  )
}
