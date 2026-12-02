import { useEffect, useState } from 'react'
import { VoiceControls, useVoice } from './components/voice.jsx'
import PortalCentral from './components/PortalCentral.jsx'
import FrameViewer from './components/FrameViewer.jsx'
import Academia from './components/Academia.jsx'
import { RESOURCES } from './data/resources.js'

const TABS = [
  { id: 'portal', label: 'Portal Central', icon: '🌀' },
  { id: 'atlas', label: 'Riemann Proof Atlas', icon: '🗺️' },
  { id: 'map', label: 'Mapa de Dependencias', icon: '🕸️' },
  { id: 'academia', label: 'La Matemática (Explicada por Rick)', icon: '🧪' },
]

const fromHash = () => {
  const h = (typeof window !== 'undefined' ? window.location.hash : '').replace('#', '')
  return TABS.some((t) => t.id === h) ? h : 'portal'
}

export default function App() {
  const [tab, setTab] = useState(fromHash)
  const { stop } = useVoice()

  useEffect(() => {
    const onHash = () => setTab(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = (id) => {
    stop()
    setTab(id)
    if (window.location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const atlas = RESOURCES.find((r) => r.id === 'atlas')
  const map = RESOURCES.find((r) => r.id === 'map')

  return (
    <div className="flex min-h-screen flex-col text-gray-200">
      <header className="sticky top-0 z-30 border-b border-portal/20 bg-void/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <button type="button" onClick={() => go('portal')} className="flex items-center gap-3 text-left">
            <span className="relative grid h-10 w-10 place-items-center">
              <span className="portal-ring absolute inset-0 rounded-full opacity-80" />
              <span className="relative grid h-8 w-8 place-items-center rounded-full bg-void font-mono text-lg font-bold text-portal">ζ</span>
            </span>
            <span>
              <span className="block font-mono text-lg font-bold leading-tight text-portal">Pay Mex Riemann</span>
              <span className="block text-xs leading-tight text-gray-400">Hub Multiversal de la Hipótesis de Riemann</span>
            </span>
          </button>
          <div className="ml-auto hidden lg:block"><VoiceControls compact /></div>
        </div>
        <nav className="mx-auto max-w-7xl overflow-x-auto px-2" aria-label="Secciones">
          <ul className="flex min-w-max gap-1" role="tablist">
            {TABS.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => go(t.id)}
                  className={`rounded-t-md border-b-2 px-4 py-2 font-mono text-sm transition
                    ${tab === t.id
                      ? 'border-portal bg-portal/10 text-portal'
                      : 'border-transparent text-gray-400 hover:bg-white/5 hover:text-electric'}`}
                >
                  <span aria-hidden>{t.icon}</span> {t.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="mx-auto w-full max-w-7xl px-4 pt-3 lg:hidden"><VoiceControls /></div>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        {tab === 'portal' && <PortalCentral onOpen={go} />}
        {tab === 'atlas' && <FrameViewer resource={atlas} />}
        {tab === 'map' && <FrameViewer resource={map} />}
        {tab === 'academia' && <Academia />}
      </main>

      <footer className="border-t border-white/10 bg-black/40">
        <div className="mx-auto max-w-7xl space-y-1 px-4 py-5 font-mono text-xs text-gray-500">
          <p>
            Pay Mex Riemann es un portal de fans y no está afiliado a los autores de los recursos enlazados. El personaje "Rick"
            es una parodia/homenaje de texto; no está afiliado a sus creadores ni a ninguna cadena.
          </p>
          <p>
            Estado de la prueba (2-dic-2026): anunciada el 20-nov-2026 como prueba formal en Lean; el kernel de Lean acepta los
            cinco teoremas finales, pero la matemática aún no ha sido arbitrada por pares.
          </p>
        </div>
      </footer>
    </div>
  )
}
