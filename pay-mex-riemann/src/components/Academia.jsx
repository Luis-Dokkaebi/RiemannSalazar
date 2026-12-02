import { M, Tex } from './Math.jsx'
import { SpeakButton, VoiceControls } from './voice.jsx'
import LeanCode from './LeanCode.jsx'
import { CriticalLinePlot, ExplicitFormulaPlot, PrimeTable, ZetaCalculator } from './Labs.jsx'

function Block({ id, title, rick, speech, children, accent = 'portal' }) {
  const cyan = accent === 'electric'
  return (
    <section id={id} className={`scroll-mt-32 rounded-2xl border bg-lab/70 p-5 md:p-7 ${cyan ? 'border-electric/25' : 'border-portal/25'}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className={`font-mono text-lg font-bold md:text-xl ${cyan ? 'text-electric' : 'text-portal'}`}>{title}</h3>
        <SpeakButton id={id} text={speech} />
      </div>
      {rick && (
        <blockquote className="mt-3 border-l-2 border-portal/70 bg-portal/5 px-4 py-2 italic text-gray-300">
          🧪 “{rick}”
        </blockquote>
      )}
      <div className="mt-4 space-y-4 leading-relaxed text-gray-300">{children}</div>
    </section>
  )
}

function Chapter({ n, title, children }) {
  return (
    <div className="mt-14 first:mt-0">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-electric">Lección {n}</p>
      <h2 className="mt-1 font-mono text-2xl font-bold text-white md:text-3xl">{title}</h2>
      <div className="mt-6 space-y-6">{children}</div>
    </div>
  )
}

const INTRO_SPEECH = `Escucha bien, Morty. Bienvenido a la Academia Interdimensional. Hoy no vamos a ver videos de gatos.
Vamos a ver la función zeta de Riemann, la recta crítica, los números primos, y cómo una prueba formal en Lean cuatro
encadena todo eso. Y escúchame bien: aquí el chiste es mío, pero la matemática es rigurosa. Si una fórmula no es exacta,
no entra en mi laboratorio.`

/* ───────────────────────────── Lección 1 ───────────────────────────── */

const S_SERIES = `Escucha bien, Morty. La función zeta de Riemann empieza como una serie: zeta de s es la suma, para n desde uno hasta infinito,
de uno entre n elevado a la s. Para s complejo, s igual a sigma más i por t, el módulo de cada término es n a la menos sigma,
porque n a la menos i t es un número complejo de módulo uno: es solo una rotación de ángulo menos t por logaritmo de n.
Entonces la serie converge absolutamente exactamente cuando sigma, la parte real de s, es mayor que uno.
En s igual a uno tienes la serie armónica, que diverge. Y el truco de Euler: la misma zeta es el producto, sobre todos los primos p,
de uno entre uno menos p a la menos s. Ahí, chamo, ya están metidos los primos. ¿Crees que esto es magia? Es puro teorema fundamental de la aritmética.`

const S_CONT = `Ahora, Morty, la serie solo vive en el semiplano parte real mayor que uno. Para salir del portal hacemos continuación analítica.
Paso uno: la función eta de Dirichlet, la serie alternada, uno menos un medio a la s más un tercio a la s, y así. Esa converge para parte real mayor que cero,
y cumple eta de s igual a uno menos dos a la uno menos s, por zeta de s. Despejas zeta y ya llegaste a la franja.
Paso dos: la ecuación funcional. Zeta de s es igual a dos a la s, por pi a la s menos uno, por seno de pi s entre dos, por gamma de uno menos s, por zeta de uno menos s.
Eso refleja el plano alrededor de la recta parte real igual a un medio y define zeta en todo el plano complejo, excepto un polo simple en s igual a uno, con residuo uno.
La continuación analítica es única, Morty. No hay versiones alternativas de zeta en otras dimensiones. Bueno, en esa no.`

const S_EXAMPLES = `Ejemplos concretos, Morty, presta atención. Zeta de dos es pi al cuadrado entre seis, el problema de Basilea, una serie que sí converge.
Zeta de menos uno es menos un doceavo. ¡Pero ojo! Eso no significa que uno más dos más tres y así sea menos un doceavo. Esa serie diverge.
Menos un doceavo es el valor de la continuación analítica, no de la suma. Quien te diga otra cosa vio demasiados videos.
Ceros triviales: en s igual a menos dos, menos cuatro, menos seis, el seno de pi s entre dos se anula, mientras gamma de uno menos s y zeta de uno menos s son finitos y no nulos. Ahí zeta vale cero.
En s igual a cero, el seno también se anula, pero zeta de uno menos s tiene el polo, se compensan, y zeta de cero es menos un medio.
Los ceros interesantes, los no triviales, viven en la franja crítica, parte real entre cero y uno. Son simétricos respecto a la recta un medio y respecto al eje real.
El primero está en un medio más catorce punto uno tres cuatro siete por i. Usa la calculadora, Morty. Mueve sigma a cero punto tres a esa misma altura y verás que ya no es cero.`

/* ───────────────────────────── Lección 2 ───────────────────────────── */

const S_RH = `La Hipótesis de Riemann, Morty, dicha con precisión: todo cero no trivial de zeta tiene parte real exactamente igual a un medio.
En la formulación de Mathlib: para todo s complejo con zeta de s igual a cero, que no sea de la forma menos dos por n más uno, y distinto de uno, la parte real de s es un medio.
No dice que haya ceros en la recta. Eso ya lo sabía Hardy en mil novecientos catorce: hay infinitos. Dice que no hay ninguno fuera. Ni uno. En ninguna altura.
Mira la gráfica del módulo de zeta sobre la recta crítica: cada vez que toca el piso hay un cero. Entre cero y sesenta hay trece.`

const S_EXPLICIT = `Ahora la parte bonita, Morty, la conexión con los primos. La fórmula explícita de Riemann y von Mangoldt.
Psi de x es la suma de logaritmo de p sobre todas las potencias de primos p a la k menores o iguales que x. Es una escalera.
La fórmula dice: psi de x es igual a x, menos la suma sobre todos los ceros no triviales rho de x a la rho entre rho, menos logaritmo de dos pi, menos un medio de logaritmo de uno menos x a la menos dos.
Cada par de ceros conjugados, rho igual a un medio más o menos i gamma, aporta un término dos raíz de x entre módulo de rho, por coseno de gamma por logaritmo de x menos el argumento de rho.
Es una onda armónica, chamo, una nota musical en la escala logarítmica, con frecuencia gamma y amplitud raíz de x entre módulo de rho.
Mueve el deslizador: con cero ceros ves solo la recta. Con diez, veinte, treinta ceros aparecen los escalones de los primos. Los ceros son el espectro de los primos.
Y aquí está el punto: si un cero tuviera parte real beta mayor que un medio, su onda crecería como x a la beta, no como raíz de x. Rompería el equilibrio.`

const S_PI = `Lo mismo para contar primos, Morty. Pi de x cuenta los primos hasta x, y la integral logarítmica, Li de x, es la integral de dos a x de de t entre logaritmo de t.
Von Koch demostró en mil novecientos uno que la Hipótesis de Riemann es equivalente a que pi de x sea Li de x más un error de orden raíz de x por logaritmo de x.
Y Schoenfeld dio la constante: si la hipótesis es cierta, el error es menor que uno entre ocho pi, por raíz de x, por logaritmo de x, para x mayor o igual que dos mil seiscientos cincuenta y siete.
La tabla la calcula tu navegador con una criba. Hasta un millón hay setenta y ocho mil cuatrocientos noventa y ocho primos, y Li se pasa por unos ciento veintiocho. Dentro de la cota, como debe ser.`

/* ───────────────────────────── Lección 3 ───────────────────────────── */

const S_STATUS = `Antes de abrir el capó, Morty, el estado real. El veinte de noviembre de dos mil veintiséis, Levent Alpöge anunció una prueba formal en Lean de la Hipótesis de Riemann y de la Hipótesis Generalizada para funciones L de Dirichlet.
El veinticinco de noviembre apareció una versión condensada. Dos kernels independientes aceptaron la prueba completa, y los cinco teoremas coinciden con el reto canónico sobre Mathlib.
Pero la matemática todavía no ha sido arbitrada por pares. Una máquina verificó la lógica; la comunidad apenas está leyendo qué dice. No confundas verificado con entendido, chamo.`

const S_ARCH = `La arquitectura, Morty. El argumento condensado se organiza en ocho capítulos.
Uno: los teoremas finales y en qué hay que confiar. Dos: de una cota unilateral para los primos a un semiplano libre de ceros. Tres: los datos, parámetros, cuerpos y escalas. Cuatro: alturas y retículos torcidos.
Cinco: Teorema A, formas cortas, con una identidad tipo seesaw para una cadena de levantamientos theta. Seis: Teorema B, suficientes formas. Siete: Teorema C, las formas íntegras son largas. Ocho: los giros, congruencias, grupos de Selmer y levantamiento.
La cima: una desigualdad principal que enfrenta los teoremas A y B contra el C, da una cota de un solo lado para el resto de una suma ponderada de primos.
Luego el criterio unilateral de Landau, sobre series de Dirichlet con coeficientes no negativos, prohíbe ceros de cualquier función L de Dirichlet con parte real mayor que un medio. Eso es el teorema L Function ne zero of half lt re.
Y la ecuación funcional refleja: si no hay ceros a la derecha de un medio, tampoco a la izquierda dentro de la franja. Resultado: todos en la recta. Eso es L Function eq zero re, la Hipótesis Generalizada, y como caso particular, la de Riemann.
Las formas automórficas y los levantamientos theta son el lenguaje de los capítulos cinco a ocho; en la teoría general de funciones L automórficas, las integrales de Rankin Selberg cumplen un papel parecido, fabricar funciones L como integrales de formas automórficas.`

const S_LEAN = `¿Cómo se traduce un teorema a Lean, Morty? Un teorema es un tipo, y una prueba es un término de ese tipo. Así de simple, así de brutal.
Mathlib define RiemannHypothesis como una proposición: para todo s complejo, si riemannZeta de s es cero, si s no es menos dos por n más uno, y si s es distinto de uno, entonces la parte real de s es un medio.
El archivo Main de la prueba dice: theorem riemannHypothesis, dos puntos, RiemannHypothesis, dos puntos igual, New punto zeta zeros on line aplicado a New punto grh. Una línea.
Todo el trabajo está en grh, millones de pasos más abajo, y el kernel de Lean revisa cada uno. Sin huecos humanos, sin confía en mí, sin sorry. Bueno, el archivo Challenge sí tiene sorry, a propósito, para comparar enunciados.
Sobre el tamaño: circula que el artefacto original era gigantesco, del orden de millones de líneas, y la versión condensada mucho más compacta. Yo no repito números que no conté, Morty. El Atlas indexa diez mil novecientas sesenta y siete declaraciones en la versión condensada. Cuenta tú con wc menos ele.`

const LEAN_RH = `-- Mathlib (NumberTheory/LSeries/RiemannZeta): la HIPÓTESIS es una proposición, un tipo Prop.
-- "Para todo s, si ζ(s) = 0, s no es cero trivial y s ≠ 1, entonces Re s = 1/2."
def RiemannHypothesis : Prop :=
  ∀ (s : ℂ) (_ : riemannZeta s = 0) (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1), s.re = 1 / 2

-- src/Main.lean (leanprover-community/riemann-hypothesis), línea 4, tal cual:
-- probar el teorema = construir un TÉRMINO de ese tipo.
theorem riemannHypothesis : RiemannHypothesis := New.zeta_zeros_on_line New.grh
--        ^ nombre              ^ enunciado (tipo)    ^ prueba (término): la GRH + ecuación funcional`

const LEAN_GRH = `-- Ilustrativo: así se lee el enunciado de GRH para Dirichlet en src/Statements.lean
-- (reconstruido de la descripción del Atlas; consulta el archivo para el texto exacto).
def DirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2

-- src/Main.lean, línea 10, tal cual:
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := New.zeros_on_line New.grh

-- Challenge.lean: los MISMOS enunciados con sorry. Si las firmas coinciden,
-- nadie "redefinió" ζ ni L(s, χ) para hacer trampa.
-- theorem riemannHypothesis : RiemannHypothesis := sorry`

const LEAN_TOY = `-- Ejemplo didáctico: de matemática "de pizarrón" a firma de tipo.
-- Pizarrón: "ζ(2) = π²/6" y "ζ se anula en −2, −4, −6, …"
open Real in
example : riemannZeta 2 = (π : ℂ) ^ 2 / 6 := riemannZeta_two

example (n : ℕ) : riemannZeta (-2 * (n + 1)) = 0 := riemannZeta_neg_two_mul_nat_add_one n
-- Los nombres de los lemas son de Mathlib y pueden cambiar entre versiones.`

const CHAPTERS = [
  ['I', 'Los teoremas, y en qué hay que confiar'],
  ['II', 'De una cota unilateral para primos a un semiplano libre de ceros'],
  ['III', 'Los datos: parámetros, cuerpos y escalas'],
  ['IV', 'Alturas y retículos torcidos'],
  ['V', 'Teorema A: formas cortas (identidad seesaw, levantamientos theta)'],
  ['VI', 'Teorema B: suficientes formas'],
  ['VII', 'Teorema C: las formas íntegras son largas'],
  ['VIII', 'Los giros: congruencias, grupos de Selmer, levantamiento'],
]

const FINAL_THEOREMS = [
  ['riemannHypothesis', 'RiemannHypothesis de Mathlib'],
  ['riemannZeta_eq_zero_re', 'el mismo enunciado, escrito sin la definición de Mathlib'],
  ['LFunction_ne_zero_of_half_lt_re', 'L(s, χ) ≠ 0 si Re s > 1/2 (salvo χ principal en s = 1)'],
  ['LFunction_eq_zero_re', 'todo cero de L(s, χ) con 0 < Re s < 1 tiene Re s = 1/2 (GRH)'],
  ['LFunction_eq_zero_re_of_isPrimitive', 'caso particular para caracteres primitivos'],
]

export default function Academia() {
  return (
    <div>
      <header className="lab-grid rounded-2xl border border-portal/25 bg-lab/70 p-6 glow md:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-electric">Academia Interdimensional de Rick</p>
        <h1 className="mt-1 font-mono text-3xl font-bold text-white md:text-4xl">La Matemática Detrás</h1>
        <p className="mt-3 max-w-3xl text-gray-300">
          “¿Crees que esto es magia, chamo? Es puro análisis complejo.” Tres lecciones con fórmulas, demos que calculan en tu
          navegador y un botón de narración en cada bloque.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <SpeakButton id="academia-intro" text={INTRO_SPEECH} />
          <VoiceControls compact />
        </div>
        <nav className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
          <a href="#l1" onClick={(e) => { e.preventDefault(); document.getElementById('l1')?.scrollIntoView({ behavior: 'smooth' }) }} className="rounded border border-white/15 px-2 py-1 hover:border-portal hover:text-portal">1 · ζ(s) y continuación</a>
          <a href="#l2" onClick={(e) => { e.preventDefault(); document.getElementById('l2')?.scrollIntoView({ behavior: 'smooth' }) }} className="rounded border border-white/15 px-2 py-1 hover:border-portal hover:text-portal">2 · Recta crítica y primos</a>
          <a href="#l3" onClick={(e) => { e.preventDefault(); document.getElementById('l3')?.scrollIntoView({ behavior: 'smooth' }) }} className="rounded border border-white/15 px-2 py-1 hover:border-portal hover:text-portal">3 · La prueba en Lean 4</a>
        </nav>
      </header>

      <div className="mt-10">
        {/* ─────────── Lección 1 ─────────── */}
        <div id="l1" className="scroll-mt-32">
          <Chapter n="1" title="La función zeta de Riemann ζ(s) y la continuación analítica">
            <Block id="l1-series" title="1.1 · La serie y el producto de Euler" speech={S_SERIES}
              rick="Escucha bien, Morty: la zeta empieza como una suma infinita, pero solo vive en un semiplano. Fuera de ahí, la serie es basura divergente.">
              <M display>{'\\zeta(s)=\\sum_{n=1}^{\\infty}\\frac{1}{n^{s}},\\qquad \\operatorname{Re}(s)>1.'}</M>
              <p><Tex>{'Con $s=\\sigma+it$: $n^{-s}=n^{-\\sigma}e^{-it\\log n}$ y $|e^{-it\\log n}|=1$, así que $|n^{-s}|=n^{-\\sigma}$. La serie converge absolutamente si y solo si $\\sigma>1$; la parte imaginaria $t$ solo rota cada término. En $s=1$ es la serie armónica: diverge.'}</Tex></p>
              <M display>{'\\zeta(s)=\\prod_{p\\ \\text{primo}}\\frac{1}{1-p^{-s}},\\qquad \\operatorname{Re}(s)>1 \\quad\\text{(Euler).}'}</M>
              <p><Tex>{'El producto es la factorización única en primos escrita analíticamente. Consecuencia: $\\zeta(s)\\neq 0$ para $\\operatorname{Re}(s)>1$ (un producto convergente de factores no nulos).'}</Tex></p>
            </Block>

            <Block id="l1-cont" title="1.2 · Continuación analítica: eta de Dirichlet y ecuación funcional" speech={S_CONT} accent="electric"
              rick="Para salir del semiplano no necesitas pistola de portales: necesitas continuación analítica. Y es única, así que no inventes.">
              <M display>{'\\eta(s)=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n^{s}}=\\bigl(1-2^{1-s}\\bigr)\\zeta(s),\\qquad \\operatorname{Re}(s)>0.'}</M>
              <p><Tex>{'Despejando $\\zeta(s)=\\eta(s)/(1-2^{1-s})$ se llega a la franja $0<\\operatorname{Re}(s)\\le 1$ (en $\\operatorname{Re}(s)=1$, $s\\neq1$, los ceros de $1-2^{1-s}$ son removibles). Después, la ecuación funcional cubre todo el plano:'}</Tex></p>
              <M display>{'\\zeta(s)=2^{s}\\,\\pi^{s-1}\\,\\sin\\!\\Bigl(\\frac{\\pi s}{2}\\Bigr)\\,\\Gamma(1-s)\\,\\zeta(1-s).'}</M>
              <p><Tex>{'Forma simétrica: con $\\xi(s)=\\tfrac12 s(s-1)\\pi^{-s/2}\\Gamma(s/2)\\zeta(s)$ (entera) se tiene $\\xi(s)=\\xi(1-s)$. Resultado: $\\zeta$ es meromorfa en $\\mathbb{C}$ con un único polo, simple, en $s=1$, de residuo $1$.'}</Tex></p>
            </Block>

            <Block id="l1-ex" title="1.3 · Ejemplos: valores reales, complejos, ceros triviales y franja crítica" speech={S_EXAMPLES}
              rick="ζ(−1) = −1/12 NO significa que 1+2+3+… = −1/12. La serie diverge; −1/12 es la continuación. Si alguien te dice lo contrario, bórrale la memoria.">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] font-mono text-sm">
                  <thead className="text-left text-xs text-gray-500"><tr><th className="py-1">s</th><th>ζ(s)</th><th>Por qué</th></tr></thead>
                  <tbody className="[&_td]:py-1.5 [&_td]:pr-3 [&_tr]:border-t [&_tr]:border-white/5">
                    <tr><td><M>{'2'}</M></td><td><M>{'\\pi^2/6\\approx1.644934'}</M></td><td className="text-gray-400">serie convergente (Basilea)</td></tr>
                    <tr><td><M>{'4'}</M></td><td><M>{'\\pi^4/90\\approx1.082323'}</M></td><td className="text-gray-400">serie convergente</td></tr>
                    <tr><td><M>{'1'}</M></td><td><M>{'\\infty'}</M></td><td className="text-gray-400">polo simple, residuo 1</td></tr>
                    <tr><td><M>{'1/2'}</M></td><td><M>{'\\approx-1.460354'}</M></td><td className="text-gray-400">continuación (la serie diverge)</td></tr>
                    <tr><td><M>{'0'}</M></td><td><M>{'-1/2'}</M></td><td className="text-gray-400">el polo de ζ(1−s) cancela el cero de sin(πs/2)</td></tr>
                    <tr><td><M>{'-1'}</M></td><td><M>{'-1/12'}</M></td><td className="text-gray-400"><Tex>{'$\\zeta(-n)=-B_{n+1}/(n+1)$'}</Tex></td></tr>
                    <tr><td><M>{'-2,-4,-6,\\dots'}</M></td><td><M>{'0'}</M></td><td className="text-gray-400">ceros triviales: <Tex>{'$\\sin(\\pi s/2)=0$'}</Tex></td></tr>
                    <tr><td><M>{'\\tfrac12+14.1347\\ldots i'}</M></td><td><M>{'0'}</M></td><td className="text-gray-400">primer cero no trivial</td></tr>
                  </tbody>
                </table>
              </div>
              <p><Tex>{'Los ceros no triviales están en la franja crítica $0<\\operatorname{Re}(s)<1$: no hay ceros con $\\operatorname{Re}(s)>1$ (producto de Euler), ni con $\\operatorname{Re}(s)=1$ (Hadamard–de la Vallée Poussin, 1896, equivalente al Teorema de los Números Primos), y por la ecuación funcional los únicos con $\\operatorname{Re}(s)\\le0$ son los triviales. Si $\\rho$ es cero, también lo son $\\bar\\rho$, $1-\\rho$ y $1-\\bar\\rho$.'}</Tex></p>
              <ZetaCalculator />
            </Block>
          </Chapter>
        </div>

        {/* ─────────── Lección 2 ─────────── */}
        <div id="l2" className="scroll-mt-32">
          <Chapter n="2" title="La recta crítica Re(s) = 1/2 y los números primos">
            <Block id="l2-rh" title="2.1 · Qué afirma exactamente la Hipótesis de Riemann" speech={S_RH} accent="electric"
              rick="No dice que haya ceros en la recta, Morty. Eso es viejo. Dice que no hay NI UNO fuera. A ninguna altura. En ninguna dimensión.">
              <M display>{'\\zeta(\\rho)=0,\\ \\ 0<\\operatorname{Re}(\\rho)<1\\ \\Longrightarrow\\ \\operatorname{Re}(\\rho)=\\tfrac12.'}</M>
              <p><Tex>{'Hardy (1914) probó que hay infinitos ceros sobre la recta; numéricamente se han verificado billones de ceros en ella. Ninguna de las dos cosas es una prueba: la hipótesis es sobre todos los ceros.'}</Tex></p>
              <CriticalLinePlot />
            </Block>

            <Block id="l2-explicit" title="2.2 · Fórmula explícita de Riemann–von Mangoldt: los ceros como ondas" speech={S_EXPLICIT}
              rick="Cada cero es una nota musical, chamo. Junta suficientes notas y la sinfonía son los números primos.">
              <M display>{'\\psi(x)=\\sum_{p^k\\le x}\\log p,\\qquad \\psi_0(x)=x-\\sum_{\\rho}\\frac{x^{\\rho}}{\\rho}-\\log(2\\pi)-\\tfrac12\\log\\!\\bigl(1-x^{-2}\\bigr)\\quad (x>1).'}</M>
              <p><Tex>{'La suma recorre los ceros no triviales emparejados $\\rho,\\bar\\rho$ en orden de $|\\operatorname{Im}\\rho|$ (converge condicionalmente); $\\psi_0$ promedia el salto en las potencias de primos. Si $\\rho=\\tfrac12+i\\gamma$, cada par aporta'}</Tex></p>
              <M display>{'\\frac{x^{\\rho}}{\\rho}+\\frac{x^{\\bar\\rho}}{\\bar\\rho}=\\frac{2\\sqrt{x}}{|\\rho|}\\cos\\!\\bigl(\\gamma\\log x-\\arg\\rho\\bigr),'}</M>
              <p><Tex>{'una onda en la escala $\\log x$ con frecuencia $\\gamma$ y amplitud $2\\sqrt{x}/|\\rho|$. Si existiera un cero con $\\operatorname{Re}\\rho=\\beta>\\tfrac12$, su onda crecería como $x^{\\beta}$: la HR equivale a $\\psi(x)=x+O(\\sqrt{x}\\log^2 x)$.'}</Tex></p>
              <ExplicitFormulaPlot />
            </Block>

            <Block id="l2-pi" title="2.3 · π(x) frente a Li(x)" speech={S_PI} accent="electric"
              rick="Li(x) es la mejor apuesta suave para contar primos. La HR te dice qué tan mal puede equivocarse: no más que raíz de x por log x.">
              <M display>{'\\pi(x)=\\#\\{p\\le x\\},\\qquad \\mathrm{Li}(x)=\\int_{2}^{x}\\frac{dt}{\\log t}.'}</M>
              <p><Tex>{'Von Koch (1901): la HR es equivalente a $\\pi(x)=\\mathrm{Li}(x)+O(\\sqrt{x}\\log x)$. El paso de $\\psi$ a $\\pi$ es sumación por partes: $\\pi(x)=\\int_2^x \\frac{d\\theta(t)}{\\log t}$ con $\\theta(x)=\\psi(x)+O(\\sqrt x)$.'}</Tex></p>
              <PrimeTable />
            </Block>
          </Chapter>
        </div>

        {/* ─────────── Lección 3 ─────────── */}
        <div id="l3" className="scroll-mt-32">
          <Chapter n="3" title="La arquitectura de la demostración en Lean 4 (8 capítulos y la GRH)">
            <Block id="l3-status" title="3.0 · Estado honesto de la prueba" speech={S_STATUS}
              rick="Verificado por una máquina no es lo mismo que entendido por la humanidad, Morty. Ambas cosas importan.">
              <ul className="list-disc space-y-1 pl-6">
                <li>20-nov-2026: Levent Alpöge anuncia una prueba formal en Lean de RH y de GRH para funciones L de Dirichlet.</li>
                <li>25-nov-2026: aparece la versión condensada; el repositorio comunitario se basa en ella.</li>
                <li>Según el Atlas, dos kernels independientes aceptaron la prueba completa y los cinco teoremas coinciden con el reto canónico sobre Mathlib.</li>
                <li><strong className="text-yellow-200">La matemática aún no ha sido arbitrada por pares.</strong></li>
              </ul>
            </Block>

            <Block id="l3-arch" title="3.1 · Del enunciado a la cima: 8 capítulos" speech={S_ARCH} accent="electric"
              rick="Formas automórficas, levantamientos theta, grupos de Selmer… todo eso para decir que una función no se anula. Bienvenido a la teoría de números, chamo.">
              <div className="grid gap-2 sm:grid-cols-2">
                {CHAPTERS.map(([n, t]) => (
                  <div key={n} className="flex gap-3 rounded-lg border border-white/10 bg-black/30 p-3">
                    <span className="font-mono text-lg font-bold text-portal">{n}</span>
                    <span className="text-sm">{t}</span>
                  </div>
                ))}
              </div>
              <p><strong className="font-mono text-electric">La cadena lógica (Capítulo I, según el Atlas):</strong></p>
              <ol className="list-decimal space-y-2 pl-6">
                <li><Tex>{'Desigualdad principal $(\\star)$: para datos admisibles $D$, $m\\cdot\\operatorname{rem}(D)\\le(\\log b)^2\\cdot\\mathcal B(D)$, enfrentando los Teoremas A–B (familia larga de formas cortas) contra el Teorema C (el covolumen es al menos la cantidad principal).'}</Tex></li>
                <li><Tex>{'Cota unilateral: el resto de una suma ponderada de primos satisface $R(x)\\le x^{8\\varepsilon-1/2}$ para $x$ grande (cota de un solo lado, no en valor absoluto).'}</Tex></li>
                <li><Tex>{'Criterio de Landau: una serie de Dirichlet con coeficientes no negativos tiene una singularidad real en su abscisa de convergencia. Aplicado a la cota unilateral, excluye ceros con $\\operatorname{Re}s>\\tfrac12$ (el Atlas indica la clase $N_0/2-1$ módulo $N_0=18480q$). Esto es '}</Tex><code className="font-mono text-portal">LFunction_ne_zero_of_half_lt_re</code>.</li>
                <li><Tex>{'Ecuación funcional: si $L(\\rho,\\chi)=0$ con $0<\\operatorname{Re}\\rho<\\tfrac12$, entonces $L(1-\\bar\\rho,\\chi)=0$ y $\\operatorname{Re}(1-\\bar\\rho)>\\tfrac12$, contradicción. Todos los ceros de la franja quedan en $\\operatorname{Re}s=\\tfrac12$: GRH, y con $\\chi$ trivial, la HR.'}</Tex></li>
              </ol>
              <p className="text-sm text-gray-400">
                <Tex>{'Contexto: en la teoría de funciones $L$ automórficas, herramientas como las integrales de Rankin–Selberg y los levantamientos theta construyen funciones $L$ como integrales de formas automórficas. En esta prueba, el Capítulo V usa una identidad seesaw para una cadena de levantamientos theta; el detalle de qué resultados clásicos se citan está en el blueprint y en el catálogo del Atlas.'}</Tex>
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-sm">
                  <thead className="text-left font-mono text-xs text-gray-500"><tr><th className="py-1 pr-3">Teorema en src/Main.lean</th><th>Qué dice</th></tr></thead>
                  <tbody>
                    {FINAL_THEOREMS.map(([n, d]) => (
                      <tr key={n} className="border-t border-white/5">
                        <td className="py-1.5 pr-3 font-mono text-portal">{n}</td>
                        <td className="py-1.5 text-gray-300">{d}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>

            <Block id="l3-lean" title="3.2 · De la pizarra a Lean 4: un teorema es un tipo" speech={S_LEAN}
              rick="En Lean, probar es construir. Si el término no tiene el tipo exacto, el kernel te escupe. No hay 'confía en mí'.">
              <p><Tex>{'Correspondencia de Curry–Howard: una proposición es un tipo en $\\texttt{Prop}$ y una prueba es un término de ese tipo. El kernel de Lean comprueba el tipo de cada término hasta los axiomas ($\\texttt{propext}$, $\\texttt{Quot.sound}$, $\\texttt{Classical.choice}$).'}</Tex></p>
              <LeanCode title="RiemannHypothesis.lean — enunciado y prueba de una línea" code={LEAN_RH} />
              <LeanCode title="GRH.lean — Dirichlet y el reto (Challenge.lean)" code={LEAN_GRH} />
              <LeanCode title="Pizarron.lean — ejemplos didácticos con Mathlib" code={LEAN_TOY} />
              <div className="rounded-lg border border-yellow-400/30 bg-yellow-400/5 p-3 text-sm text-yellow-100/90">
                <strong className="font-mono text-yellow-300">Sobre el tamaño:</strong> circulan cifras como “~17 millones de líneas” para el
                artefacto original y “~112 mil” para la versión condensada; este sitio <em>no</em> las ha verificado. Dato verificable:
                el Atlas indexa <strong>10,967 declaraciones</strong> de la prueba condensada en 8 capítulos. Para contar líneas tú mismo,
                clona el repositorio comunitario y ejecuta <code className="font-mono">find src -name '*.lean' | xargs wc -l</code>.
              </div>
            </Block>
          </Chapter>
        </div>
      </div>
    </div>
  )
}
