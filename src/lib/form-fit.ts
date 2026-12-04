import type { FormFactor } from './taxonomy'
import { FORM_FIT } from '../data/products/form-fit'
import { SPEC_OVERRIDES } from '../data/products/spec-overrides'
import { factsFor } from '../data/products'

/**
 * For products whose name-based form does not describe them (velvet bags on the
 * tote-bag form, CD sleeves on the food-sleeve form, ...), replace every
 * box-type field the page renders with values from that product's own data:
 * FORM_FIT (noun, primary material), its SPEC_OVERRIDES rows (materials,
 * printing, finishes, shipping) and its facts sizeNote. `id` is kept, so
 * traits, layout, minimums and lead times are unchanged. Rows reading
 * "Confirmed at quote" become empty lists, which the sections render as a
 * neutral line instead of a list.
 */
const MATERIAL = /^(Materials?|Fabric|Film|Facestock)$/
const SUBSTRATE = /^(Board grade|Board weight|Paper weight|Fabric weight|Film gauge|Structure|Lining|Liner|Inner face|Barrier)$/
const QUOTE = 'Confirmed at quote'
const lcFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s)

export function fitForm(base: FormFactor, slug: string): FormFactor {
  const fit = FORM_FIT[slug]
  const rows = SPEC_OVERRIDES[slug]
  if (!fit || !rows) return base
  const get = (re: RegExp) => rows.find(([k]) => re.test(k))?.[1]
  const known = (v?: string): v is string => !!v && v !== QUOTE
  const material = get(MATERIAL)
  const printing = get(/^Printing$/)
  const finishes = get(/^Finishes$/)
  const ships = get(/^Ships as$/)
  const construction = get(/^Construction$/)
  return {
    ...base,
    singular: fit.singular,
    noun: fit.noun,
    construction: known(construction) ? `built as follows: ${lcFirst(construction)}` : 'built to the specification confirmed at quote',
    material: fit.material,
    materials: [
      ...(known(material) ? [material] : []),
      ...rows.filter(([k, v]) => SUBSTRATE.test(k) && known(v)).map(([k, v]) => `${k}: ${lcFirst(v)}`),
    ],
    printing: known(printing) ? [printing] : [],
    finishes: known(finishes) ? [finishes] : [],
    addons: [],
    applications: [],
    sizing: factsFor(slug)?.sizeNote ?? base.sizing,
    shipping: known(ships) ? `Shipping format: ${lcFirst(ships)}.` : 'The packing and shipping format is confirmed with the quote.',
    fitted: true,
  }
}

/** Primary material for summary, meta and JSON-LD; null when not stated. */
export function primaryMaterial(f: FormFactor): string | null {
  return f.fitted ? f.material ?? null : f.materials[0]
}

/** Lower-case a material for running copy without breaking acronyms (PE, PBAT, E-flute). */
export function materialInCopy(f: FormFactor, m: string): string {
  return f.fitted ? lcFirst(m) : m.toLowerCase()
}
