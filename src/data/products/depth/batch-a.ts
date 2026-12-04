import type { DepthMap } from './index'

export const depthA: DepthMap = {
  'bakery-bags': {
    asks: [
      { q: "Can bakery bags go straight from the oven to the counter?", a: "Give bread a few minutes to steam off first. Paper lets some moisture out, but a folded top traps it, and a crust packed hot goes soft and leathery by the time the customer gets home. Rolls and pastries that are only warm are fine. For anything straight off the rack, leave the top open or loosely folded until it has cooled." },
      { q: "Which bakery bags style suits baguettes and long loaves?", a: "A long, narrow flat bag with an open end, not a gusseted one. Baguettes are sold by length, so we size the bag to that and let the crust end stand out of the top, which is how most customers expect to carry them. A gusseted bag wide enough for a baguette wastes paper on the sides and still leaves the bread rolling around." },
      { q: "Should bakery bags have a clear window?", a: "It helps with cookies and pastries that sell on looks and sit on display before they are bought. It works less well for warm bread, because condensation fogs the film and the window then shows a damp blur. A window is a separate glued patch, so it also adds a step to the build. We would put one on display bags and leave it off counter-fill bags." },
      { q: "How should bakery bags be closed at the counter?", a: "Three common routes: fold the top and seal it with a sticker, fold it over a tin tie, or leave it open for bread. A printed seal sticker does two jobs, because it carries your logo and shows the bag has not been opened. Tin ties suit cookies and granola that customers reseal at home. Tape is quick but looks like an afterthought." },
      { q: "Can bakery bags hold cakes or iced items?", a: "Not well. Icing touches the inside of the bag as soon as it is lifted, smears, and sticks to the paper. Bags are right for bread, rolls, pastries and cookies that can rub against a side wall without damage. Slices of cake and anything iced or glazed are better in a box or on a tray with a lid, where nothing presses on the top." },
      { q: "Do bakery bags need grease resistance on both faces?", a: "No. The inside face is the one that touches butter, so that is where the greaseproof layer or liner goes. The outside can stay plain uncoated kraft for the artisan look and the print sits on that. Coating the outside as well mostly changes how the bag feels in the hand and how ink sits, and it does little extra against strike-through." },
      { q: "Will bread stay fresh overnight in bakery bags?", a: "Paper is meant to let a crust breathe, which keeps it crisp on the day of sale but lets the crumb dry out by the next morning. That is the trade-off of a paper bag, not a defect. If you sell day-old loaves or sliced bread meant to last several days, a film bag or a paper bag with a film window panel is the better pick for those lines." },
      { q: "What size bakery bags fit a stack of cookies?", a: "Measure the cookie diameter and the height of the stack you sell, then add a little room so the stack slides in without catching. A flat-bottom bag with a base just wider than one cookie keeps the stack upright. Send us the diameter and the count per bag and we will set the base, gusset and height to suit, rather than you guessing a stock footprint." },
      { q: "Can customers reheat pastries in bakery bags?", a: "Tell them not to. Bags are made for carrying, not heating, and glue, ink and especially foil stamping should never go into a microwave. Oven heat will scorch kraft quickly. We would not print 'oven safe' or 'microwave safe' on bakery bags. A short line saying 'remove before reheating' is a cleaner instruction and keeps you clear of a claim the bag was never built for." },
      { q: "Do bakery bags work for sliced bread?", a: "Sliced loaves dry out faster than whole ones because the cut faces are exposed, so a plain paper bag shortens their life. Some bakeries bag sliced bread in paper anyway for the look and tell customers to transfer it at home. If sliced bread is a big line for you, it is usually better in its own film bag, with your paper bags kept for whole loaves and pastry." },
    ],
    guide: [
      {
        h: "Matching the bag to what sits on your counter",
        body: [
          "Most bakeries need more than one bag, but fewer than they think. Group what you sell by shape and by how greasy it is, and one or two styles usually cover each group. The mistake is ordering one large bag for everything, so a single croissant rattles around in a bag sized for a loaf.",
          "Use the table as a starting point and send us the actual items when you ask for a quote.",
        ],
        table: {
          head: ["Item", "Bag style that suits it", "What to watch"],
          rows: [
            ["Baguettes and long loaves", "Long flat bag with an open end", "Length decides the size, not the footprint"],
            ["Croissants and laminated pastry", "Gusseted bag with a greaseproof inner face", "Butter marks the outside if the liner is skipped"],
            ["Cookies sold by the stack", "Flat-bottom bag closed with a seal sticker", "Base width and stack height"],
            ["Round sourdough and boules", "Wide gusseted bag", "Diameter sets the gusset, so measure across the loaf"],
            ["Mixed orders for several people", "Larger bag with handles", "Combined weight on the handle and top edge"],
          ],
        },
        link: { before: "If you fold and seal the top, ", text: "printed bakery stickers for sealing bags", href: "/bakery-stickers/", after: " carry your logo onto the closure and show the bag has not been opened." },
      },
      {
        h: "What to tell us when you ask for bakery bags",
        body: [
          "A useful bakery bag quote depends on details most people leave out. We need to know what goes in, how warm it is and how long it sits before it is carried away. With that, we can pick the paper and liner once instead of revising after a stained first run.",
          "Run through this list before you send the inquiry.",
        ],
        list: {
          items: [
            "The items each bag will hold, with the largest one measured",
            "Whether anything goes in warm, and how warm",
            "Butter or oil content: dry bread, enriched dough or laminated pastry",
            "How the bag closes: open top, fold and sticker, or tin tie",
            "Whether bags are filled ahead and displayed, or filled to order",
            "Brand colors, and whether you want the natural kraft look kept",
            "Rough weekly use of each size, so storage space can be planned",
          ],
        },
        link: { before: "For the difference between greaseproof paper, coated board and plain kraft, see our ", text: "packaging material guide for paper grades", href: "/resources/packaging-material-guide/", after: ", which explains what each stock resists." },
      },
      {
        h: "Rolling out a new bakery bag order",
        body: [
          "A bag that looks right on a proof can still fail on a busy Saturday. The steps below test it against real pastry and real counter habits before you commit to a full run.",
        ],
        list: {
          ordered: true,
          items: [
            "List your top sellers and assign each one to a bag style from the table above.",
            "Measure the largest item for each style and send the measurements, not a bag size you have seen elsewhere.",
            "Ask for a plain sample and fill it with your butteriest pastry. Leave it on the counter for an hour and check the outside for marks.",
            "Check the closure with your staff: how long a fold and sticker takes at the till, and whether tin ties are easy to handle with flour on your hands.",
            "Approve the printed proof, then hold the first delivery somewhere dry and away from the oven so the paper does not take on moisture before use.",
          ],
        },
      },
    ],
  },

  'coffee-kraft-bags': {
    asks: [
      { q: "Do coffee kraft bags need a degassing valve?", a: "For freshly roasted beans, yes. Coffee gives off carbon dioxide for days after roasting, and a sealed bag without a valve puffs up and can strain the seal. The other choice is to let the coffee rest before packing, which costs you aroma. A one-way valve lets gas out without letting air in. Coffee that has already rested for some time can go without one." },
      { q: "Should coffee kraft bags close with a zipper or a tin tie?", a: "A tin tie folds the top down and suits the traditional kraft look, and it is fine for coffee finished within a week or two. A zipper gives a tighter reseal, which matters for customers who take longer to get through a bag. Large bags sold to cafes often need neither, because the coffee goes straight into a grinder hopper." },
      { q: "Can coffee kraft bags be heat sealed?", a: "Yes, through the liner. The kraft outer does not seal itself, so it is the inner barrier layer that bonds when heat is applied. That means the sealing temperature and dwell time are set by the liner, not the paper. Ask for plain samples and run them through your own sealer before the printed order, because settings vary from one machine to another." },
      { q: "Which is better for coffee kraft bags: side gusset, stand-up or flat bottom?", a: "Side gusset bags are the classic brick shape and pack tightly into shipping cartons, but they need to lie down or lean on something. Stand-up bags stand on a shelf on their own and give a larger front panel. Flat-bottom bags stand squarest and look most like a box on shelf, but they use more material. Pick the shape from where the bag is sold." },
      { q: "Where should the valve sit on coffee kraft bags?", a: "Above the fill line, usually in the upper part of the front or back panel. The valve has to be clear of the beans to vent, so a valve placed too low gets covered and stops working. Tell us the fill weight and the placement before artwork starts, so the design keeps the valve away from the logo and any text that matters." },
      { q: "Do ground and whole bean coffee need different coffee kraft bags?", a: "Often, yes. Ground coffee packs denser than whole beans, so the same weight takes up less space and sits lower in the bag. A bag sized for beans looks half empty with grounds in it. Grounds also lose aroma faster, so the barrier matters more. If you sell both, either size for the format you sell most or run two heights." },
      { q: "How long can coffee sit in coffee kraft bags on a shelf?", a: "We do not give a number, because it depends on the roast, the grind, the liner, the valve and how well the top was sealed. What we can say is that a foil liner holds aroma longer than a lighter film, and an unlined bag does not hold it at all. Most roasters print a roast date and let customers judge freshness from that." },
      { q: "Can coffee kraft bags run on a filling machine?", a: "Pre-made bags work on semi-automatic fillers where an operator places each bag. Fully automatic form-fill-seal machines usually run film from a roll and make the bag themselves, so they need rollstock rather than finished bags. Tell us your filler model and we will check the mouth width and how stiff the bag needs to be for it to open cleanly under the spout." },
      { q: "Should wholesale coffee kraft bags match the retail ones?", a: "They should share the liner and valve, because the coffee needs the same protection. The print can be much simpler. Cafes care about the roast name and date, not a full brand panel, and the bag is emptied into a hopper within days. A one-color print on a larger bag keeps wholesale packaging cheaper to run without changing how the coffee is protected." },
      { q: "Do coffee kraft bags print better on white kraft?", a: "Colors come out brighter on white kraft, while the bag keeps the uncoated paper feel. Brown kraft makes every color warmer and darker, so pale tones can almost disappear. Many roasters stay with brown and use one or two strong colors because it suits the product. If your brand relies on a bright color, ask for a printed sample on both stocks first." },
    ],
    guide: [
      {
        h: "Choosing the bag shape for how you sell",
        body: [
          "The same coffee often goes out through three or four channels, and each one puts different demands on the bag. A bag that looks great on a cafe shelf can be awkward to pack into a subscription mailer, and a bag built for wholesale looks bare in a gift shop.",
          "Decide which channel carries most of your volume, specify for that, and check the others against it.",
        ],
        table: {
          head: ["Sales channel", "Shape that works", "Closure"],
          rows: [
            ["Retail shelf in your cafe or a grocer", "Stand-up or flat bottom", "Zipper, for customers who take a while to finish a bag"],
            ["Online subscriptions", "Side gusset, which packs flat into a mailer", "Tin tie or zipper"],
            ["Wholesale to cafes and offices", "Larger side gusset bag", "Heat seal only"],
            ["Markets and sample sizes", "Small stand-up bag", "Heat seal with a tear notch"],
          ],
        },
        link: { before: "Roasters who want the strongest barrier and a glossier look often compare kraft with ", text: "fully laminated mylar coffee bags", href: "/mylar-coffee-bags/", after: " before deciding." },
      },
      {
        h: "What goes on a coffee kraft bag spec",
        body: [
          "Coffee bags fail on details that are easy to leave out of an inquiry: the valve, the seal, the closure, and where the roast date goes. Getting these into the first spec saves a second round of samples.",
          "This is the list we work from.",
        ],
        list: {
          items: [
            "Fill weight and whether it is whole bean or ground",
            "Liner type: foil for longer shelf time, lighter film for fast-moving stock",
            "One-way valve, yes or no, and where it sits",
            "Closure: tin tie, zipper or heat seal only",
            "How you seal: hand sealer, band sealer or filling machine",
            "Number of print colors and whether the bag is brown or white kraft",
            "A clear area for roast date, origin and tasting notes",
          ],
        },
        link: { before: "If you rotate single origins, one printed bag with a blank panel plus ", text: "short runs of custom product labels", href: "/custom-labels/", after: " covers every coffee without a new bag design for each." },
      },
      {
        h: "Testing a sample before the full run",
        body: [
          "Order plain samples in your chosen size and put real coffee in them. The point is to find out how the bag behaves with your roast and your sealer, which no drawing shows.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill each sample with the real weight of freshly roasted coffee, both beans and grounds if you sell both.",
            "Seal it the way you will in production and note the settings that give a clean, even seal.",
            "Leave it a day and check that the valve has vented and the bag has not puffed.",
            "Fold the top or close the zipper a dozen times to see how the closure wears.",
            "Pack a few filled bags into your shipping carton and check they fit without crushing the valve.",
            "Look at the printed proof under your shop lighting, since kraft shifts color more than white board does.",
          ],
        },
      },
    ],
  },

  'custom-personalized-paper-bags': {
    asks: [
      { q: "Can custom personalized paper bags carry a different name on each bag?", a: "That is a variable data job, where each bag in the run prints with its own name or message. It runs on a digital press rather than offset, so ask for it at quote stage and we will confirm whether your bag size and stock can take it. It suits wedding favors, staff gifts and event bags where each guest gets their own." },
      { q: "Should custom personalized paper bags be printed on both sides?", a: "Usually, yes. A carried bag hangs with either face toward the street, so a single printed side is hidden about half the time. If you need to keep the run simple, print the logo on both main faces and leave the gussets plain. Each extra face or color adds setup, so decide early instead of adding it at proof." },
      { q: "Is white or brown kraft better for custom personalized paper bags?", a: "It depends on your logo colors. White kraft shows colors close to how they look on screen. Brown kraft warms everything up, darkens reds and makes pale colors fade into the paper. A black or dark one-color logo looks sharp on brown and suits a natural look. A logo built on light pastels nearly always needs white." },
      { q: "Can I add my website or a QR code to custom personalized paper bags?", a: "Yes, and the gusset or back face is a good place for it, as long as it sits above the bottom fold. A QR code needs a clear margin around it and must not cross a fold or the gusset crease, or phones will not read it. Test-scan the proof on a printed sample, not on screen, before you sign off." },
      { q: "Are custom personalized paper bags worth it for a pop-up or event?", a: "They are one of the cheaper ways to get your name walking around a venue after people leave your stand. Order for expected visitors plus some spare, keep in mind the minimum is 100 units, and print the event name only if you will not use the leftovers. A plain brand bag can go to the next event." },
      { q: "What if my logo has fine lines for custom personalized paper bags?", a: "Fine lines spread slightly on uncoated kraft because the ink soaks into the fibers, so hairlines thicken and small gaps close up. Thicken thin strokes before you send the file, or use a simplified version of the logo for bags. Prepress will flag lines that are too thin for the stock, but it is quicker to fix at design stage." },
      { q: "Can custom personalized paper bags have a foil logo?", a: "Yes. Foil works best on smooth white stock. On textured brown kraft, bold shapes foil well, but fine detail can break up where the foil does not reach into the paper texture. If you want a foil logo on kraft, keep the mark simple and ask for a printed sample before approving the run." },
      { q: "Can the handles of custom personalized paper bags match my brand color?", a: "Handle color is a separate choice from the print. Twisted paper and flat paper handles come in a range of colors, and cotton rope or ribbon can be chosen to sit close to a brand color. They will not be an exact ink match, so pick the nearest shade against a physical swatch rather than a screen." },
      { q: "Can custom personalized paper bags be used for takeaway food?", a: "Yes, as long as the stock is right for food contact and you tell us what goes in. Dry, boxed or wrapped food is simple. Anything greasy needs a grease-resistant inner face or a liner, otherwise the oil marks your printed logo within the hour. Print stays on the outside face, never where it would touch food directly." },
      { q: "How many custom personalized paper bags should a small shop order first?", a: "Count how many transactions a week actually leave with a bag, and multiply by the number of weeks you want the first run to last. Most shops start with one size, sometimes two. Order enough to learn which size goes fastest, then adjust. Check where you will store them, because flat-packed bags still take up shelf space." },
    ],
    guide: [
      {
        h: "Which kind of personalized bag fits the job",
        body: [
          "Personalized covers several different jobs. A shop carrier used every day has different needs from a wedding favor bag printed with a couple's names for one day. The print route and the artwork follow from which job you have.",
          "Find your use in the table and plan the artwork around it.",
        ],
        table: {
          head: ["Use", "What gets personalized", "Print approach"],
          rows: [
            ["Shop carrier for everyday sales", "Logo and website", "One or two colors, longer runs"],
            ["Event or pop-up giveaway", "Event name, date or campaign line", "Short run, digital"],
            ["Corporate or client gift bags", "Client logo next to yours", "Matched brand colors, proofed on the real stock"],
            ["Wedding and party favors", "Names, date or a short message", "Digital, often with variable data"],
          ],
        },
        link: { before: "For short or name-specific runs, see ", text: "how digital and offset printing compare", href: "/blog/digital-printing-vs-offset-printing-for-packaging/", after: " before you choose a print route." },
      },
      {
        h: "Artwork checks before you send the file",
        body: [
          "Most personalized bags come back for a second proof because of small layout issues that are easy to fix at design stage. These checks catch the common ones.",
        ],
        list: {
          items: [
            "Logo in the upper part of the panel, where a carried bag stays flat",
            "Strokes thick enough for uncoated kraft, with no hairlines",
            "No text in the bottom few inches, which fold when the bag is carried",
            "QR codes with a clear margin, kept off folds and gusset creases",
            "Brand colors given as Pantone references if they must be matched",
            "A decision on one face, two faces or gussets as well",
            "Any per-bag names supplied as a spreadsheet, checked for spelling",
          ],
        },
        link: { before: "If you plan to print a recycling line on the bag, read ", text: "sustainable retail packaging options for US businesses", href: "/blog/sustainable-retail-packaging-options-for-us-businesses/", after: " to see which claims you can back up." },
      },
      {
        h: "Planning a first branded bag order",
        body: [
          "A first personalized bag order is mostly about choosing what to standardize. Get the size and the stock right, and later runs only change the quantity.",
        ],
        list: {
          ordered: true,
          items: [
            "Work out how many bags you use a week and how long you want the first run to last.",
            "Choose one or two sizes, based on your most common purchase, not your largest.",
            "Pick white or brown kraft based on your logo colors, then the handle type.",
            "Place the artwork on the free dieline we send and check it against the list above.",
            "Approve the proof, then order a plain or printed sample if the color or handle is uncertain.",
            "Note the date you open the last carton, so you know when to reorder next time.",
          ],
        },
      },
    ],
  },

  'drawstring-christmas-gift-bags': {
    asks: [
      { q: "What fabric do you use for drawstring gift bags?", a: "Cotton or a cotton blend, with a stitched channel for the cord. A heavier cotton holds its shape, takes print cleanly and still looks good after being used again. Very light cotton is cheaper but can look thin, and dark gifts show through it. If you have a different fabric in mind, describe it in your inquiry and we will tell you what we can source." },
      { q: "Should drawstring gift bags have one cord or two?", a: "A single cord pulls closed from one side and suits small bags. Two cords, threaded from opposite sides, close the mouth evenly and let the bag hang straight when carried. On larger bags two cords are the better choice. Either way, every point where a cord leaves the channel needs a bar tack or eyelet, since that is where the fabric tears first." },
      { q: "Can drawstring gift bags be washed?", a: "Cotton bags can usually be washed, but cotton shrinks, and printed ink wears faster in hot water. If you want to tell customers the bag is reusable, a cold wash and line dry is the safe instruction. Ask for a sample and wash it yourself before printing any care line on the bag or tag." },
      { q: "Will drawstring gift bags hold a bottle of wine?", a: "Yes, with a bag made for it: tall and narrow, sized to the bottle, ideally with a flat or boxed base so it stands. The weight of a full bottle pulls on the cord channel when the bag is lifted, so the cord exits need reinforcing. Give us the bottle height and diameter and we will size the bag around it." },
      { q: "How far down do drawstring gift bags gather when closed?", a: "On most bags the fabric bunches a few inches below the channel when the cord is pulled tight. That gathered area is where print distorts, so keep the design below it. Measure it on a sample bag closed over your actual gift, and set the artwork's top edge from that rather than from the flat bag." },
      { q: "Can drawstring gift bags replace a gift box?", a: "They protect against scratches and dust, not against crushing. For soft or sturdy gifts like clothing, books or candles in a tin, the bag can be the whole package. For glass, ceramics or anything fragile, put a box inside the bag. The bag then becomes the reusable part your customer keeps." },
      { q: "Which cord works best on drawstring gift bags?", a: "Cotton cord matches the bag and lasts. Satin ribbon looks dressier but can slip loose and fray at cut ends unless they are sealed. Jute twine gives a rustic look that suits natural brands. Whatever you choose, the cord should be long enough to tie a bow after the bag is gathered, not just to close it." },
      { q: "Can drawstring gift bags have a lining?", a: "A lining helps for jewelry, polished metal and anything that might snag on cotton. It also makes the bag feel more substantial. It adds a layer of fabric and stitching, so it is a real addition to the build rather than a small extra. Ask for a lined sample if the gift is delicate." },
      { q: "How should drawstring gift bags be stored before use?", a: "They arrive folded flat, and cotton keeps fold lines if it stays packed for a long time. Store them dry and flat in their carton. Before display, a quick steam takes the creases out. Keep them away from damp storerooms, because cotton picks up a musty smell that transfers to gifts." },
      { q: "Do drawstring gift bags work for corporate gift sets?", a: "They work well, because people keep and reuse a good cotton bag, so your logo or your client's logo stays in use long after the gift is gone. Size the bag to the whole set packed together, not item by item, and decide whether the bag carries one brand or two before the artwork starts." },
    ],
    guide: [
      {
        h: "Sizing a drawstring bag to the gift",
        body: [
          "Drawstring bags run from around 8 x 10 in to 14 x 18 in, but the right size depends on how much fabric the gather uses. Measure the gift, then add room above it so the bag can close and still leave cord to tie.",
          "These rows are starting points. Send us the actual gift and we will confirm.",
        ],
        table: {
          head: ["Gift", "Starting bag size", "Note"],
          rows: [
            ["Jewelry, small candles or cosmetics", "Around 8 x 10 in", "A lining stops polished items being scuffed"],
            ["Books, boxed sets and games", "Around 10 x 12 in", "Allow for the box depth as well as its face"],
            ["Wine and spirit bottles", "Tall and narrow, sized to the bottle", "A flat base lets the bag stand"],
            ["Clothing and bundled sets", "Around 14 x 18 in", "Extra length for the gather above the gift"],
          ],
        },
        link: { before: "For glass or anything fragile, place it in one of our ", text: "rigid and folding custom gift boxes", href: "/custom-gift-boxes/", after: " and use the bag as the outer layer the recipient keeps." },
      },
      {
        h: "Construction details worth specifying",
        body: [
          "Most quotes for drawstring bags only name the fabric weight. The channel, the cord exits and the base matter more for how long the bag lasts, so put them in the spec from the start.",
        ],
        list: {
          items: [
            "Fabric: cotton or cotton blend, and its weight",
            "Channel: stitched, with the cord running freely",
            "Cord exits: bar tack or metal eyelet at every exit",
            "Cord: material, color, length and one or two cords",
            "Base: plain seam or a flat boxed base for bottles and jars",
            "Lining, if the gift is delicate",
            "Print: position below the gather, and screen print for cotton",
            "Any sewn-in label or care tag",
          ],
        },
      },
      {
        h: "Checking a sample bag before the run",
        body: [
          "A sample tells you more about a fabric bag than a proof can, because the weak points only show when the cord is pulled and the bag is carried. Run these checks on a sample before approving the full order.",
        ],
        list: {
          ordered: true,
          items: [
            "Put your heaviest gift in the sample and lift it by the cords several times.",
            "Look closely at the cord exits for any pulled stitching or stretching.",
            "Close the bag over the gift and check that the print sits clear of the gathered area.",
            "Tie a bow and check there is enough cord left to do it neatly.",
            "If you will call the bag reusable, wash it once and look at shrinkage and print wear.",
            "Approve, or adjust the size or cord length and request a second sample.",
          ],
        },
        link: { before: "Our ", text: "packaging sampling guide on samples and proofs", href: "/resources/packaging-sampling-guide/", after: " explains when a plain sample is enough and when a printed one is worth it." },
      },
    ],
  },

  'flat-bottom-popcorn-bags': {
    asks: [
      { q: "Can flat bottom popcorn bags be filled straight from the kettle?", a: "Yes. Popcorn is dry, so the heat is not the problem. The butter is. Topping poured on after the bag is filled soaks into the side walls faster than butter tossed into the popcorn first. If you butter in the bag, a greaseproof liner is essential, and staff should hold the bag by the rim rather than the sides while pouring." },
      { q: "How full should flat bottom popcorn bags look when served?", a: "Full to the rim with a crown on top. An under-filled bag reads as poor value, even if the weight is right. Choose the bag volume so your standard scoop, or two scoops, fills it to the top. If your scoop leaves the bag looking short, go down a size rather than training staff to overfill." },
      { q: "Do flat bottom popcorn bags stand open on their own?", a: "Once opened, the flat base squares out and the bag stands on the counter, which lets staff fill with one hand. Bags arrive folded flat, so open a stack before the rush. Bags that have been stored somewhere damp lose stiffness and fold over at the rim, which slows service." },
      { q: "Can flat bottom popcorn bags be used for caramel corn or kettle corn?", a: "For eating on the spot, yes. Sugar coatings are less greasy than butter but stickier. For take-home sales, an open-top bag is the wrong format, because coated popcorn picks up moisture from the air and goes soft. Take-home lines need a bag that seals, such as a heat-sealed or tin-tie bag." },
      { q: "What paper weight do flat bottom popcorn bags need?", a: "Less than you might think. The popcorn weighs almost nothing. What crushes the bag is a hand squeezing it while the other hand holds a drink. A heavier paper helps a little, but the shape of the base and a firm top edge do most of the work. Ask for samples in two weights and squeeze them yourself." },
      { q: "Can I print a new design on flat bottom popcorn bags for each event or film?", a: "Yes. Short digital runs make one-off designs practical, and the minimum is 100 units per design. A common approach is a fixed base design with a changing panel for the film title, team or event date. Plan the changing panel at the start, so each new version only changes one area of the artwork." },
      { q: "Are flat bottom popcorn bags better than popcorn boxes?", a: "They do different jobs. Bags ship and store flat, so they take far less space in a small stockroom, and they hold more popcorn for the material used. Boxes keep their shape when gripped and stack neatly on a counter. Bags suit high-volume service. Boxes suit premium portions and combos where the pack is handed over with a drink." },
      { q: "How should flat bottom popcorn bags be stored at a concession stand?", a: "Keep them in their carton, off the floor, and away from the popper and any steam. Paper takes on moisture fast, and damp bags go limp and soak up butter sooner. Use the oldest carton first. At outdoor events, keep the opened stack covered between rushes." },
      { q: "Can flat bottom popcorn bags go in a microwave?", a: "No. These are serving bags, not microwave popcorn bags. Microwave bags are made with a special heating layer and a sealed construction for that job. A serving bag with ink and a liner should never go in a microwave. If you sell kernels to pop at home, that needs a different product." },
      { q: "Do flat bottom popcorn bags work for other snacks?", a: "Yes, for dry snacks served to eat right away: pretzel bites, kettle chips, roasted nuts and churro pieces. Anything that is wet, saucy or very oily is better in a tray or a lined box. If the bag holds several snack types on one menu, size it for the one with the largest pieces." },
    ],
    guide: [
      {
        h: "Bag volume against how it is sold",
        body: [
          "Popcorn bags are sized by volume, and the right volume depends on how people carry and share the popcorn. A bag for a fairground walk-around is a different size from one shared by two people in a cinema seat.",
          "Use these as a starting point and size from your own scoop.",
        ],
        table: {
          head: ["Setting", "Typical bag", "Why"],
          rows: [
            ["Cinema, shared or with a combo", "85 oz or 130 oz", "Shared between seats and carried with a drink"],
            ["Fair or festival walk-around", "46 oz", "Held in one hand while walking"],
            ["Sports concourse", "85 oz", "Carried up stairs and through crowds"],
            ["School events and kids' parties", "Small custom size", "Smaller portions and smaller hands"],
          ],
        },
        link: { before: "If customers grip the pack hard or you sell premium portions, compare these bags with ", text: "sturdier printed paperboard popcorn boxes", href: "/popcorn-boxes/", after: " before you decide." },
      },
      {
        h: "Print that reads in a dark foyer",
        body: [
          "Popcorn bags are seen at arm's length in low light, often under colored lighting. Fine detail and pale colors disappear there. Bold shapes and strong contrast hold up.",
        ],
        list: {
          items: [
            "High contrast between background and logo",
            "Large, simple brand mark, readable from a few feet away",
            "No small text or fine lines that vanish in dim light",
            "Print kept clear of the top edge, where hands and butter go",
            "A plain area if you plan to stamp or sticker event details",
            "Colors checked on a printed sample under your own lighting",
          ],
        },
      },
      {
        h: "Setting up a new concession bag order",
        body: [
          "A popcorn bag order goes wrong when sizes are picked on cost alone, before checking them against the scoop and the menu. These steps start from the counter and work back.",
        ],
        list: {
          ordered: true,
          items: [
            "List your menu sizes and the scoop or scoops used for each one.",
            "Ask for plain samples in two or three volumes and fill them with your own scoop.",
            "Pick the volume that looks full to the rim with a crown, not the one that is cheapest.",
            "Pour your butter topping into a filled sample and check the outside after several minutes.",
            "Approve the artwork, then work out how many cartons fit in your stockroom before you set the quantity.",
          ],
        },
        link: { before: "Stands that also serve nachos or hot dogs can carry the same artwork onto ", text: "custom paperboard food trays", href: "/custom-food-trays/", after: " so the whole menu matches." },
      },
    ],
  },

  'kraft-christmas-gift-bags': {
    asks: [
      { q: "Which colors print best on kraft gift bags?", a: "Dark, strong colors: black, deep green, navy, burgundy and dark brown. These hold their character on brown paper. Pale pastels, light yellow and soft pinks almost disappear, because the paper shows through the ink. Bright reds come out darker and browner. If your palette depends on light colors, either plan for a white underbase or choose a different stock." },
      { q: "Is a white underbase worth it on kraft gift bags?", a: "Only under the areas that must look bright, such as a logo or a key color block. Flooding the whole bag with white makes it look like white paper and loses the kraft look you chose it for. An underbase is an extra pass, so use it on the smallest area that does the job." },
      { q: "Should kraft gift bags have a card base insert?", a: "For bottles, jars or boxed gifts, yes. A loose card base keeps the bottom flat, spreads the weight across the base instead of the corners, and helps the bag stand upright on display. For light gifts like scarves or cards it is not needed. Tell us what goes in and we will say whether it is worth adding." },
      { q: "Do kraft gift bags need tissue paper?", a: "Most do, because the gussets and the open top show what is inside. Tissue hides the gift, fills spare space and protects anything that can scratch. If you plan to use tissue, make the bag a little deeper so it does not spill over the top. Branded tissue in a matching color helps the bag look finished." },
      { q: "How do I make kraft gift bags look more premium?", a: "Rope or ribbon handles, a foil logo, and a reinforced top edge that keeps the opening straight. Gold, copper and black foil all stand out on brown kraft. Avoid a gloss lamination, which fights the natural paper feel. A plain bag with one well-placed foil mark usually looks more expensive than a fully printed one." },
      { q: "Can kraft gift bags be used all year?", a: "That is often the better plan. A neutral kraft design with your logo works for birthdays, launches, weddings and seasonal ranges, and you add a seasonal sticker or tag when needed. Bags printed with a dated or single-season design end up as leftover stock you cannot use until the same time next year." },
      { q: "Will foil stamping work on kraft gift bags?", a: "Bold shapes foil well on brown kraft, and metallic foil gives strong contrast against the paper. Fine lines and small text can break up, because the foil does not reach into the paper's texture evenly. Keep foiled elements simple and ask for a printed sample if the logo has detail." },
      { q: "Can kraft gift bags come with a gift tag?", a: "Yes. A tag can hang from one handle on a loop of cord, or you can print a small 'to and from' area on the side of the bag. A hanging tag is easier to write on and lets you change it by occasion. A printed area saves a component but is fixed for every use." },
      { q: "How many sizes of kraft gift bags should a shop carry?", a: "Three covers most shops: a small bag for jewelry and cards, a medium bag for candles, books and cosmetics, and a tall bag for bottles. Measure the largest item you expect in each, add room for tissue, and set the sizes from that. Too many sizes slows down wrapping at the counter." },
      { q: "Can kraft gift bags be printed with an all-over pattern?", a: "Yes, but large solid areas of ink on uncoated kraft can look patchy, because the paper absorbs ink unevenly. A pattern that leaves some kraft showing between the shapes looks better and keeps the natural look. If you want a full solid color, a white kraft stock or a coated paper gives a more even result." },
    ],
    guide: [
      {
        h: "Designing for brown kraft, not white",
        body: [
          "The most common disappointment with kraft gift bags is artwork that was designed and approved on a white screen, then printed on brown paper. Every color comes out darker and warmer, and some vanish. Designing for kraft from the start avoids it.",
          "This table shows what to expect from common design elements.",
        ],
        table: {
          head: ["Design element", "On white board", "On brown kraft"],
          rows: [
            ["Bright red or orange", "Prints close to the screen color", "Darker, browner and less bright"],
            ["Pale pastels", "Soft but visible", "Close to invisible"],
            ["White text or shapes", "Not visible without ink", "Needs an opaque white underbase"],
            ["Black and deep tones", "Crisp", "Crisp, with the best contrast on kraft"],
            ["Metallic foil", "Bright", "Strong, warm contrast"],
          ],
        },
        link: { before: "Our printing page explains ", text: "how we manage color on kraft", href: "/custom-printing/", after: ", including when a white underbase is worth the extra pass." },
      },
      {
        h: "A gift bag spec that works beyond one season",
        body: [
          "Gift bags often get ordered in a rush, printed for one occasion and left over once it passes. A spec built around your brand rather than a date gives you bags that sell all year.",
        ],
        list: {
          items: [
            "170gsm unbleached kraft with a reinforced top edge",
            "A brand-led design with no dates or single-occasion graphics",
            "One or two strong colors chosen for brown paper",
            "A foil logo if you want a premium finish",
            "Rope or ribbon handles in a neutral color",
            "A card base insert for bottles and jars",
            "Seasonal stickers or tags kept separate from the bag",
          ],
        },
        link: { before: "If the natural stock is part of your brand story, look at our ", text: "recycled and recyclable packaging stocks", href: "/sustainable-packaging/", after: " and choose the claim you can back up." },
      },
      {
        h: "Approving color on kraft",
        body: [
          "A screen proof cannot show how ink sits on brown paper. Approve kraft gift bags from a physical sample, and give yourself time to adjust the artwork once.",
        ],
        list: {
          ordered: true,
          items: [
            "Design on a kraft-colored background in your software, not on white.",
            "Ask for a printed sample on the actual kraft stock.",
            "Look at the sample in daylight and under your shop lighting.",
            "Decide whether any area needs a white underbase, and keep it as small as possible.",
            "Adjust colors darker or stronger where they look washed out, then approve the final proof.",
          ],
        },
      },
    ],
  },

  'paper-bags-with-handles': {
    asks: [
      { q: "How are the handles attached on paper bags with handles?", a: "Twisted and flat paper handles are glued inside the top edge with a paper patch that spreads the load. Rope and ribbon handles are threaded through punched holes and knotted inside. Punched holes need a reinforced top edge, usually a card strip glued inside the fold, or the holes tear under weight. Both methods hold well when the top edge is built for the load." },
      { q: "How wide should the gusset be on paper bags with handles for boxed goods?", a: "Wider than the deepest box you put in it. Shoe boxes, boxed homeware and folded clothing stacks are deeper than people expect, and a tight gusset puts strain on the side seams until they split. Measure the deepest boxed item you sell, add a little room, and set the gusset from that." },
      { q: "Can paper bags with handles cope with rain?", a: "Paper weakens when it gets wet, and an uncoated kraft bag loses strength in a steady rain. A laminated bag resists surface water better and keeps its look. Neither is waterproof. For a short walk to the car, most bags are fine. Stores in rainy areas often keep a stock of laminated bags for wet days." },
      { q: "Do rope handles on paper bags with handles come in different colors?", a: "Yes. Cotton rope, flat paper and ribbon handles come in a range of colors, so you can pick one that sits close to your brand. They will not match an ink color exactly. Choose from a physical swatch against your printed bag rather than from a screen." },
      { q: "Why do staff double-bag paper bags with handles?", a: "Usually because they do not trust the bag. If cashiers routinely put one bag inside another, the bag is under-specified for what your customers buy, and you are using twice the bags. Fix the spec, usually a heavier paper or a reinforced top edge, and the habit stops." },
      { q: "Are die-cut handles an option for paper bags with handles?", a: "Yes. A die-cut handle is a hole cut through the reinforced top of the bag. It looks clean and costs no separate handle, but it is less comfortable for heavy loads and depends entirely on the strength of the top edge. It suits boutiques, cosmetics and light purchases." },
      { q: "How long should the handles be on paper bags with handles?", a: "Short handles are for carrying in the hand. Longer rope handles let customers put the bag over a shoulder, which helps with bulky or heavy purchases and leaves hands free. Fashion and homeware stores often choose shoulder-length handles. Tell us how you want the bag carried and we will set the handle drop." },
      { q: "Will paper bags with handles carry wine bottles?", a: "A single bottle, yes, in a bag sized for it. Two or three bottles go past the load a normal retail bag is built for, and the bottles knock together. For more than one bottle, use a heavier paper, rope handles, a card base and dividers, or a dedicated bottle bag." },
      { q: "Do paper bags with handles need assembling at the till?", a: "No. They arrive fully made and folded flat, with handles already attached. Staff only need to open them. Rope handles make a stack thicker than twisted paper ones, so allow more shelf space under the counter if you choose rope." },
      { q: "Do paper bags with handles work for takeaway food orders?", a: "For boxed or wrapped food, yes, and a flat base matters so containers sit level. Size the base to your most common container footprint, not the bag height. If the food is hot, steam from the containers softens the paper over time, so a heavier paper and a wide base keep the bag stable on the walk out." },
    ],
    guide: [
      {
        h: "Matching handle and paper to the load",
        body: [
          "The handle gets the attention, but the top edge and paper weight decide whether a bag survives the walk home. Plan the three together, from the heaviest thing you sell in a single bag.",
        ],
        table: {
          head: ["Typical purchase", "Handle", "Paper and top edge"],
          rows: [
            ["Cards, jewelry and cosmetics", "Twisted paper or die-cut", "150gsm with a standard top edge"],
            ["Clothing and books", "Flat paper", "150gsm with a doubled top edge"],
            ["Boxed shoes and homeware", "Cotton rope", "170gsm with a reinforced top edge"],
            ["Bottles and jars", "Cotton rope with a card base", "170gsm, reinforced, with dividers for more than one bottle"],
          ],
        },
        link: { before: "Once the bag is working, ", text: "planning a wholesale packaging order", href: "/resources/wholesale-order-guide/", after: " helps you set quantities and reorder points without running out." },
      },
      {
        h: "A carry test you can run yourself",
        body: [
          "A sample bag on a desk tells you very little. These checks copy what happens after a customer leaves the store, and they show the weak points before you order a full run.",
        ],
        list: {
          items: [
            "Load the bag with the heaviest single purchase you make",
            "Carry it for a few minutes, the way a customer walks to the car",
            "Lift it quickly from the floor, which puts the most strain on the handles",
            "Swing it gently and check the handle joints",
            "Look at the top edge for tearing around holes or glued patches",
            "Leave it in light rain for a minute and test the strength again",
          ],
        },
      },
      {
        h: "Specifying handled bags for a new store",
        body: [
          "When you open a new store or launch a new product line, bags are often the last thing ordered. Plan them with the stock, not after it.",
        ],
        list: {
          ordered: true,
          items: [
            "List your best-selling purchases and weigh the heaviest typical basket.",
            "Choose one or two sizes that cover most of those purchases.",
            "Pick the handle type, paper weight and top edge from the table above.",
            "Decide how the bag is carried and set the handle length to match.",
            "Design for the side view, since a carried bag hangs edge-on.",
            "Order samples, run the carry test, and approve the proof before your opening date.",
          ],
        },
        link: { before: "If the bags are part of a launch, our guide to ", text: "choosing retail packaging for a new product", href: "/blog/how-to-choose-retail-packaging-for-a-new-product/", after: " covers the decisions that come before the bag." },
      },
    ],
  },

  'candle-boxes-with-insert': {
    asks: [
      { q: "How tight should the cavity be in candle boxes with insert?", a: "Snug around the body of the vessel, but not gripping the rim. The candle should not rattle when the box is shaken, yet it should lift out without force. A cavity tight at the top puts pressure on the rim, which is the weakest part of the glass. Finger cut-outs help customers remove a snug candle without pulling at the wick." },
      { q: "Can candle boxes with insert hold a candle with a wooden or metal lid?", a: "Yes, and the lid has to be measured as part of the height. A loose lid can slide off in transit, so the box top should press lightly on it, or the insert can include a pad above it. Send us the height with the lid on and the lid's diameter, because many lids are wider than the jar." },
      { q: "Should the candle be wrapped before it goes into candle boxes with insert?", a: "A light paper wrap or tissue protects painted, frosted or matte vessels from scuffing against board. If you wrap, measure the vessel with the wrap on, because even thin tissue changes the fit of a close cavity. Avoid bubble wrap inside a fitted insert, since it defeats the cavity and makes the fit loose." },
      { q: "Can candle boxes with insert hold a set of two or three candles?", a: "Yes, with a multi-cavity insert. The key detail is the gap between cavities, because glass touching glass chips just as easily as glass against board. Leave enough board between vessels that they cannot knock together, and allow for any lids. Sets often look best when the vessels sit in a row behind a window or under a lift-off lid." },
      { q: "Do candle boxes with insert protect the wax from heat in transit?", a: "No box can do that. Container candles can soften or sweat in a hot delivery van, and a fitted insert only keeps the vessel upright and still. What it does do is stop the candle tipping, so soft wax does not shift to one side. In hot months, timing your shipments matters more than the box." },
      { q: "Will the insert in candle boxes with insert mark a painted vessel?", a: "It can. Bare board rubbing on a painted, frosted or soft-touch vessel leaves scuff marks during transit. A lined or folded cavity edge, or a paper wrap around the vessel, prevents it. Test with your actual vessel on a sample insert, and shake the box for a minute before checking the finish." },
      { q: "Should candle boxes with insert open from the top or the front?", a: "Top-opening boxes let the customer lift the candle straight out of the insert, which suits fitted cavities. Front-opening tuck boxes slide the candle out sideways, which works badly with a cavity holding it from below. For gifts, a lift-off lid or a drawer style shows the insert and candle together when opened." },
      { q: "Can candle boxes with insert include space for matches or a wick trimmer?", a: "Yes. An extra cavity or a slot in the insert holds matches, a wick trimmer or a snuffer, and it makes the box feel like a set. Plan it at the start, because adding a cavity later changes the insert layout and often the outer size. Keep metal accessories away from the glass so they cannot knock against it." },
      { q: "Are candle boxes with insert worth it for tin candles?", a: "Tins do not chip, but they dent, and lids pop off if a box is dropped. A fitted insert stops a tin sliding around and denting against the box walls. For a single tin it is often optional. For a set of travel tins, a multi-cavity insert keeps them in order and makes the box look full." },
      { q: "Can candle boxes with insert hold a tapered or unusual vessel?", a: "Yes. For a tapered or curved vessel, we shape the cavity to its widest point and add support lower down so it cannot rock. Send us a physical vessel if you can. A sample in hand shows the curve far better than measurements alone, and the insert fits first time more often." },
    ],
    guide: [
      {
        h: "Insert type against the candle you ship",
        body: [
          "The insert should be designed around the vessel, its finish and how many go in a box. A single glass jar needs a different approach from a set of tins.",
          "This table covers the common cases.",
        ],
        table: {
          head: ["Candle", "Insert approach", "Watch for"],
          rows: [
            ["Single glass jar", "Die-cut board cavity with a folded edge", "Rim chipping against a hard edge"],
            ["Jar with a wooden or metal lid", "Deeper cavity plus a pad above the lid", "The lid sliding off in transit"],
            ["Set of votives or minis", "Multi-cavity insert with board between vessels", "Glass knocking against glass"],
            ["Travel tins", "Shallow multi-cavity insert", "Dents and lids popping off"],
            ["Painted or frosted vessel", "Lined cavity or paper wrap", "Scuffing on the finish"],
          ],
        },
        link: { before: "The outer matters as much as the insert, and our ", text: "guide to retail box styles", href: "/resources/box-style-guide/", after: " compares tuck end, mailer and rigid two-piece options." },
      },
      {
        h: "What to send with your inquiry",
        body: [
          "The cavity sets every other dimension, so we need precise information about the vessel before anything else. A physical sample is better than any drawing.",
        ],
        list: {
          items: [
            "Vessel height with and without the lid",
            "Widest diameter, rim diameter and base diameter",
            "Vessel material and finish: clear, painted, frosted or metal",
            "Filled weight of one candle",
            "How many candles per box, and any accessories",
            "Whether the box ships direct to customers or sits in retail",
            "Whether it is usually given as a gift",
          ],
        },
      },
      {
        h: "Testing the insert before the run",
        body: [
          "A fitted insert is only as good as the test it passed. Use a plain sample with your real candles before you approve the printed run.",
        ],
        list: {
          ordered: true,
          items: [
            "Order a plain sample of the outer and the insert.",
            "Fit your real filled candle, with its lid and any wrap.",
            "Shake the closed box hard for a minute and listen for movement.",
            "Drop-test the boxed candle on its corners and faces onto a hard floor.",
            "Open the box and check the rim and the finish for marks.",
            "Check that a customer can lift the candle out without pulling at the wick.",
            "Approve, or adjust the cavity and repeat with a second sample.",
          ],
        },
        link: { before: "For how to run a fair drop test and what each sample type tells you, see our ", text: "packaging sampling guide and drop testing", href: "/resources/packaging-sampling-guide/", after: " advice." },
      },
    ],
  },

  'candle-product-boxes': {
    asks: [
      { q: "How many sizes of candle product boxes does a range need?", a: "Usually fewer than the number of vessels. Group the vessels by footprint and height, and most ranges fit into two cartons, sometimes three. A small difference in height can be taken up with a card pad in the base. Every extra carton size is another die and another stock line to manage." },
      { q: "Can one design cover every scent in candle product boxes?", a: "Yes, and it is the cheapest way to build a range. Keep the brand layout fixed and put the scent name, notes and color cue in one variable panel. You can then print each scent as a separate version, or print one shared box and add a scent label. Separate versions look more finished. Labels are more flexible if your range changes often." },
      { q: "Should candle product boxes be tuck end or have a lid?", a: "Tuck end cartons are the usual choice for retail candles, because they are quick to pack and fold flat for storage. A two-piece lid box feels more like a gift and costs more to make. For a general retail range, tuck end on most sizes and a lid box only for your top gift item is a common split." },
      { q: "What safety information should go on candle product boxes?", a: "Burn instructions and fire safety warnings are expected on candle packaging, and some retailers set their own requirements as well. Check the candle labeling standards that apply where you sell, and ask any stockist for their packaging rules before artwork is final. Keep the safety panel the same across the range so it only needs approving once." },
      { q: "Should candle product boxes have a window?", a: "A window shows the vessel color and the wax surface, which helps where the jar is part of the appeal. It also lets dust onto the candle over time on a shelf and adds a film patch to the build. For clear or decorative jars, a window can sell the product. For plain amber jars, a printed panel usually does more." },
      { q: "How do candle product boxes look when stacked on a shelf?", a: "Some shops stack candles several high, so the top panel is often what the customer sees first. Print the scent name on the top as well as the front. 18pt board holds up well when stacked, but a box sized too large for the jar will cave in at the top under the weight of the boxes above." },
      { q: "Can I add a new scent to candle product boxes later?", a: "Yes, and that is the advantage of a shared layout. A new scent only needs a new scent panel, a new barcode and a proof. The carton structure, the board and the rest of the artwork stay the same, so the new version goes through faster and looks consistent with the rest of the range." },
      { q: "Do candle product boxes need an insert?", a: "For shelf retail, usually not. A carton sized closely to the jar keeps it upright. If you also ship direct to customers, the same carton without an insert can let the jar move and chip. Either add a simple insert for direct sales, or use a separate fitted box for that channel." },
      { q: "Where does the barcode go on candle product boxes?", a: "On the bottom or back panel, on a flat area clear of any crease or fold. Each scent and size usually needs its own barcode, so it belongs in the variable part of the artwork. Test-scan a printed sample, because barcodes on darker board colors can fail even when they look fine." },
      { q: "Can candle product boxes share a carton across different jar shapes?", a: "Only if the footprints are close. A round jar and a square jar of similar size can often share a carton with the same base. Very different shapes rattle in a shared box and look wrong when opened. Measure each vessel and let us group them, rather than forcing one carton onto every jar." },
    ],
    guide: [
      {
        h: "Bringing a candle range into fewer cartons",
        body: [
          "Most candle brands add vessels one at a time, and each new vessel gets its own carton. After a few years, the range has five or six cartons where two or three would do. Grouping vessels saves on tooling and on storage.",
          "This is how a typical range can be grouped.",
        ],
        table: {
          head: ["Vessel group", "Carton approach", "How the scent is shown"],
          rows: [
            ["Travel tins and mini jars", "One small tuck carton", "Printed scent panel or label"],
            ["Standard jars of similar diameter", "One shared carton, with a base pad for the shorter jar", "Printed version per scent"],
            ["Large three-wick jars", "Its own carton", "Printed version per scent"],
            ["Gift sets", "A separate gift box", "Set name on the lid"],
          ],
        },
        link: { before: "Stockists who sell from a counter often order ", text: "printed candle display boxes for counters", href: "/candle-display-boxes/", after: " in the same artwork as the cartons." },
      },
      {
        h: "Planning the panels across a range",
        body: [
          "A range looks coherent when the same things appear in the same places on every box. Decide which elements stay fixed and which change by scent or size before artwork starts.",
        ],
        list: {
          items: [
            "Fixed: brand logo, layout and front-panel structure",
            "Fixed: burn instructions and safety panel",
            "Variable: scent name and fragrance notes",
            "Variable: color band or accent per scent",
            "Variable: barcode per scent and size",
            "Variable: net weight per vessel size",
            "Top panel: scent name repeated for stacked display",
          ],
        },
      },
      {
        h: "Moving the range onto shared cartons",
        body: [
          "Moving an existing range to fewer cartons takes some planning, but each step is simple. Work through the range once and future additions get easier.",
        ],
        list: {
          ordered: true,
          items: [
            "List every vessel with its height, diameter and lid size.",
            "Group vessels with close footprints and heights.",
            "Choose two or three carton sizes and check each vessel in a plain sample.",
            "Build master artwork with fixed and variable panels.",
            "Prepare a version for each scent and size, and proof each one.",
            "Set quantities per scent from your sales, with at least 100 of each version.",
          ],
        },
        link: { before: "Splitting quantities across scents is easier with our ", text: "guide to ordering packaging in bulk", href: "/resources/wholesale-order-guide/", after: ", which covers forecasting and staged delivery." },
      },
    ],
  },

  'wax-melt-boxes': {
    asks: [
      { q: "Do wax melt boxes hold a clamshell or loose melts?", a: "Both are common. A clamshell holds shapes in separate pockets and sits inside the box, so the carton is sized to the clamshell's flange. Snap bars sit in a slim tray or directly in a sleeve. Loose shapes usually go in a sealed bag first. Tell us which format you use, since it decides the carton dimensions." },
      { q: "Should wax melt boxes have a window?", a: "A window shows the wax color, which helps a browsing customer pick a scent. Dyed wax can fade under strong shop lighting over months, so a window on a slow-moving scent can show faded melts. If you choose a window, keep stock rotating and keep displays out of direct sunlight." },
      { q: "Can customers smell the scent through wax melt boxes?", a: "Very little, once the carton is closed and the melts are sealed in a clamshell or bag. Some brands put an open tester on the shelf instead. A sniff hole in the box lets fragrance out, but it also lets fragrance escape over time and can let oil reach the outside of the board." },
      { q: "Will wax melt boxes stop the fragrance fading?", a: "Not on their own. Board is not a barrier to fragrance. The seal on the clamshell or bag inside does that job. If your melts lose scent on the shelf, the fix is a better inner seal or a shrink wrap, not a heavier carton." },
      { q: "How do customers get melts out of wax melt boxes?", a: "Usually by sliding out the tray or clamshell, then snapping off one piece. The box should open on its short side so the tray slides straight out. A box that opens on the long side makes the tray tip. If customers keep melts in the box between uses, a tuck end that recloses well matters." },
      { q: "What warnings go on wax melt boxes?", a: "Wax melts are used with a warmer, so warmer guidance and fire safety lines are expected. Fragrance products often need hazard and allergen information depending on the market, for example under CLP rules for UK sales. Get the safety data sheet from your fragrance oil supplier and check with your own regulator what must appear on the pack." },
      { q: "Can wax melt boxes hang on a peg display?", a: "Yes, with a hang tab and a euro slot built into the top of the carton. Wax melts are light, so a hang tab works well and puts the product at eye level. If you also sell into shops that shelve rather than hang, a fold-down tab lets one carton serve both." },
      { q: "How big should the scent name be on wax melt boxes?", a: "The biggest thing on the front, after or even before your logo. Wax melts are a browsing category, and customers scan a shelf for scent names they like. If the scent name is small, they pick it up only to put it down. Read it from a few feet away on a sample before approving." },
      { q: "Are wax melt boxes suitable for taster packs?", a: "Yes. A small multi-compartment box, or a carton holding several mini clamshells, lets customers try three or four scents at once. It works well for subscriptions and gift sets. Keep each scent sealed separately, because fragrances mix in a shared space." },
      { q: "Can snap bars and shapes share the same wax melt boxes?", a: "Only if their packs have the same footprint. A snap bar tray and a clamshell of shapes usually differ in width and depth. If you want one box across both, design the clamshell to the bar's footprint, or use a slightly larger carton with a fitted card tray for the smaller pack." },
    ],
    guide: [
      {
        h: "Fitting the box to the melt format",
        body: [
          "Wax melt boxes are small and light, so size and format matter more than board weight. The carton follows the inner pack, and the inner pack follows how you make the melts.",
        ],
        table: {
          head: ["Melt format", "Box approach", "Note"],
          rows: [
            ["Snap bar in a tray", "Slim sleeve or short-side tuck carton", "Tray slides out from the short side"],
            ["Clamshell of shapes", "Carton sized to the clamshell flange", "The flange, not the shapes, sets the width"],
            ["Loose shapes in a bag", "Carton around a sealed bag", "The bag holds the fragrance in"],
            ["Taster set of several scents", "Small multi-compartment carton", "Seal each scent separately"],
          ],
        },
        link: { before: "For the difference between coated board and barrier film, see our ", text: "packaging material guide to board grades", href: "/resources/packaging-material-guide/", after: " before you choose the inner face." },
      },
      {
        h: "What the front panel should carry",
        body: [
          "Shoppers choose wax melts by scent and color in a few seconds. The front panel should answer the first question they ask, which is what does this smell like.",
        ],
        list: {
          items: [
            "Scent name, large and readable from a distance",
            "Two or three fragrance notes",
            "A color cue that matches the wax",
            "Weight of the pack",
            "Warmer guidance, short and clear",
            "Safety and hazard information as required for your market",
            "A hang tab if the pack will be sold on pegs",
          ],
        },
        link: { before: "If you rotate scents often, print one shared box and add ", text: "custom printed labels for each scent", href: "/custom-labels/", after: " instead of a new box version every time." },
      },
      {
        h: "A storage test before ordering a season's stock",
        body: [
          "Wax melts often sit for months before they sell, so test the box over time, not just on day one. Start this early enough that you can still change the spec.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill sample boxes with your real melts in their inner pack.",
            "Store some in the warmest place your stock will sit, and some on a shop shelf.",
            "After several weeks, touch the outside of each box and check for oily spots.",
            "Open one and check the fragrance strength against a fresh batch.",
            "Look for color fading on any boxes with a window.",
            "Adjust the inner seal or the coating, then approve the order.",
          ],
        },
      },
    ],
  },

  'reed-diffuser-boxes': {
    asks: [
      { q: "Should the reeds sit beside or behind the bottle in reed diffuser boxes?", a: "Behind keeps the front panel narrow, close to the width of the bottle, which suits a tall slim shelf pack. Beside makes the box wider and shows more front panel, which suits gift sets. Either way, a partition between reeds and bottle is what stops the reeds pressing on the glass and stops oil from the bottle reaching them." },
      { q: "Do reed diffuser boxes need a sleeve for the reeds?", a: "A paper band or a slim sleeve keeps the reeds bundled so they do not spread and jam the compartment. It also keeps the reeds clean and dry until the customer sets up the diffuser, which matters because a dry reed draws oil better. The band can carry your logo or the setup steps." },
      { q: "Do refill bottles need different reed diffuser boxes?", a: "Yes. A refill without reeds is much shorter than the full set, because the reeds set the height of the main box. Putting a refill in the tall box leaves empty space for the bottle to move. A shorter carton sized to the refill bottle is cheaper and safer, and it signals clearly that it is a refill." },
      { q: "What happens if oil leaks inside reed diffuser boxes?", a: "Fragrance oil soaks into board, stains it and softens it, and the smell carries to everything around it. A sealed transit cap is the main prevention. For extra protection, put the bottle in a sealed bag inside the box, and consider a coated inner face so any drips do not reach the print." },
      { q: "Can reed diffuser boxes show the bottle through a window?", a: "A tall, narrow window on the front works well for colored or decorative glass. On a tall, narrow carton, a large window weakens the front panel, so keep enough board around it. If the bottle is clear and the oil is plain, a printed panel usually sells the scent better than a view of the liquid." },
      { q: "Are reed diffuser boxes shipped as dangerous goods?", a: "That depends on the oil, not the box. Many diffuser oils are flammable, which can bring rules for air and parcel shipping. Get the safety data sheet from your fragrance supplier and check with your carrier how the product must be packed and marked. Do this before you design the box, because some marks need panel space." },
      { q: "Should reed diffuser boxes be rigid or folding cartons?", a: "Folding cartons in 18pt board, with an internal partition, suit most retail diffusers. A rigid box suits a set sold as a gift at a higher price point, where the box is kept. A rigid box costs more and ships bulkier, so it only makes sense when the presentation is part of what the customer pays for." },
      { q: "Can reed diffuser boxes carry the setup instructions?", a: "Yes, and they should. The inside of the lid or a back panel is a good place: remove the transit cap, fit the collar, insert the reeds, and flip them every so often. Include a line about keeping the diffuser off polished wood, since oil damages finished surfaces." },
      { q: "How do reed diffuser boxes stay upright on a shelf?", a: "A filled bottle keeps the weight low, so a stocked box stands well even when tall and narrow. Display dummies without liquid tip easily, so add weight or a wider base to those. Check the box base is square and flat on the proof, since a slight lean is obvious on a tall pack." },
      { q: "Can reed diffuser boxes hold a diffuser and a candle together?", a: "Yes, as a set with two compartments. The diffuser is tall and the candle is short, so the insert needs different cavity heights, and the reeds still need their own space. A lift-off lid or a front-opening set box shows both items well. Size the outer from the reeds first, then fit the candle around them." },
    ],
    guide: [
      {
        h: "Laying out the inside of the carton",
        body: [
          "The reeds set the height, and where they go sets the width. Decide the layout before artwork starts, because it decides what shape your front panel will be.",
        ],
        table: {
          head: ["Layout", "Front panel", "Best for"],
          rows: [
            ["Reeds behind the bottle", "Narrow, close to the bottle width", "Retail shelves with limited space"],
            ["Reeds beside the bottle", "Wider, more space for design", "Gift sets and counter display"],
            ["Reeds in a separate sleeve on top", "Short carton plus a sleeve", "Bottles sold with optional reeds"],
            ["Reeds in the lid of a rigid box", "Full lid face", "Higher-priced gift sets"],
          ],
        },
        link: { before: "For sets sold at a gift price point, our ", text: "rigid and magnetic custom gift boxes", href: "/custom-gift-boxes/", after: " can hold the bottle and reeds in a fitted insert." },
      },
      {
        h: "Transit-proofing checklist",
        body: [
          "Diffusers ship full of liquid, and a leak ruins more than the diffuser. Run through this list before approving the pack for direct shipping.",
        ],
        list: {
          items: [
            "Sealed transit cap on the bottle, not the open collar",
            "Collar packed separately in a small bag",
            "Bottle held in a fitted cavity",
            "Reeds in their own compartment, bundled with a band",
            "Reed tips kept away from the carton corners",
            "Bottle in a sealed bag for extra leak protection",
            "Carrier rules for flammable liquids checked against the oil's safety data sheet",
          ],
        },
      },
      {
        h: "Launching a new diffuser",
        body: [
          "A new diffuser usually arrives with a bottle already chosen. The pack should follow from the bottle and reeds, not from a box size picked early.",
        ],
        list: {
          ordered: true,
          items: [
            "Confirm the bottle, its transit cap and the reed length.",
            "Choose the layout: reeds behind, beside, or in a separate sleeve.",
            "Ask for a plain sample with the partition and test it with a filled bottle.",
            "Ship a filled sample to yourself and check for leaks and reed damage.",
            "Design for the tall front panel and add setup instructions.",
            "Approve the proof and order your first run.",
          ],
        },
        link: { before: "Our guide to ", text: "choosing retail packaging for a new product", href: "/blog/how-to-choose-retail-packaging-for-a-new-product/", after: " walks through these decisions in order." },
      },
    ],
  },

  'cbd-gummies-boxes': {
    asks: [
      { q: "Should cbd gummies boxes hold a pouch or a jar?", a: "Both work, and they lead to different cartons. A pouch lies flat, so the carton is short and wide, and it ships light. A jar is rigid and protects the gummies from being crushed, but the carton is taller and needs room for the cap. Your choice of closure, and whether it needs to be child-resistant, usually decides it." },
      { q: "How do I fit a QR code for lab results on cbd gummies boxes?", a: "Give it a clear margin, keep it off any fold or crease, and print it large enough to scan from arm's length. Place it on a flat back or side panel. Test it on a printed sample, not on screen. Confirm with your regulator what the code must link to, and make sure that page stays live for the life of the product." },
      { q: "Can cbd gummies boxes have a tamper-evident seal?", a: "Yes. A seal sticker across the tuck flap, or a tear strip built into the carton, shows if the box has been opened. Some states and retailers require tamper evidence, so check what applies to you. A seal sticker is simple to add to an existing carton, while a tear strip needs to be in the structure from the start." },
      { q: "Are there design rules for how cbd gummies boxes look?", a: "In many places, yes. Some states restrict designs that could appeal to children, such as cartoon characters or imagery that looks like ordinary candy. Rules differ from state to state and change over time. Check with your regulator or compliance advisor before you design, because changing artwork after printing means reprinting." },
      { q: "Will cbd gummies boxes protect gummies from heat?", a: "No. A carton is not insulation, and gummies soften and stick together in heat. The pouch or jar keeps moisture out, and the carton keeps the pack tidy and printable. In hot weather, the timing and method of shipping matter far more than the box." },
      { q: "Can one design cover several strengths in cbd gummies boxes?", a: "Yes, as long as each strength is clearly different at a glance. A shared layout with a strong color band or a large strength panel helps avoid mix-ups on the shelf and at packing. Each strength needs its own version of the artwork, with its own proof, so you know which file goes with which product." },
      { q: "What should I confirm with my regulator before ordering cbd gummies boxes?", a: "Confirm which statements, warnings and symbols must appear, any minimum type sizes, whether a child-resistant closure is required, and whether labels need approval before sale. Requirements depend on where you sell. We print what you supply and can block space on the dieline, but the content decisions are yours and your advisor's." },
      { q: "Do cbd gummies boxes for online orders need to differ from retail ones?", a: "Not always, but the needs differ. Retail cartons need shelf presence and may need a hang tab. For online orders, the carton travels inside a shipper, so it needs less shelf impact but must survive the journey. Many brands use one carton for both and add a shipper for online orders." },
      { q: "Can foil or spot UV go on the required text of cbd gummies boxes?", a: "We would keep required text in plain ink. Foil can fill in small type, and spot UV can make text hard to read under shop lights. Use finishes on the logo and brand elements, and keep the required copy simple, high contrast and at full legibility." },
      { q: "Can one print run of cbd gummies boxes cover several states?", a: "It can, if one design meets the strictest rules among the states you sell in. If the differences are too large, keep a blank panel for a state-specific label, or run separate versions. Decide this before ordering, because a run printed for one state's rules may not be usable in another." },
    ],
    guide: [
      {
        h: "Carton and inner pack combinations",
        body: [
          "The carton for gummies is built around the inner pack, and the inner pack does the protecting. Choose the inner pack first, then size the carton to it when filled.",
        ],
        table: {
          head: ["Inner pack", "Carton build", "What to check"],
          rows: [
            ["Foil-laminate stand-up pouch", "Tuck carton sized to the filled pouch", "Filled thickness, not flat size"],
            ["Jar with a child-resistant cap", "Taller carton, sometimes with an insert", "Cap height and diameter"],
            ["Single-serve sachets", "Carton with a divider or a sleeve", "Count per pack and how they stack"],
            ["Trial or sample pack", "Small carton", "Whether required text still fits at that size"],
          ],
        },
        link: { before: "Small required text is where files most often fail, so check our ", text: "packaging file requirements for print-ready artwork", href: "/resources/packaging-file-requirements/", after: " before sending." },
      },
      {
        h: "Questions to take to your regulator or advisor",
        body: [
          "We can block space on the dieline and print what you supply. What must go on the box is a question for your regulator, license terms or compliance advisor. These are the points to raise before artwork starts.",
        ],
        list: {
          items: [
            "Which statements and warnings must appear on the outer carton",
            "Minimum type sizes for required text",
            "Required symbols or marks, and where they must sit",
            "Whether a child-resistant closure is required, and on which part of the pack",
            "Whether tamper evidence is required",
            "Design restrictions on imagery that could appeal to children",
            "What a lab result QR code must link to",
            "Whether labels need approval before sale",
          ],
        },
      },
      {
        h: "Managing artwork versions across strengths",
        body: [
          "A gummies range often has several strengths and flavors, each with its own artwork version. Mix-ups between versions are a real risk, so set up a clear process from the start.",
        ],
        list: {
          ordered: true,
          items: [
            "Build one master layout with fixed brand elements and a variable strength panel.",
            "Give each strength a strong, distinct visual cue, such as a color band.",
            "Name each file with the product, strength and revision number.",
            "Request a dated proof for each version and record which one was approved.",
            "Check each printed sample against its approved proof before the run.",
            "Keep the approved files and proofs together for your records.",
          ],
        },
        link: { before: "Short runs per strength are where it pays to know ", text: "when digital printing beats offset printing", href: "/blog/digital-printing-vs-offset-printing-for-packaging/", after: " on cost." },
      },
    ],
  },
}
