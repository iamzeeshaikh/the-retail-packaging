/**
 * Spec-table rows written from the product's own facts record.
 *
 * These two were added when `classify()` still read "Catering Boxes" as a ring
 * box (rigid) and "Cold Cup Boxes" as a paper cup. The classifier now puts
 * both on the corrugated form (2026-12-04), but the generic corrugated rows
 * ("E, B or BC double-wall flute", stock e-commerce footprints) are less exact
 * than what each product's facts and depth guide say, so these rows stay and
 * replace the form-derived rows (Construction through Finishes) on the spec
 * table. Every value here comes from the product's facts or depth data.
 */
export const SPEC_OVERRIDES: Record<string, [string, string][]> = {
  'catering-boxes': [
    ['Construction', 'Shallow corrugated box with a long base span'],
    ['Board grade', 'B-flute corrugated or a laminated base. A folding carton grade will not hold an 18 in span under a full platter'],
    ['Base', 'Graded to your loaded weight and footprint, since the box is lifted by the ends'],
    ['Typical sizes', '18 × 12 × 3 in through 22 × 14 × 4 in'],
    ['Printing', 'Flexo on corrugated. At this size and quantity, litho lamination rarely earns its cost'],
    ['Ships as', 'Flat in cases, folded up before service'],
  ],
  'cold-cup-boxes': [
    ['Construction', 'End-opening corrugated carton for nested cup stacks'],
    ['Board grade', 'C-flute corrugated'],
    ['Opening', 'End-opening dieline, so cups can be drawn from one end without collapsing the carton'],
    ['Sizing', 'Set by the measured nested stack height. 50 nested 16 oz cups run around 20 in'],
    ['Printing', 'Count, cup size and lid compatibility on the end panel'],
    ['Coating', 'Moisture-resistant coating when cups are stored cold or shipped through humid climates'],
  ],
}
