import * as content from '../data/content'
import * as stores from '../data/stores'
import { EN } from './en'

export type Lang = 'es' | 'en'

let lang: Lang = 'es'

const clean = (text: string) => text.replace(/\s+/g, ' ').trim()
const DICTIONARY = new Map(Object.entries(EN).map(([es, en]) => [clean(es), en]))

/** Textos que llevan un número o un nombre adentro */
const PATTERNS: [RegExp, (...m: string[]) => string][] = [
  [/^Siguiente: (.+)$/, (_, next) => `Next: ${t(next)}`],
  [/^(\d+) puntos? de venta(.*)$/, (_, n, rest) => `${n} point${n === '1' ? '' : 's'} of sale${rest}`],
  [/^Tienda (.+)$/, (_, name) => `${name} store`],
  [/^Productos (.+)$/, (_, name) => `${name} products`],
  [/^Evento (.+)$/, (_, name) => `${name} event`],
]

/** Traduce un texto al idioma elegido (si no está en el diccionario, lo deja igual) */
export function t(text: string): string {
  if (lang === 'es' || !text.trim()) return text
  const key = clean(text)
  let result = DICTIONARY.get(key)
  if (result === undefined) {
    const pattern = PATTERNS.find(([regex]) => regex.test(key))
    if (!pattern) return text
    result = key.replace(pattern[0], pattern[1] as (...m: string[]) => string)
  }
  // Conserva los espacios del inicio y del final
  return text.match(/^\s*/)![0] + result + text.match(/\s*$/)![0]
}

/** Cambia los textos de content.ts y stores.ts una sola vez, antes de mostrar el sitio */
function translateData(value: unknown) {
  if (Array.isArray(value)) {
    value.forEach((item, i) => (typeof item === 'string' ? (value[i] = t(item)) : translateData(item)))
  } else if (value && Object.getPrototypeOf(value) === Object.prototype) {
    const record = value as Record<string, unknown>
    for (const key of Object.keys(record)) {
      // Las rutas de imágenes y los ids nunca se traducen
      if (['src', 'file', 'logo', 'image', 'images', 'events', 'id'].includes(key)) continue
      if (typeof record[key] === 'string') record[key] = t(record[key] as string)
      else translateData(record[key])
    }
  }
}

const ATTRIBUTES = ['alt', 'aria-label', 'title', 'placeholder']

/** Traduce lo que React dibuja en pantalla (títulos, botones, textos fijos de cada sección) */
function translateNode(node: Node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const translated = t(node.nodeValue ?? '')
    if (translated !== node.nodeValue) node.nodeValue = translated
    return
  }
  if (!(node instanceof Element)) return
  for (const name of ATTRIBUTES) {
    const value = node.getAttribute(name)
    if (value && t(value) !== value) node.setAttribute(name, t(value))
  }
  node.childNodes.forEach(translateNode)
}

/** Se llama una vez desde la pantalla de idioma */
export function setLanguage(next: Lang) {
  lang = next
  document.documentElement.lang = next
  if (next === 'es') return

  document.title = 'Grupo ImpoHogar | Partners in your growth'
  Object.values(content).forEach(translateData)
  Object.values(stores).forEach(translateData)

  new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'childList') m.addedNodes.forEach(translateNode)
      else translateNode(m.target)
    }
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRIBUTES,
  })
  translateNode(document.body)
}
