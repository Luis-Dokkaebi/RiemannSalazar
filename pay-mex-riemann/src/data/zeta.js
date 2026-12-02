/*
 * Matemática numérica para las demos de la Academia.
 * Números complejos como [re, im].
 */

// Partes imaginarias γ de los primeros 30 ceros no triviales ρ = 1/2 + iγ.
export const ZETA_ZEROS = [
  14.134725142, 21.022039639, 25.010857580, 30.424876126, 32.935061588,
  37.586178159, 40.918719012, 43.327073281, 48.005150881, 49.773832478,
  52.970321478, 56.446247697, 59.347044003, 60.831778525, 65.112544048,
  67.079810529, 69.546401711, 72.067157674, 75.704690699, 77.144840069,
  79.337375020, 82.910380854, 84.735492981, 87.425274613, 88.809111208,
  92.491899271, 94.651344041, 95.870634228, 98.831194218, 101.317851006,
]

const add = (a, b) => [a[0] + b[0], a[1] + b[1]]
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]]
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]
const div = (a, b) => {
  const d = b[0] * b[0] + b[1] * b[1]
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]
}
const cexp = (a) => { const r = Math.exp(a[0]); return [r * Math.cos(a[1]), r * Math.sin(a[1])] }
const csin = (a) => [Math.sin(a[0]) * Math.cosh(a[1]), Math.cos(a[0]) * Math.sinh(a[1])]
/** base real positiva elevada a exponente complejo */
const rpow = (base, s) => cexp([s[0] * Math.log(base), s[1] * Math.log(base)])
export const cabs = (a) => Math.hypot(a[0], a[1])

// Lanczos (g = 7, n = 9)
const LG = 7
const LC = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61502916214059, 12.507343278686905, -0.13857109526572012,
  9.9843695780195716e-6, 1.5056327351493116e-7,
]
export function cgamma(z) {
  if (z[0] < 0.5) {
    // Reflexión: Γ(z) Γ(1−z) = π / sin(πz)
    return div([Math.PI, 0], mul(csin([Math.PI * z[0], Math.PI * z[1]]), cgamma([1 - z[0], -z[1]])))
  }
  const zz = [z[0] - 1, z[1]]
  let x = [LC[0], 0]
  for (let i = 1; i < LG + 2; i++) x = add(x, div([LC[i], 0], [zz[0] + i, zz[1]]))
  const t = [zz[0] + LG + 0.5, zz[1]]
  // sqrt(2π) · t^(zz+1/2) · e^(−t) · x
  const logt = [Math.log(cabs(t)), Math.atan2(t[1], t[0])]
  const pw = cexp(mul([zz[0] + 0.5, zz[1]], logt))
  return mul(mul([Math.sqrt(2 * Math.PI), 0], pw), mul(cexp([-t[0], -t[1]]), x))
}

// Coeficientes de Borwein para la función eta de Dirichlet.
const BN = 90
const BD = (() => {
  const d = new Array(BN + 1)
  let term = 1 // i = 0: n·(n−1)!/(n!·0!) = 1
  let sum = term
  d[0] = sum
  for (let i = 0; i < BN; i++) {
    term *= (4 * (BN + i) * (BN - i)) / ((2 * i + 1) * (2 * i + 2))
    sum += term
    d[i + 1] = sum
  }
  return d
})()

/** η(s) = Σ (−1)^(n−1) n^(−s), válida para Re(s) > 0 (algoritmo de Borwein). */
function eta(s) {
  let acc = [0, 0]
  const dn = BD[BN]
  for (let k = 0; k < BN; k++) {
    const c = ((k % 2 === 0 ? 1 : -1) * (BD[k] - dn)) / dn
    const p = rpow(k + 1, [-s[0], -s[1]])
    acc = add(acc, [c * p[0], c * p[1]])
  }
  return [-acc[0], -acc[1]]
}

/** ζ(s) para s complejo, s ≠ 1, por continuación analítica. */
export function zeta(s) {
  if (s[0] === 1 && s[1] === 0) return [Infinity, 0]
  if (s[0] === 0 && s[1] === 0) return [-0.5, 0] // el polo de ζ(1−s) cancela el cero de sin(πs/2)
  if (s[0] >= 0.5) {
    // ζ(s) = η(s) / (1 − 2^(1−s))
    return div(eta(s), sub([1, 0], rpow(2, [1 - s[0], -s[1]])))
  }
  // Ecuación funcional: ζ(s) = 2^s π^(s−1) sin(πs/2) Γ(1−s) ζ(1−s)
  const oneMinus = [1 - s[0], -s[1]]
  let r = rpow(2, s)
  r = mul(r, rpow(Math.PI, [s[0] - 1, s[1]]))
  r = mul(r, csin([(Math.PI * s[0]) / 2, (Math.PI * s[1]) / 2]))
  r = mul(r, cgamma(oneMinus))
  return mul(r, zeta(oneMinus))
}

/** ψ(x) = Σ_{p^k ≤ x} log p (función de Chebyshev). */
export function makePsi(limit) {
  const sieve = new Uint8Array(limit + 1)
  const pk = [] // [p^k, log p]
  for (let i = 2; i <= limit; i++) {
    if (sieve[i]) continue
    for (let j = i * i; j <= limit; j += i) sieve[j] = 1
    for (let q = i; q <= limit; q *= i) pk.push([q, Math.log(i)])
  }
  pk.sort((a, b) => a[0] - b[0])
  return (x) => {
    let s = 0
    for (const [q, l] of pk) { if (q > x) break; s += l }
    return s
  }
}

/** Fórmula explícita truncada: ψ₀(x) ≈ x − Σ_{|γ|≤T} x^ρ/ρ − log 2π − ½ log(1 − x^(−2)). */
export function psiExplicit(x, nZeros) {
  const L = Math.log(x)
  const sx = Math.sqrt(x)
  let s = x - Math.log(2 * Math.PI) - 0.5 * Math.log(1 - 1 / (x * x))
  for (let k = 0; k < nZeros; k++) {
    const g = ZETA_ZEROS[k]
    // x^ρ/ρ + x^ρ̄/ρ̄ = 2√x (½cos(γL) + γ sin(γL)) / (¼ + γ²)
    s -= (2 * sx * (0.5 * Math.cos(g * L) + g * Math.sin(g * L))) / (0.25 + g * g)
  }
  return s
}

const EULER_GAMMA = 0.5772156649015329
/** Integral logarítmica li(x) (serie de Ramanujan), x > 1. */
export function li(x) {
  const L = Math.log(x)
  let sum = 0
  let fact = 1
  let inner = 0
  for (let n = 1; n < 200; n++) {
    fact *= n
    if ((n - 1) % 2 === 0) inner += 1 / (n) // k = (n−1)/2 → 1/(2k+1) = 1/n
    const term = ((n % 2 === 1 ? 1 : -1) * Math.pow(L, n)) / (fact * Math.pow(2, n - 1)) * inner
    sum += term
    if (Math.abs(term) < 1e-17 * Math.abs(sum) && n > 10) break
  }
  return EULER_GAMMA + Math.log(L) + Math.sqrt(x) * sum
}
/** Li(x) = ∫₂ˣ dt / log t */
export const Li = (x) => li(x) - li(2)

/** π(x) para varias potencias de 10 (criba). */
export function primeCounts(xs) {
  const limit = Math.max(...xs)
  const sieve = new Uint8Array(limit + 1)
  let count = 0
  const out = {}
  const sorted = [...xs].sort((a, b) => a - b)
  let next = 0
  for (let i = 2; i <= limit; i++) {
    if (!sieve[i]) {
      count++
      if (i * i <= limit) for (let j = i * i; j <= limit; j += i) sieve[j] = 1
    }
    while (next < sorted.length && sorted[next] === i) out[sorted[next++]] = count
  }
  return out
}
