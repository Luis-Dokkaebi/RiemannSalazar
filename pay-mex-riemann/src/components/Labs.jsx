import { useMemo, useState } from 'react'
import { M } from './Math.jsx'
import { ZETA_ZEROS, cabs, zeta, makePsi, psiExplicit, Li, primeCounts } from '../data/zeta.js'

const fmt = (v, d = 6) => (Math.abs(v) < 5e-10 ? '0' : v.toFixed(d))
const fmtC = (z) => `${fmt(z[0])} ${z[1] < 0 ? '−' : '+'} ${fmt(Math.abs(z[1]))}i`

const PRESETS = [
  { label: 's = 2', s: [2, 0], note: 'Serie convergente: ζ(2) = π²/6 (problema de Basilea).' },
  { label: 's = −1', s: [-1, 0], note: 'Valor de la continuación: −1/12. La serie 1+2+3+… DIVERGE.' },
  { label: 's = −2', s: [-2, 0], note: 'Cero trivial: sin(πs/2) = 0 en la ecuación funcional.' },
  { label: 's = 0', s: [0, 0], note: 'ζ(0) = −1/2: el polo de ζ(1−s) cancela el cero del seno.' },
  { label: 's = ½ + 14.1347i', s: [0.5, 14.134725142], note: 'Primer cero no trivial (≈ 0 numéricamente).' },
  { label: 's = 0.3 + 14.1347i', s: [0.3, 14.134725142], note: 'Misma altura, fuera de la recta crítica: NO es cero.' },
  { label: 's = ½ + 100i', s: [0.5, 100], note: 'En la recta crítica pero entre ceros.' },
]

export function ZetaCalculator() {
  const [sigma, setSigma] = useState(0.5)
  const [t, setT] = useState(14.134725142)
  const [note, setNote] = useState(PRESETS[4].note)
  const value = useMemo(() => zeta([sigma, t]), [sigma, t])
  const isPole = sigma === 1 && t === 0
  const region = sigma > 1 ? 'Re(s) > 1: la serie converge absolutamente'
    : sigma >= 0 && sigma <= 1 ? (sigma > 0 && sigma < 1 ? 'Franja crítica 0 < Re(s) < 1' : 'Borde de la franja crítica')
      : 'Re(s) < 0: solo vía ecuación funcional'
  return (
    <div className="rounded-xl border border-electric/30 bg-black/40 p-4 glow-cyan">
      <h4 className="font-mono text-sm font-bold text-electric">🔬 Calculadora de ζ(s) — continuación analítica en vivo</h4>
      <div className="mt-3 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button key={p.label} type="button"
            onClick={() => { setSigma(p.s[0]); setT(p.s[1]); setNote(p.note) }}
            className="rounded border border-white/15 px-2 py-1 font-mono text-xs text-gray-300 hover:border-portal hover:text-portal">
            {p.label}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="block font-mono text-xs text-gray-400">
          σ = Re(s): <span className="text-portal">{sigma.toFixed(3)}</span>
          <input type="range" min={-6} max={4} step={0.01} value={sigma}
            onChange={(e) => { setSigma(Number(e.target.value)); setNote('') }} className="mt-1 w-full accent-green-400" />
        </label>
        <label className="block font-mono text-xs text-gray-400">
          t = Im(s): <span className="text-portal">{t.toFixed(3)}</span>
          <input type="range" min={0} max={60} step={0.001} value={t}
            onChange={(e) => { setT(Number(e.target.value)); setNote('') }} className="mt-1 w-full accent-green-400" />
        </label>
      </div>
      <div className="mt-3 grid gap-2 font-mono text-sm md:grid-cols-2">
        <div className="rounded border border-white/10 bg-void p-3">
          <div className="text-xs text-gray-500">s</div>
          <div className="text-gray-100">{fmt(sigma, 3)} {t < 0 ? '−' : '+'} {fmt(Math.abs(t), 6)}i</div>
          <div className="mt-1 text-xs text-electric">{region}</div>
        </div>
        <div className="rounded border border-white/10 bg-void p-3">
          <div className="text-xs text-gray-500">ζ(s)</div>
          <div className="break-all text-portal">{isPole ? '∞ (polo simple en s = 1)' : fmtC(value)}</div>
          <div className="mt-1 text-xs text-gray-400">|ζ(s)| = {isPole ? '∞' : cabs(value).toExponential(4)}</div>
        </div>
      </div>
      {note && <p className="mt-2 text-sm text-yellow-200/90">↳ {note}</p>}
      <p className="mt-2 text-xs text-gray-500">
        Método: para Re(s) ≥ ½, <M>{'\\zeta(s)=\\eta(s)/(1-2^{1-s})'}</M> con la serie alternada de Dirichlet acelerada (Borwein);
        para Re(s) &lt; ½, la ecuación funcional. Precisión de doble flotante.
      </p>
    </div>
  )
}

export function CriticalLinePlot() {
  const W = 760, H = 220, P = 34, T = 60
  const pts = useMemo(() => {
    const arr = []
    for (let i = 0; i <= 600; i++) {
      const t = (i / 600) * T
      arr.push([t, cabs(zeta([0.5, t]))])
    }
    return arr
  }, [])
  const maxY = 4
  const X = (t) => P + (t / T) * (W - 2 * P)
  const Y = (y) => H - P - (Math.min(y, maxY) / maxY) * (H - 2 * P)
  const d = pts.map(([t, y], i) => `${i ? 'L' : 'M'}${X(t).toFixed(1)},${Y(y).toFixed(1)}`).join('')
  return (
    <figure className="rounded-xl border border-portal/30 bg-black/40 p-4">
      <figcaption className="mb-2 font-mono text-sm font-bold text-portal">
        📈 |ζ(½ + it)| para 0 ≤ t ≤ {T}: cada vez que toca el piso, hay un cero no trivial
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Gráfica del módulo de zeta sobre la recta crítica">
        <line x1={P} y1={H - P} x2={W - P} y2={H - P} stroke="#334155" />
        <line x1={P} y1={P} x2={P} y2={H - P} stroke="#334155" />
        {[0, 1, 2, 3, 4].map((v) => (
          <g key={v}>
            <line x1={P} x2={W - P} y1={Y(v)} y2={Y(v)} stroke="#1e293b" strokeDasharray="2 4" />
            <text x={P - 6} y={Y(v) + 4} textAnchor="end" fontSize="10" fill="#64748b" fontFamily="monospace">{v}</text>
          </g>
        ))}
        {[0, 10, 20, 30, 40, 50, 60].map((v) => (
          <text key={v} x={X(v)} y={H - P + 14} textAnchor="middle" fontSize="10" fill="#64748b" fontFamily="monospace">{v}</text>
        ))}
        {ZETA_ZEROS.filter((g) => g <= T).map((g) => (
          <g key={g}>
            <line x1={X(g)} x2={X(g)} y1={P} y2={H - P} stroke="#38bdf8" strokeOpacity="0.25" />
            <circle cx={X(g)} cy={Y(0)} r="3.5" fill="#38bdf8" />
          </g>
        ))}
        <path d={d} fill="none" stroke="#4ade80" strokeWidth="1.6" />
        <text x={W - P} y={H - 6} textAnchor="end" fontSize="10" fill="#94a3b8" fontFamily="monospace">t</text>
      </svg>
      <p className="text-xs text-gray-500">
        Puntos cian: los {ZETA_ZEROS.filter((g) => g <= T).length} ceros con 0 &lt; γ ≤ {T} (γ₁ ≈ 14.1347, γ₂ ≈ 21.0220, γ₃ ≈ 25.0109…).
        Curva calculada en tu navegador.
      </p>
    </figure>
  )
}

export function ExplicitFormulaPlot() {
  const [n, setN] = useState(10)
  const W = 760, H = 300, P = 36, X0 = 2, X1 = 50
  const psi = useMemo(() => makePsi(200), [])
  const xs = useMemo(() => Array.from({ length: 900 }, (_, i) => X0 + (i / 899) * (X1 - X0)), [])
  const actual = useMemo(() => xs.map((x) => psi(x)), [xs, psi])
  const approx = useMemo(() => xs.map((x) => psiExplicit(x, n)), [xs, n])
  const maxY = 55
  const X = (x) => P + ((x - X0) / (X1 - X0)) * (W - 2 * P)
  const Y = (y) => H - P - (Math.max(-2, Math.min(y, maxY)) / maxY) * (H - 2 * P)
  const path = (arr) => arr.map((y, i) => `${i ? 'L' : 'M'}${X(xs[i]).toFixed(1)},${Y(y).toFixed(1)}`).join('')
  return (
    <figure className="rounded-xl border border-electric/30 bg-black/40 p-4 glow-cyan">
      <figcaption className="font-mono text-sm font-bold text-electric">
        🌊 Fórmula explícita en vivo: ψ(x) reconstruida con los primeros {n} pares de ceros
      </figcaption>
      <label className="mt-3 block font-mono text-xs text-gray-400">
        Número de ceros ρ = ½ ± iγ usados: <span className="text-portal">{n}</span>
        <input type="range" min={0} max={ZETA_ZEROS.length} value={n} onChange={(e) => setN(Number(e.target.value))}
          className="mt-1 w-full accent-sky-400" />
      </label>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label="Función psi de Chebyshev y su aproximación por ceros de zeta">
        <line x1={P} y1={Y(0)} x2={W - P} y2={Y(0)} stroke="#334155" />
        <line x1={P} y1={P} x2={P} y2={H - P} stroke="#334155" />
        {[0, 10, 20, 30, 40, 50].map((v) => (
          <g key={v}>
            <line x1={P} x2={W - P} y1={Y(v)} y2={Y(v)} stroke="#1e293b" strokeDasharray="2 4" />
            <text x={P - 6} y={Y(v) + 4} textAnchor="end" fontSize="10" fill="#64748b" fontFamily="monospace">{v}</text>
            <text x={X(Math.max(v, 2))} y={H - P + 14} textAnchor="middle" fontSize="10" fill="#64748b" fontFamily="monospace">{Math.max(v, 2)}</text>
          </g>
        ))}
        <path d={path(xs.map((x) => x))} fill="none" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1" />
        <path d={path(actual)} fill="none" stroke="#4ade80" strokeWidth="2" />
        <path d={path(approx)} fill="none" stroke="#38bdf8" strokeWidth="1.5" />
      </svg>
      <div className="flex flex-wrap gap-4 font-mono text-xs">
        <span className="text-portal">━ ψ(x) real (escalones en potencias de primos)</span>
        <span className="text-electric">━ x − Σ x^ρ/ρ − log 2π − ½log(1−x⁻²)</span>
        <span className="text-gray-400">┅ y = x (término principal)</span>
      </div>
      <p className="mt-2 text-xs text-gray-500">
        Con 0 ceros solo ves la tendencia suave; cada par de ceros añade una onda <M>{'\\tfrac{2\\sqrt{x}}{|\\rho|}\\cos(\\gamma\\log x-\\arg\\rho)'}</M> y
        los escalones en 2, 3, 4, 5, 7, 8, 9, 11… emergen. (Truncar la suma produce oscilaciones tipo Gibbs.)
      </p>
    </figure>
  )
}

export function PrimeTable() {
  const xs = [10, 100, 1000, 10000, 100000, 1000000]
  const counts = useMemo(() => primeCounts(xs), []) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="overflow-x-auto rounded-xl border border-portal/30 bg-black/40 p-4">
      <h4 className="font-mono text-sm font-bold text-portal">🧮 π(x) contra Li(x) — calculado en tu navegador (criba de Eratóstenes)</h4>
      <table className="mt-3 w-full min-w-[560px] font-mono text-sm">
        <thead className="text-left text-xs text-gray-500">
          <tr>
            <th className="py-1 pr-3">x</th>
            <th className="py-1 pr-3">π(x)</th>
            <th className="py-1 pr-3">Li(x)</th>
            <th className="py-1 pr-3">Li(x) − π(x)</th>
            <th className="py-1 pr-3"><M>{'\\tfrac{1}{8\\pi}\\sqrt{x}\\log x'}</M></th>
          </tr>
        </thead>
        <tbody>
          {xs.map((x) => {
            const L = Li(x)
            const bound = (Math.sqrt(x) * Math.log(x)) / (8 * Math.PI)
            return (
              <tr key={x} className="border-t border-white/5">
                <td className="py-1 pr-3 text-gray-300">{x.toLocaleString('es-MX')}</td>
                <td className="py-1 pr-3 text-portal">{counts[x].toLocaleString('es-MX')}</td>
                <td className="py-1 pr-3 text-electric">{L.toLocaleString('es-MX', { maximumFractionDigits: 2 })}</td>
                <td className="py-1 pr-3 text-yellow-200">{(L - counts[x]).toLocaleString('es-MX', { maximumFractionDigits: 2 })}</td>
                <td className="py-1 pr-3 text-gray-400">{bound.toLocaleString('es-MX', { maximumFractionDigits: 2 })}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-gray-500">
        Schoenfeld (1976): si RH es cierta, <M>{'|\\pi(x)-\\mathrm{Li}(x)|<\\tfrac{1}{8\\pi}\\sqrt{x}\\log x'}</M> para todo <M>{'x\\ge 2657'}</M>.
        Aquí <M>{'\\mathrm{Li}(x)=\\int_2^x dt/\\log t'}</M>.
      </p>
    </div>
  )
}
