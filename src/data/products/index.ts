import type { ProductFacts, ProductFactsMap } from './types'
import { foodFacts } from './food'
import { mailerFacts } from './mailers'
import { bagFacts } from './bags'
import { pouchFacts } from './pouches'
import { stickerFacts } from './stickers'
import { cosmeticFacts } from './cosmetic'
import { sleeveFacts } from './sleeves'
import { cupFacts } from './cups'
import { insertFacts } from './inserts'
import { displayLabelFacts } from './display-labels'
import { apparelCandleFacts } from './apparel-candle'
import { beverageGiftFacts } from './beverage-gift'
import { electronicsJewelleryFacts } from './electronics-jewellery'
import { wellnessPharmaFacts } from './wellness-pharma'
import { promoSustainableFacts } from './promotional-sustainable'
import { DEPTH } from './depth'

export type { ProductFacts } from './types'

/**
 * Per-product knowledge, merged from the per-category files.
 *
 * Coverage is deliberately partial while these are being written. A product
 * without a record falls back to form- and trait-level copy, which is correct
 * but shared with its siblings — so `factsCoverage` is the honest measure of
 * how much of the catalog is genuinely individual.
 */
const ALL: ProductFactsMap = {
  ...foodFacts,
  ...mailerFacts,
  ...bagFacts,
  ...pouchFacts,
  ...stickerFacts,
  ...cosmeticFacts,
  ...sleeveFacts,
  ...cupFacts,
  ...insertFacts,
  ...displayLabelFacts,
  ...apparelCandleFacts,
  ...beverageGiftFacts,
  ...electronicsJewelleryFacts,
  ...wellnessPharmaFacts,
  ...promoSustainableFacts,
}

/*
 * Depth content, written 2026-12 for the product pages Google crawled but left
 * out of the index. Merged by APPENDING to the existing record: the original
 * facts, ask, asks and guide all stay, and the depth questions and sections are
 * added after them. Never replace a record here.
 */
for (const map of DEPTH) {
  for (const [slug, d] of Object.entries(map)) {
    const base = ALL[slug]
    if (!base) throw new Error(`depth content for unknown product: ${slug}`)
    ALL[slug] = {
      ...base,
      asks: [...(base.asks ?? []), ...(d.asks ?? [])],
      guide: [...(base.guide ?? []), ...(d.guide ?? [])],
      skipFaqs: [...(base.skipFaqs ?? []), ...(d.skipFaqs ?? [])],
    }
  }
}

/** True when a product carries its own full set of questions and guide sections. */
export const hasDepth = (slug: string): boolean => {
  const f = ALL[slug]
  return (f?.asks?.length ?? 0) >= 10 && (f?.guide?.length ?? 0) >= 3
}

export const factsFor = (slug: string): ProductFacts | undefined => ALL[slug]
export const factsCoverage = Object.keys(ALL).length
