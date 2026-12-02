import { useState } from 'react'

const KW = new Set(['theorem', 'lemma', 'def', 'abbrev', 'example', 'import', 'open', 'namespace', 'end', 'variable',
  'by', 'fun', 'have', 'show', 'exact', 'intro', 'Prop', 'Type', 'where', 'instance', 'noncomputable', 'sorry', 'rfl', 'at', 'with', 'match'])
const TY = new Set(['ℂ', 'ℕ', 'ℝ', 'ℤ', 'riemannZeta', 'RiemannHypothesis', 'DirichletCharacter', 'NeZero', 'Complex',
  'RiemannZetaZerosOnLine', 'DirichletLNonvanishingRightOfHalf', 'DirichletLZerosOnLine', 'LFunction', 'Real'])

function highlightLine(line, key) {
  const ci = line.indexOf('--')
  const code = ci >= 0 ? line.slice(0, ci) : line
  const comment = ci >= 0 ? line.slice(ci) : ''
  const tokens = code.split(/(\s+|[()[\]{},:]|[∀∃→↔¬≠≤<>=∧∨·•π⁻¹])/u).filter((t) => t !== '')
  return (
    <span key={key}>
      {tokens.map((t, i) => {
        const bare = t.replace(/^.*\./, '')
        if (KW.has(t)) return <span key={i} className="tok-kw">{t}</span>
        if (TY.has(t) || TY.has(bare)) return <span key={i} className="tok-ty">{t}</span>
        if (/^[∀∃→↔¬≠≤<>=∧∨·π]$/u.test(t)) return <span key={i} className="tok-sym">{t}</span>
        return <span key={i}>{t}</span>
      })}
      {comment && <span className="tok-cm">{comment}</span>}
      {'\n'}
    </span>
  )
}

export default function LeanCode({ code, title }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* sin portapapeles */ }
  }
  return (
    <div className="overflow-hidden rounded-xl border border-portal/30 bg-[#050a14]">
      <div className="flex items-center justify-between border-b border-white/10 bg-black/50 px-4 py-2 font-mono text-xs">
        <span className="text-gray-400"><span className="text-portal">●</span> {title}</span>
        <button type="button" onClick={copy} className="rounded border border-white/15 px-2 py-0.5 text-gray-300 hover:border-portal hover:text-portal">
          {copied ? '✓ copiado' : '⧉ copiar'}
        </button>
      </div>
      <pre className="lean overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-gray-200">
        <code>{code.split('\n').map((l, i) => highlightLine(l, i))}</code>
      </pre>
    </div>
  )
}
