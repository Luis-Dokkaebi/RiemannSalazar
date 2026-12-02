# Pay Mex Riemann — Hub Multiversal de la Hipótesis de Riemann

Portal web (Vite + React + Tailwind CSS + KaTeX) para navegar los cuatro recursos principales de la
formalización en Lean 4 de la Hipótesis de Riemann, con explicaciones y narración en voz al estilo de un
científico interdimensional impaciente (parodia de texto de "Rick", doblaje latino).

> **Estado de la prueba (2-dic-2026):** Levent Alpöge la anunció el 20-nov-2026 como prueba formal en Lean, y
> la versión condensada salió el 25-nov. El kernel de Lean acepta los cinco teoremas finales, pero la matemática
> **todavía no tiene arbitraje por pares**. El sitio lo dice tal cual.

## Secciones

| Pestaña | Contenido |
|---|---|
| 🌀 Portal Central | Las 4 herramientas con enlaces directos y un botón de audio en cada tarjeta |
| 🗺️ Riemann Proof Atlas | Visor `<iframe>` de <https://nasqret.github.io/riemann-proof-atlas/> y barra con enlace externo y GitHub |
| 🕸️ Mapa de Dependencias | Visor `<iframe>` de <https://mireklzicar.github.io/riemann-proof-map/> y barra con enlace externo y GitHub |
| 🧪 La Matemática (Explicada por Rick) | Academia Interdimensional: ζ(s) y su continuación analítica, la recta crítica y los primos, y la arquitectura de la prueba en Lean 4 |

Recursos enlazados:

1. Riemann Proof Atlas (Bartosz Naskręcki): [mapa](https://nasqret.github.io/riemann-proof-atlas/) · [repositorio](https://github.com/nasqret/riemann-rev)
2. Mapa de Dependencias (Miroslav Lžičař): [mapa](https://mireklzicar.github.io/riemann-proof-map/) · [repositorio](https://github.com/mireklzicar/riemann-proof-map)
3. Repositorio comunitario: [leanprover-community/riemann-hypothesis](https://github.com/leanprover-community/riemann-hypothesis)
4. Blueprint (chrisflav): [chrisflav/riemann-blueprint](https://github.com/chrisflav/riemann-blueprint)

### Demos que calcula el navegador

- **Calculadora de ζ(s):** continuación analítica en todo el plano. Usa la serie eta de Dirichlet con la
  aceleración de Borwein para Re(s) ≥ ½ y la ecuación funcional para el resto. Comprobado:
  ζ(2) = π²/6, ζ(−1) = −1/12, ζ(0) = −1/2, ζ(−2) = 0 y ζ(½ + 14.134725i) ≈ 0.
- **|ζ(½ + it)|** para 0 ≤ t ≤ 60, con los 13 ceros no triviales marcados.
- **Fórmula explícita de Riemann–von Mangoldt:** ψ(x) reconstruida con 0 a 30 pares de ceros (deslizador).
- **π(x) frente a Li(x)** hasta 10⁶ (criba), junto a la cota de Schoenfeld condicionada a la HR.

### Modo Rick Ronco / Latino (Web Speech API)

`src/components/voice.jsx`:

- Filtra las voces del navegador en español con este orden de preferencia: `es-VE`, `es-MX`, `es-419`,
  `es-US` y otras latinoamericanas, y al final `es-ES`. Prefiere nombres de voces masculinas.
- `utterance.pitch = 0.65` (grave y ronca) y `utterance.rate = 1.12` (rápida e impaciente).
- Trocea el texto en frases porque Chrome corta las utterances largas.
- Incluye un selector manual de voz (se guarda en `localStorage`) y un botón **Detener**.

Las voces disponibles dependen del sistema operativo y del navegador. Para una voz es-MX o es-VE, instálala en la
configuración de voz del sistema y elígela en el selector 🎙️.

## Desarrollo local

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera dist/
npm run preview   # sirve dist/
```

## Subir a GitHub

```bash
git init
git add .
git commit -m "feat: Pay Mex Riemann hub"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/pay-mex-riemann.git
git push -u origin main
```

(Si el proyecto vive en una subcarpeta de otro repositorio, como aquí, en `pay-mex-riemann/`, basta con
hacer commit y push del repositorio padre.)

## Desplegar en Vercel

Opción A, con la CLI desde esta carpeta:

```bash
npm i -g vercel
vercel login
vercel --prod
```

Opción B, desde el panel: *Add New → Project*, importa el repositorio y, si el proyecto está en una subcarpeta,
pon **Root Directory** = `pay-mex-riemann`. Vercel detecta Vite (`npm run build` → `dist/`); `vercel.json` ya
lo declara.

## Estructura

```
pay-mex-riemann/
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
├── public/portal.svg
└── src/
    ├── main.jsx · App.jsx · index.css
    ├── data/resources.js     # los 4 recursos y su narración
    ├── data/zeta.js          # ζ(s), Γ(s), ψ(x), Li(x), π(x) y los primeros 30 ceros
    └── components/
        ├── voice.jsx         # Web Speech API: VoiceProvider, SpeakButton, VoiceControls
        ├── PortalCentral.jsx
        ├── FrameViewer.jsx   # visor iframe con barra superior
        ├── Academia.jsx      # las 3 lecciones
        ├── Labs.jsx          # demos interactivas
        ├── LeanCode.jsx      # bloques Lean con resaltado
        └── Math.jsx          # KaTeX
```

## Avisos

- Es un portal de fans y no tiene afiliación con los autores de los recursos enlazados.
- "Rick" es una parodia de texto: no usa arte, logos ni audio oficiales, y no está afiliado a sus creadores.
- Las cifras de "~17 millones" y "~112 mil" líneas que circulan **no** se verificaron aquí. El sitio solo cita
  datos verificables, como las 10,967 declaraciones que indexa el Atlas.
