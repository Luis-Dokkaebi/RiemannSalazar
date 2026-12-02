import { RESOURCES } from '../data/resources.js'
import { SpeakButton } from './voice.jsx'

const INTRO = `Escucha bien, Morty. ¡Uuurp! Bienvenido a Pay Mex Riemann, el hub multiversal de la Hipótesis de Riemann.
Aquí tienes los cuatro portales a la formalización en Lean 4: el Atlas de Naskręcki, el mapa de dependencias de Lžičař,
el repositorio de la comunidad de Lean y el blueprint de chrisflav. Y antes de que te emociones: la prueba fue anunciada
el veinte de noviembre de dos mil veintiséis, el kernel de Lean acepta los cinco teoremas finales, pero ningún matemático
la ha arbitrado todavía. Verificada por una máquina, sí. Digerida por la humanidad, todavía no. Así funciona la ciencia, chamo.`

export default function PortalCentral({ onOpen }) {
  return (
    <div className="space-y-8">
      <section className="lab-grid relative overflow-hidden rounded-2xl border border-portal/25 bg-lab/70 p-6 glow md:p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full portal-ring opacity-25 blur-2xl" />
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-electric">Laboratorio interdimensional · C-137ζ</p>
        <h1 className="mt-2 max-w-3xl font-mono text-3xl font-bold leading-tight text-white md:text-5xl">
          Pay Mex Riemann <span className="text-portal">—</span> Hub Multiversal de la Hipótesis de Riemann
        </h1>
        <blockquote className="mt-4 max-w-3xl border-l-2 border-portal pl-4 text-gray-300">
          “Escucha bien, Morty: todos los ceros no triviales de <span className="font-mono text-portal">ζ(s)</span> viven en la
          recta <span className="font-mono text-electric">Re(s) = 1/2</span>. Alguien le dio eso a Lean y Lean dijo que sí.
          Ahora te toca a ti entender <em>por qué</em>.”
        </blockquote>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <SpeakButton id="intro" text={INTRO} />
          <button type="button" onClick={() => onOpen('academia')}
            className="rounded-md bg-portal px-4 py-1.5 font-mono text-xs font-bold text-void hover:bg-green-300">
            🧪 Entrar a la Academia de Rick
          </button>
        </div>
        <div className="mt-5 rounded-lg border border-yellow-400/30 bg-yellow-400/5 p-3 text-sm text-yellow-100/90">
          <strong className="font-mono text-yellow-300">Estado honesto (2-dic-2026):</strong> prueba anunciada el 20-nov-2026 por
          Levent Alpöge como prueba formal en Lean, con versión condensada el 25-nov. El kernel de Lean acepta los cinco
          teoremas finales con los tres axiomas estándar; la matemática <em>aún no ha sido arbitrada</em> por pares.
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-mono text-xl font-bold text-electric">Los 4 portales</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {RESOURCES.map((r) => {
            const cyan = r.accent === 'electric'
            return (
              <article key={r.id}
                className={`flex flex-col rounded-xl border bg-lab/70 p-5 transition hover:-translate-y-0.5 ${cyan ? 'border-electric/30 hover:glow-cyan' : 'border-portal/30 hover:glow'}`}>
                <div className="flex items-start gap-3">
                  <span className="text-3xl" aria-hidden>{r.icon}</span>
                  <div className="min-w-0">
                    <h3 className={`font-mono text-lg font-bold ${cyan ? 'text-electric' : 'text-portal'}`}>{r.title}</h3>
                    <p className="text-sm text-gray-400">{r.author} · {r.kind}</p>
                  </div>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-300">{r.blurb}</p>
                <details className="mt-3 rounded-md border border-white/10 bg-black/30 p-3 text-sm text-gray-300">
                  <summary className="cursor-pointer font-mono text-xs text-portal">🧪 Lo que dice Rick</summary>
                  <p className="mt-2 italic leading-relaxed">“{r.rick}”</p>
                </details>
                <div className="mt-4 flex flex-wrap gap-2">
                  <SpeakButton id={`card-${r.id}`} text={r.rick} />
                  {(r.id === 'atlas' || r.id === 'map') && (
                    <button type="button" onClick={() => onOpen(r.id)}
                      className="rounded-md border border-white/20 px-3 py-1.5 font-mono text-xs text-gray-200 hover:border-portal hover:text-portal">
                      ▣ Ver aquí
                    </button>
                  )}
                  {r.web && (
                    <a href={r.web} target="_blank" rel="noopener noreferrer"
                      className="rounded-md border border-portal/60 px-3 py-1.5 font-mono text-xs text-portal hover:bg-portal/10">
                      ↗ Mapa web
                    </a>
                  )}
                  <a href={r.repo} target="_blank" rel="noopener noreferrer"
                    className="rounded-md border border-electric/60 px-3 py-1.5 font-mono text-xs text-electric hover:bg-electric/10">
                    ⌥ Repositorio GitHub
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
