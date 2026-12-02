import { useState } from 'react'
import { SpeakButton } from './voice.jsx'

export default function FrameViewer({ resource }) {
  const [loaded, setLoaded] = useState(false)
  const [key, setKey] = useState(0)
  const cyan = resource.accent === 'electric'
  return (
    <section className="flex flex-col gap-3">
      <div className={`flex flex-wrap items-center gap-3 rounded-lg border bg-lab/80 px-4 py-3 ${cyan ? 'border-electric/30 glow-cyan' : 'border-portal/30 glow'}`}>
        <div className="mr-auto min-w-0">
          <h1 className={`font-mono text-lg font-bold ${cyan ? 'text-electric' : 'text-portal'}`}>
            {resource.icon} {resource.title}
          </h1>
          <p className="truncate font-mono text-xs text-gray-400">{resource.author} · {resource.web}</p>
        </div>
        <SpeakButton id={`frame-${resource.id}`} text={resource.rick} />
        <button
          type="button"
          onClick={() => { setLoaded(false); setKey((k) => k + 1) }}
          className="rounded-md border border-white/15 px-3 py-1.5 font-mono text-xs text-gray-300 hover:border-electric hover:text-electric"
        >
          ↻ Recargar
        </button>
        <a href={resource.web} target="_blank" rel="noopener noreferrer"
          className="rounded-md border border-portal/60 bg-portal/10 px-3 py-1.5 font-mono text-xs font-semibold text-portal hover:bg-portal/20">
          ↗ Abrir en pestaña nueva
        </a>
        <a href={resource.repo} target="_blank" rel="noopener noreferrer"
          className="rounded-md border border-electric/60 bg-electric/10 px-3 py-1.5 font-mono text-xs font-semibold text-electric hover:bg-electric/20">
          ⌥ GitHub
        </a>
      </div>
      <div className="relative overflow-hidden rounded-lg border border-white/10 bg-black">
        {!loaded && (
          <div className="absolute inset-0 grid place-items-center font-mono text-sm text-gray-400">
            <div className="flex flex-col items-center gap-3">
              <span className="portal-ring h-14 w-14 rounded-full" />
              Abriendo portal hacia {resource.title}…
            </div>
          </div>
        )}
        <iframe
          key={key}
          src={resource.web}
          title={resource.title}
          onLoad={() => setLoaded(true)}
          className="h-[78vh] min-h-[520px] w-full"
          referrerPolicy="no-referrer"
          allow="fullscreen"
          allowFullScreen
        />
      </div>
      <p className="font-mono text-xs text-gray-500">
        ¿No carga? Algunos navegadores o extensiones bloquean iframes de terceros. Usa "Abrir en pestaña nueva".
      </p>
    </section>
  )
}
