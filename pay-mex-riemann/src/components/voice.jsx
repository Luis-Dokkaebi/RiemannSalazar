import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

/*
 * "Modo Rick Ronco / Latino" — narración con la Web Speech API.
 *
 *  - Busca voces en español priorizando es-VE, es-MX, es-419 (y otras de
 *    Latinoamérica) antes que es-ES, y prefiere nombres de voces masculinas.
 *  - pitch 0.65 (grave, ronco) y rate 1.12 (rápido, impaciente).
 *  - Divide el texto en frases cortas: Chrome corta los enunciados largos
 *    (~15 s) si se mandan en una sola utterance.
 */

export const RICK_PITCH = 0.65
export const RICK_RATE = 1.12
const STORAGE_KEY = 'pmr.voiceURI'

const LANG_PRIORITY = ['es-VE', 'es-MX', 'es-419', 'es-US', 'es-CO', 'es-AR', 'es-CL', 'es-PE', 'es-ES']
const MALE_HINTS = [
  'male', 'hombre', 'masculin', 'jorge', 'diego', 'juan', 'carlos', 'pablo', 'raul', 'raúl', 'enrique',
  'alvaro', 'álvaro', 'andres', 'andrés', 'jose', 'josé', 'gonzalo', 'sergio', 'jaime', 'alonso',
  'tomas', 'tomás', 'gerardo', 'federico', 'miguel', 'reed', 'rocko', 'eddy', 'grandpa',
]
const FEMALE_HINTS = ['female', 'mujer', 'paulina', 'monica', 'mónica', 'helena', 'laura', 'sabina', 'dalia', 'elvira', 'lucia', 'lucía', 'paloma', 'camila', 'marisol', 'esperanza', 'francisca', 'conchita', 'penélope', 'lupe', 'mia', 'flo', 'sandy', 'shelley', 'grandma']

const norm = (l) => (l || '').replace('_', '-')

export function scoreVoice(v) {
  const lang = norm(v.lang)
  const name = (v.name || '').toLowerCase()
  let score = 0
  const idx = LANG_PRIORITY.findIndex((p) => lang.toLowerCase() === p.toLowerCase())
  score += idx === -1 ? 20 : idx * 2 // menor es mejor
  if (MALE_HINTS.some((h) => name.includes(h))) score -= 6
  if (FEMALE_HINTS.some((h) => name.includes(h))) score += 4
  if (v.localService) score -= 1
  return score
}

export function pickRickVoice(voices) {
  const spanish = voices.filter((v) => norm(v.lang).toLowerCase().startsWith('es'))
  if (!spanish.length) return null
  return [...spanish].sort((a, b) => scoreVoice(a) - scoreVoice(b))[0]
}

function chunkText(text, max = 180) {
  const sentences = text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?¡¿;:…])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
  const out = []
  for (const s of sentences) {
    if (s.length <= max) { out.push(s); continue }
    let rest = s
    while (rest.length > max) {
      let cut = rest.lastIndexOf(',', max)
      if (cut < max * 0.4) cut = rest.lastIndexOf(' ', max)
      if (cut <= 0) cut = max
      out.push(rest.slice(0, cut + 1).trim())
      rest = rest.slice(cut + 1)
    }
    if (rest.trim()) out.push(rest.trim())
  }
  return out
}

const VoiceCtx = createContext(null)

export function VoiceProvider({ children }) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
  const [voices, setVoices] = useState([])
  const [voiceURI, setVoiceURI] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY) || 'auto' } catch { return 'auto' }
  })
  const [speakingId, setSpeakingId] = useState(null)
  const runRef = useRef(0)

  useEffect(() => {
    if (!supported) return
    const load = () => setVoices(window.speechSynthesis.getVoices())
    load()
    window.speechSynthesis.addEventListener?.('voiceschanged', load)
    const t = setTimeout(load, 800)
    return () => {
      clearTimeout(t)
      window.speechSynthesis.removeEventListener?.('voiceschanged', load)
      window.speechSynthesis.cancel()
    }
  }, [supported])

  const spanishVoices = useMemo(
    () => voices.filter((v) => norm(v.lang).toLowerCase().startsWith('es')).sort((a, b) => scoreVoice(a) - scoreVoice(b)),
    [voices],
  )
  const autoVoice = useMemo(() => pickRickVoice(voices), [voices])
  const activeVoice = useMemo(() => {
    if (voiceURI !== 'auto') {
      const v = voices.find((x) => x.voiceURI === voiceURI)
      if (v) return v
    }
    return autoVoice
  }, [voiceURI, voices, autoVoice])

  const chooseVoice = useCallback((uri) => {
    setVoiceURI(uri)
    try { localStorage.setItem(STORAGE_KEY, uri) } catch { /* sin almacenamiento */ }
  }, [])

  const stop = useCallback(() => {
    runRef.current += 1
    if (supported) window.speechSynthesis.cancel()
    setSpeakingId(null)
  }, [supported])

  const speak = useCallback((id, text) => {
    if (!supported) return
    const synth = window.speechSynthesis
    runRef.current += 1
    const run = runRef.current
    synth.cancel()
    const parts = chunkText(text)
    if (!parts.length) return
    setSpeakingId(id)
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part)
      if (activeVoice) u.voice = activeVoice
      u.lang = activeVoice ? activeVoice.lang : 'es-419'
      u.pitch = RICK_PITCH
      u.rate = RICK_RATE
      u.volume = 1
      if (i === parts.length - 1) {
        u.onend = () => { if (runRef.current === run) setSpeakingId(null) }
      }
      u.onerror = (e) => {
        if (runRef.current === run && e.error !== 'interrupted' && e.error !== 'canceled') setSpeakingId(null)
      }
      synth.speak(u)
    })
    // Algunos navegadores dejan la cola en pausa tras cancel().
    if (synth.paused) synth.resume()
  }, [supported, activeVoice])

  const value = { supported, voices, spanishVoices, voiceURI, chooseVoice, activeVoice, autoVoice, speak, stop, speakingId }
  return <VoiceCtx.Provider value={value}>{children}</VoiceCtx.Provider>
}

export function useVoice() {
  const ctx = useContext(VoiceCtx)
  if (!ctx) throw new Error('useVoice fuera de VoiceProvider')
  return ctx
}

export function SpeakButton({ id, text, label = '🔊 Escuchar explicación de Rick', className = '' }) {
  const { supported, speak, stop, speakingId } = useVoice()
  const active = speakingId === id
  if (!supported) {
    return (
      <span className={`inline-flex items-center rounded-md border border-white/10 px-3 py-1.5 font-mono text-xs text-gray-500 ${className}`}>
        🔇 Tu navegador no soporta voz
      </span>
    )
  }
  return (
    <button
      type="button"
      onClick={() => (active ? stop() : speak(id, text))}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition
        ${active
          ? 'border-electric bg-electric/15 text-electric animate-pulse'
          : 'border-portal/50 bg-portal/10 text-portal hover:bg-portal/20 hover:border-portal'} ${className}`}
    >
      {active ? '⏹ Detener a Rick' : label}
    </button>
  )
}

export function VoiceControls({ compact = false }) {
  const { supported, spanishVoices, voices, voiceURI, chooseVoice, activeVoice, autoVoice, stop, speakingId } = useVoice()
  if (!supported) {
    return <p className="font-mono text-xs text-gray-500">🔇 Web Speech API no disponible en este navegador.</p>
  }
  const others = voices.filter((v) => !norm(v.lang).toLowerCase().startsWith('es'))
  return (
    <div className={`flex flex-wrap items-center gap-2 font-mono text-xs ${compact ? '' : 'rounded-lg border border-white/10 bg-black/40 p-3'}`}>
      <label htmlFor="voice-select" className="text-gray-400">🎙️ Voz:</label>
      <select
        id="voice-select"
        value={voiceURI}
        onChange={(e) => chooseVoice(e.target.value)}
        className="max-w-[16rem] rounded-md border border-white/15 bg-void px-2 py-1 text-gray-200 focus:border-portal focus:outline-none"
      >
        <option value="auto">Auto Rick ({autoVoice ? `${autoVoice.name} · ${autoVoice.lang}` : 'sin voz en español'})</option>
        {spanishVoices.length > 0 && (
          <optgroup label="Español">
            {spanishVoices.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>{v.name} · {v.lang}</option>
            ))}
          </optgroup>
        )}
        {others.length > 0 && (
          <optgroup label="Otras dimensiones (otros idiomas)">
            {others.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>{v.name} · {v.lang}</option>
            ))}
          </optgroup>
        )}
      </select>
      <span className="rounded border border-white/10 px-2 py-1 text-gray-400" title="Parámetros del Modo Rick Ronco">
        pitch {RICK_PITCH} · rate {RICK_RATE}
      </span>
      <button
        type="button"
        onClick={stop}
        disabled={!speakingId}
        className="rounded-md border border-red-400/50 px-2 py-1 font-semibold text-red-300 transition hover:bg-red-500/15 disabled:cursor-not-allowed disabled:opacity-40"
      >
        ⏹ Detener
      </button>
      {!compact && activeVoice && (
        <span className="text-gray-500">Activa: {activeVoice.name}</span>
      )}
    </div>
  )
}
