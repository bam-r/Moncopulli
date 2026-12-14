const pad = (n) => String(n).padStart(2, '0')
const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

const fmtEntero = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 })
const fmtDecimal = new Intl.NumberFormat('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const fmtAuto = new Intl.NumberFormat('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
const fmtPct1 = new Intl.NumberFormat('es-CL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const fmtPct2 = new Intl.NumberFormat('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const num = (v) => fmtDecimal.format(Number(v ?? 0))
export const numAuto = (v) => fmtAuto.format(Number(v ?? 0))
export const miles = (v) => fmtEntero.format(Math.round(Number(v ?? 0)))
export const pesos = (v) => {
  const n = Math.round(Number(v ?? 0))
  return `${n < 0 ? '−' : ''}$${fmtEntero.format(Math.abs(n))}`
}
export const pct = (v, { signo = false, decimales = 1 } = {}) => {
  const n = Number(v ?? 0)
  const limpio = Math.abs(n) < 1e-9 ? 0 : n
  const prefijo = signo && limpio > 0 ? '+' : limpio < 0 ? '−' : ''
  const formateador = decimales === 2 ? fmtPct2 : decimales === 0 ? fmtEntero : fmtPct1
  return `${prefijo}${formateador.format(Math.abs(limpio))}%`
}

export const dmy = (d) => `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`
export const hm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`

export function parseDate(s) {
  if (s instanceof Date) return s
  if (typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const [y, m, d] = s.split('-').map(Number)
    return new Date(y, m - 1, d)
  }
  return new Date(s)
}

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
export const diasDesdeHoy = (d) => Math.round((startOfDay(new Date()) - startOfDay(d)) / 86400000)

export function cuando(d, conHora = true) {
  const dias = diasDesdeHoy(d)
  const h = conHora ? `, ${hm(d)}` : ''
  if (dias === 0) return `Hoy${h}`
  if (dias === 1) return `Ayer${h}`
  return dmy(d)
}

export function ultimoRetiro(d) {
  if (diasDesdeHoy(d) === 0) {
    const h = d.getHours()
    return `Hoy a las ${pad(h % 12 || 12)}:${pad(d.getMinutes())} ${h < 12 ? 'AM' : 'PM'}`
  }
  return `${pad(d.getDate())} ${MESES[d.getMonth()]} ${d.getFullYear()}`
}

export const iniciales = (nombre = '') =>
  nombre.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('')

export const esAdmin = (u) => ['ADMIN', 'ADMINISTRADOR'].includes(String(u?.rol ?? '').toUpperCase())
export const esActivo = (u) => String(u?.estado ?? '').toLowerCase().startsWith('activ')
export const esAnulado = (r) => String(r?.estado ?? '').toLowerCase().startsWith('anul')

// "lunes 16 de noviembre de 2026" y "00:45:12" (para la vista previa de un registro)
export const fechaLarga = (d) => d.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
export const horaCompleta = (d) => d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
