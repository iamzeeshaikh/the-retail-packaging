/**
 * Singular unit word for a product's "Starting from $0.30 per <unit>" line, taken from
 * the product name ("Bakery Bags" -> "bag", "Paper Cups with Lids" -> "cup").
 * Display only: prices, the Offer JSON-LD and the Merchant feed never read this.
 */
const IRREGULAR: Record<string, string> = {
  boxes: 'box', pouches: 'pouch', packaging: 'unit', paper: 'sheet', sheets: 'sheet',
  wraps: 'wrap', mailers: 'mailer', stickers: 'sticker', labels: 'label',
}

export function unitWord(name: string): string {
  const base = name.replace(/\s+with\s+.*$/i, '').trim()
  const last = (base.split(/\s+/).pop() || '').toLowerCase()
  if (!last) return 'unit'
  if (IRREGULAR[last]) return IRREGULAR[last]
  if (/(ch|sh|x|ss)es$/.test(last)) return last.slice(0, -2)
  if (last.endsWith('s') && !last.endsWith('ss')) return last.slice(0, -1)
  return last
}
