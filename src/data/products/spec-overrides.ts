/**
 * Spec-table rows for products whose form factor is misclassified.
 *
 * `classify()` in src/lib/taxonomy.ts picks a form from the product name, and
 * two names trip it: "Catering Boxes" matches the `ring box` rule (rigid box)
 * and "Cold Cup Boxes" matches the `cup` rule (paper cup). The spec table then
 * printed hand-wrapped grayboard and PE-lined cup board, contradicting each
 * product's own facts record (`spec`, `press`, `sizeNote`) and depth guide.
 *
 * Fixing the form itself would also change the Merchant feed description and
 * the Product JSON-LD `material`, which need a separate OK. So these rows
 * replace only the form-derived rows of the spec table (Construction through
 * Finishes). Every value here comes from the product's facts or depth data.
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
