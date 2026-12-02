import katex from 'katex'
import { useMemo } from 'react'

/** Fórmula KaTeX. `display` para bloque centrado. */
export function M({ children, display = false }) {
  const html = useMemo(
    () => katex.renderToString(String(children), { displayMode: display, throwOnError: false, strict: 'ignore' }),
    [children, display],
  )
  return display
    ? <div className="my-3 text-gray-100" dangerouslySetInnerHTML={{ __html: html }} />
    : <span dangerouslySetInnerHTML={{ __html: html }} />
}

/** Texto con fórmulas en línea entre $...$ */
export function Tex({ children }) {
  const parts = String(children).split(/(\$[^$]+\$)/g)
  return (
    <>
      {parts.map((p, i) => (p.startsWith('$') && p.endsWith('$') && p.length > 1
        ? <M key={i}>{p.slice(1, -1)}</M>
        : <span key={i}>{p}</span>))}
    </>
  )
}
