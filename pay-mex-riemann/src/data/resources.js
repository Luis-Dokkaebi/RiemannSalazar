export const RESOURCES = [
  {
    id: 'atlas',
    title: 'Riemann Proof Atlas',
    author: 'Bartosz Naskręcki',
    kind: 'Mapa interactivo + lectura capítulo a capítulo',
    accent: 'portal',
    icon: '🗺️',
    web: 'https://nasqret.github.io/riemann-proof-atlas/',
    repo: 'https://github.com/nasqret/riemann-rev',
    blurb:
      'Explora las declaraciones Lean de la prueba condensada sobre dos mapas de la matemática y salta a la lectura escrita: 8 capítulos, notas, PDFs y cada enunciado enlazado a sus líneas de Lean.',
    rick:
      'Escucha bien, Morty. Este es el Atlas de Naskręcki. Imagínate un mapa del multiverso, pero en vez de planetas hay declaraciones de Lean. Ocho capítulos, desde los teoremas finales hasta los giros, congruencias y grupos de Selmer. Haces clic en un nodo y te lleva a la nota matemática y a las líneas exactas del código. ¿Quieres entender la prueba? Empiezas aquí, chamo, no en un video de quince segundos.',
  },
  {
    id: 'map',
    title: 'Mapa de Dependencias',
    author: 'Miroslav Lžičař',
    kind: 'Árbol de dominadores: RH clásica y GRH de Dirichlet',
    accent: 'electric',
    icon: '🕸️',
    web: 'https://mireklzicar.github.io/riemann-proof-map/',
    repo: 'https://github.com/mireklzicar/riemann-proof-map',
    blurb:
      'Mapa de lectura que parte de una conclusión y sigue las declaraciones que su tipo o su prueba referencian. Calcula el árbol de dominadores por separado para RH clásica y para GRH de Dirichlet.',
    rick:
      'Esto, Morty, es el mapa de Lžičař. Un árbol de dominadores. ¿Sabes qué es un dominador? Si todo camino hacia un resultado pasa por el mismo lema intermedio, ese lema lo domina. Como yo domino esta familia. Puedes cambiar entre la Hipótesis de Riemann clásica y la generalizada para funciones L de Dirichlet sin perder tu lugar. Es pura teoría de grafos aplicada a una prueba, no magia.',
  },
  {
    id: 'community',
    title: 'Repositorio Comunitario Oficial',
    author: 'leanprover-community',
    kind: 'Código Lean 4 mantenido por la comunidad',
    accent: 'portal',
    icon: '⚙️',
    web: null,
    repo: 'https://github.com/leanprover-community/riemann-hypothesis',
    blurb:
      'Esfuerzo comunitario para limpiar y mantener la formalización: más accesible, legible y conectada con Mathlib. src/Main.lean prueba los cinco teoremas finales; Challenge.lean los enuncia con sorry para comparar.',
    rick:
      'El repositorio de la comunidad de Lean. Aquí está el código de verdad, Morty, el que compila. Main punto lean prueba cinco teoremas: la Hipótesis de Riemann tal como la enuncia Mathlib, y la versión generalizada para funciones L de Dirichlet. Y hay un archivo Challenge con los mismos enunciados y sorry en lugar de pruebas, para que cualquiera compare que nadie hizo trampa con las definiciones. Eso es ciencia, no fe.',
  },
  {
    id: 'blueprint',
    title: 'Plano de Lectura (Blueprint)',
    author: 'chrisflav',
    kind: 'Relato matemático informal enunciado por enunciado',
    accent: 'electric',
    icon: '📐',
    web: null,
    repo: 'https://github.com/chrisflav/riemann-blueprint',
    blurb:
      'Un blueprint: 461 enunciados en cuatro capítulos (teoremas principales, esquema de la prueba, fundamentos comunes y resultados publicados), cada uno etiquetado como publicado, modificado de la literatura o nuevo.',
    rick:
      'El blueprint de chrisflav. La prueba formal no trae comentarios, Morty, cero, nada. Así que alguien tuvo que leer los enunciados de Lean y reconstruir la matemática. Cuatrocientos sesenta y un enunciados, cada uno marcado como publicado, modificado o nuevo. Escondes lo publicado y te queda el argumento nuevo desnudito. Eso es lo que lees si quieres saber qué inventó realmente el autor.',
  },
]
