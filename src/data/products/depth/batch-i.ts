import type { DepthMap } from './index'

export const depthI: DepthMap = {
  'beverage-product-boxes': {
    asks: [
      { q: "Can beverage product boxes go straight into a drinks fridge?", a: "Only if the outside face carries a barrier coating. A cold can or bottle pulls moisture out of the air every time the fridge door opens, and that water settles on the carton. Uncoated board drinks it in, the corners go soft and the box starts to lean. Tell us at quoting that the pack will be chilled, because that changes the board we specify." },
      { q: "Which panel of beverage product boxes should carry the drink name?", a: "The panel that faces out when the box stands on the shelf, which is not always the widest one. Narrow cartons for slim bottles are often faced on the short side to fit more across a shelf. Ask the store or check your planogram, then put the name and flavor on that panel in type large enough to read from the aisle." },
      { q: "How big should the type be on beverage product boxes?", a: "Big enough to read from about two meters, which is where a shopper decides whether to walk over. In practice that means the product name is the largest element on the facing panel and sits on a plain, high contrast background. Fine detail, tasting notes and the story belong on the side and back panels, where people read once the box is in their hand." },
      { q: "Do beverage product boxes suit cans as well as bottles?", a: "Yes. A single premium can, such as a craft soda or a canned cocktail sold as a gift, fits a slim tuck end carton well. The can is lighter than glass, so a standard paperboard grade usually copes. Measure the can height to the top of the rim and the diameter at the widest ring, not at the label." },
      { q: "What closure works best on beverage product boxes?", a: "A crash lock base with a tuck top for anything in glass, because the base has to carry the bottle each time the box is picked up by the top. Straight tuck ends at both ends are fine for light cans or small bottles. If shoppers pull the bottle out to look at it, a tuck top is easier to close again than a glued lid." },
      { q: "Will a gloss finish help beverage product boxes in a chiller?", a: "A lamination or aqueous coating gives some protection, but it is not the same as a barrier built for condensation. Gloss also reflects cabinet lighting, so the name can disappear under glare behind a glass door. For chilled shelves a matte barrier finish usually reads better and copes with the moisture. Ask us to quote both if you are unsure." },
      { q: "Can beverage product boxes show the bottle through a window?", a: "They can. A window works when the drink itself sells the product, for example a bright juice, a cold brew with a visible layer or a spirit with an unusual color. It takes print area away from the front panel, so keep the name above or below the opening rather than wrapping it around the cut out." },
      { q: "How do I stop beverage product boxes sliding off a sloped shelf?", a: "Many chiller shelves tilt forward so stock rolls to the front. A box with a flat, square base and a crash lock that sits level holds better than one with a tuck flap that leaves a ridge underneath. Send us a photo of the fixture if the shelf has a slope or a front rail, and we can size the base to it." },
      { q: "Should barcodes go on the beverage product box or the bottle?", a: "If the box is how the item is sold, the barcode goes on the box, on a side or base panel where it is flat and easy to scan. A barcode on the bottle is hidden once it is boxed, so the till cannot read it. Keep the code away from fold lines and the glue flap so it prints cleanly." },
      { q: "Can one design cover several flavors of beverage product boxes?", a: "Yes. A common approach is one shared layout with a color band or flavor panel that changes per variant. Each flavor is still its own print version, so tell us how many variants and the quantity of each. On a shelf, a strong color change per flavor helps shoppers find their usual one far faster than a small text label." },
    ],
    guide: [
      {
        h: "Where the box will stand decides the board",
        body: [
          "The same drink can be sold in very different places, and each one is hard on a carton in its own way. A box that looks perfect on an ambient shelf in a deli can sag after a week in a cooler at a gas station. Before you pick a finish, write down every place the boxed product will sit between your filling line and the customer.",
          "The table covers the usual retail settings and what each one asks of the box.",
        ],
        table: {
          head: ["Where it sells", "What the box faces", "What to ask for"],
          rows: [
            ["Ambient shelf in a grocery or deli", "Handling, light and dust over a long shelf life", "Standard paperboard with a scuff resistant coating"],
            ["Glass door chiller", "Condensation each time the door opens", "Barrier coated outer face and a matte finish against glare"],
            ["Open front cooler with a sloped shelf", "Constant cold air and stock sliding forward", "Flat crash lock base and a barrier coat"],
            ["Gift and specialty aisle", "Close inspection in the hand", "Heavier board, a window or a foil detail on the name"],
            ["Online order shipped in a mailer", "Knocks inside the outer carton", "A snug fit, plus an insert or divider in the mailer"],
          ],
        },
        link: { before: "For the difference between laminations, aqueous coats and barrier treatments, see our ", text: "packaging coatings and laminations compared", href: "/resources/packaging-finishes-guide/", after: ", which explains what each one actually protects against." },
      },
      {
        h: "A front panel checklist for drinks sold one at a time",
        body: [
          "A single drink competes with dozens of others at the same eye level. Shoppers scan the shelf for a name or a color they recognize, and they give each pack well under a second. The front panel has one job, and everything else can move to the sides.",
        ],
        list: { items: [
          "Drink name as the largest element, readable from about two meters",
          "Flavor or variant shown by a strong color block as well as words",
          "Volume and any legally required statements placed where your market requires them",
          "Plain background behind the name, with no photo running under the text",
          "Barcode on a flat side or base panel, clear of folds and the glue flap",
          "Story, tasting notes and serving ideas kept for the back panel",
        ] },
      },
      {
        h: "How to brief us on a boxed drink",
        body: [
          "We can only size a carton well if we have the container in front of us, or very accurate numbers. Glass bottles vary from batch to batch more than most people expect, so a little clearance is built in. Follow these steps and the first proof is usually close to final.",
        ],
        list: { ordered: true, items: [
          "Measure the filled container: total height with the cap, widest diameter, and the shoulder if it is shaped.",
          "Weigh one filled unit so we can choose the board and base style for the load.",
          "Tell us every place it will sit, including any chiller, cooler or warm stockroom.",
          "Say which panel faces the shopper and whether stores face it on the short or long side.",
          "List the flavors or variants and the quantity of each, starting from the 100 unit minimum per order.",
          "Ask for a plain sample with a real bottle inside before you approve the printed run.",
        ] },
        link: { before: "If your range is mostly fresh, cold drinks with a short shelf life, compare these cartons with our ", text: "juice packaging built for chiller cabinets", href: "/juice-packaging/", after: " before you settle on one format." },
      },
    ],
  },
  'bottle-boxes': {
    asks: [
      { q: "Can bottle boxes have a carry handle for two bottles?", a: "Yes, a cut handle or a separate handle panel works well for a pair. The handle area needs reinforcing, because two full glass bottles hang their whole weight off that one strip of board when a customer lifts the box. Tell us the bottles go in as a pair, and we will place the handle over the divider so the load is shared across both sides." },
      { q: "Do bottle boxes for a pair of wine bottles need a divider?", a: "Yes. Two glass bottles touching each other will knock together every time the box is moved, and that is how labels scuff and necks chip. A simple corrugated divider down the middle keeps them apart and also stiffens the box, so the walls bulge less when it is carried. It folds flat with the box and slots in at packing." },
      { q: "Which opening style suits bottle boxes given as gifts?", a: "A front opening door or a lift off lid feels like a gift. A top tuck that the bottle slides out of feels like a shipping carton. For wine and spirits sold as presents, many brands pick a box that opens along the long side so the whole bottle and label are seen at once. It does use more board, so weigh it against how often the box is gifted." },
      { q: "Can bottle boxes ship wine or spirits to customers by parcel?", a: "A retail bottle box on its own is rarely enough for a parcel journey. Parcels get dropped and stacked in ways a shop shelf never sees, so most brands put the retail box inside a shipper with a fitted insert. Carriers also set their own rules for sending alcohol, so check those with your carrier before you plan direct shipping." },
      { q: "How do I fit an unusual bottle shape in bottle boxes?", a: "Send us a bottle. Flasks, squat decanters and bottles with a wide stopper do not behave like a standard wine shape, and a fitted insert or a shaped cavity often matters more than the outer size. With a real bottle we can cut a plain sample and check that it stands upright and does not tip when the box is lifted on one side." },
      { q: "Can bottle boxes hold a bottle and two glasses together?", a: "They can, with an insert that gives the bottle and each glass its own pocket. Glasses are the fragile part, so their pockets sit away from the outer walls where knocks land. The box ends up wider than a single bottle box, and it is worth sampling with your actual glasses because stem heights and bowl widths vary a lot." },
      { q: "Do bottle boxes work for olive oil, syrups or sauces?", a: "Yes, the same build suits any filled glass bottle. Oils and syrups add one concern: a small drip on the neck will stain board if it is packed before the bottle is wiped. If the bottle has a pour spout or a wax seal, measure the height with it fitted, because those parts often add more height than people expect." },
      { q: "Is printing the inside of bottle boxes worth it?", a: "For gift boxes, often yes. When the lid or door opens, the inside is the first thing the person sees, and a solid color or a short line of text costs far less than a heavier outer. For boxes that are opened at a till and thrown away, skip it and put the budget into a stronger base instead." },
      { q: "What happens if my bottle supplier changes the bottle height in bottle boxes?", a: "Tell us before the next order. Even a few millimeters of extra height can stop a tuck flap closing or crush the cork against the top panel. We keep your dieline on file, so a size change means a revised template and a new proof rather than starting again, and a plain sample with the new bottle is a sensible check." },
      { q: "Can bottle boxes stand on a shop floor as a stacked display?", a: "Corrugated bottle boxes stack well if the board is graded for the weight on the bottom layer. A stack of full wine boxes is heavy, so tell us how many high the display will go. The printed panels should face the same way when stacked, which means the artwork needs to repeat the brand on at least two sides." },
    ],
    guide: [
      {
        h: "Choosing a layout by how many bottles travel together",
        body: [
          "Most bottle boxes are bought for one of a handful of layouts. The number of bottles changes almost everything: the board, whether you need a divider, where a handle can go and how the box opens. Decide the layout first and the rest of the specification follows from it.",
        ],
        table: {
          head: ["Layout", "Typical use", "Build notes", "Watch out for"],
          rows: [
            ["Single bottle", "Wine or spirit sold as a gift at the till", "Tall box, crash lock base, tuck or lid top", "Cork or stopper pressing on the top panel"],
            ["Pair", "Matched red and white, or two of one spirit", "Center divider and a reinforced handle", "Bottles knocking together without a divider"],
            ["Three bottles", "Tasting sets and small vertical flights", "Partitioned insert, often front opening", "Overall weight when carried by one hand"],
            ["Bottle and two glasses", "Gift sets for weddings and corporate gifting", "Shaped insert with a pocket per glass", "Glass stems sitting close to an outer wall"],
            ["Six bottle case", "Cellar door sales and repeat customers", "Double wall board and cell dividers", "Base strength when the case is lifted from the floor"],
          ],
        },
        link: { before: "When a layout needs pockets for the bottles, read about our ", text: "fitted bottle inserts and dividers", href: "/bottle-product-inserts/", after: ", which can be ordered with the outer box so the two fit first time." },
      },
      {
        h: "What we need before we can quote",
        body: [
          "Bottles are heavy and their shapes vary, so a vague brief leads to a revised quote. The list below is what lets us specify a bottle box properly on the first pass. If you only have some of it, send what you have and we will ask for the rest.",
        ],
        list: { items: [
          "A filled sample bottle, or its full height, shoulder width and base diameter",
          "The weight of one filled bottle, and how many go in each box",
          "Whether the box is carried by hand, stacked, shipped or all three",
          "Any closure that adds height, such as a cork, wax seal or pour spout",
          "The opening style you want and whether the inside is printed",
          "Quantity for each design, and the total order, which starts at 100 units",
        ] },
      },
      {
        h: "Packing bottles at your end",
        body: [
          "Bottle boxes arrive flat, and how your team builds and fills them affects damage as much as the board does. A few habits on the packing bench make a real difference, especially with glass.",
          "Run through this order the first time, then pin it up beside the packing table.",
        ],
        list: { ordered: true, items: [
          "Fold the crash lock base and press it fully flat before any bottle goes in.",
          "Slot in the divider or insert while the box is still empty.",
          "Wipe each bottle neck and base so oil, wine or condensation does not mark the board.",
          "Lower the bottle in by the body, not by the neck, and check it stands upright.",
          "Close the top and lift the box by the base once to confirm nothing shifts or rattles.",
        ] },
        link: { before: "Before you commit to a full run, our ", text: "guide to plain and printed samples", href: "/resources/packaging-sampling-guide/", after: " explains what each type of sample can and cannot tell you about fit and finish." },
      },
    ],
  },
  'bottle-sleeves-packaging': {
    asks: [
      { q: "Should bottle sleeves packaging cover the whole bottle or just a band?", a: "Most brands use a band around the body, covering roughly the area a paper label would. It uses less material, leaves the glass and the drink visible above and below, and is quick to slide on. A full height sleeve gives more print area but has to follow the taper at the shoulder, which a flat band cannot do neatly." },
      { q: "Can bottle sleeves packaging go on a tapered bottle?", a: "It can, but a straight band on a taper will always try to slide toward the narrow end. The fix is to size the sleeve so it grips at the point where you want it to stop, or to cut the band as a slight curve so it follows the taper. Send us the bottle and tell us where the sleeve should sit, and we will sample it on the glass." },
      { q: "Are bottle sleeves packaging supplied glued or flat?", a: "Both are possible. A glued tube is fastest to apply on a filling bench, since staff just slide it down the bottle. Flat sleeves are wrapped around the bottle and closed with a tab, a slot or a glue dot, which suits bottles that are wider at the base than at the point where the sleeve sits, because a closed band could not pass over the base." },
      { q: "Can I use bottle sleeves packaging over an existing label?", a: "Yes, and many small producers do. They keep one plain or lightly labeled stock bottle and change the sleeve per product or batch. Check that the sleeve hides what it needs to hide, and that any legally required information stays visible, either on the sleeve itself or on a part of the label the sleeve leaves uncovered." },
      { q: "Will bottle sleeves packaging survive a cold bottle in an ice bucket?", a: "Not for long if it is a plain paper or light board sleeve. Melting ice and condensation soak into the fibers, and the sleeve softens and tears when the bottle is lifted out. If bottles are served from ice, ask about a coated or laminated stock, and expect the sleeve to be a retail feature rather than something that lasts all evening on a table." },
      { q: "How much overlap do bottle sleeves packaging need?", a: "Enough for the closure to hold without showing a bulky seam. On a glued tube the overlap is a narrow strip behind the brand panel. On a flat wrap with a tab and slot, more length goes into the locking tab. We add the overlap to the dieline for you, so just send the diameter at the position where the sleeve will sit." },
      { q: "Can bottle sleeves packaging carry a neck tag or hanger?", a: "Yes, a neck collar or hang tag can be cut from the same board and printed in the same run. It is useful for a short message, a serving note or a QR code without crowding the main band. Measure the neck just below the lip, where the collar will rest, and allow for any cap or crown that it has to pass over." },
      { q: "Do bottle sleeves packaging work on cans as well?", a: "Yes. Cans are straight sided, which makes sizing simpler than on glass, and a sleeve lets a craft brewer or soda maker brand plain cans in small batches. Measure the diameter of the body, not the rim. On cans that go into a fridge, condensation is the main risk, so the stock choice matters more than on ambient shelves." },
      { q: "Can different flavors share one bottle sleeves packaging design?", a: "They can share a layout, with a changing color, illustration or flavor name. Each variant is still printed as its own version, so tell us the number of designs and the quantity for each. A clear color change between flavors helps staff pick the right sleeve at the bench and helps shoppers find their usual one." },
      { q: "Do bottle sleeves packaging protect the bottle in transit?", a: "No. A sleeve is a branding layer and carries no load. It will not stop glass breaking if a case is dropped, so bottles still need a shipper and dividers for transport. Some brands ship plain bottles and put the sleeves on at the shop or bar, which keeps the sleeves clean and unscuffed for display." },
    ],
    guide: [
      {
        h: "Band, full wrap or neck collar",
        body: [
          "A sleeve is the cheapest way to make a plain bottle look like your own product, but there is more than one shape to pick from. The right choice depends on the bottle profile, how many products share the same glass, and how the sleeves will be put on.",
          "This comparison should help you narrow it down before you ask for a sample.",
        ],
        table: {
          head: ["Format", "Best for", "Limits"],
          rows: [
            ["Body band, glued tube", "Straight sided bottles filled in batches", "Cannot pass over a base wider than the band"],
            ["Body band, flat with tab lock", "Bottles wider at the base than at the band", "Takes a few more seconds per bottle to close"],
            ["Full height wrap", "Large print area for a story or illustration", "Wrinkles over a shoulder unless shaped to it"],
            ["Neck collar", "Short message, flavor call out or QR code", "Small print area and needs a separate fit check"],
            ["Band plus neck collar", "Premium look on a plain stock bottle", "Two parts to apply and keep in step"],
          ],
        },
        link: { before: "If you are weighing a sleeve against other branding routes, our page on ", text: "other sleeve formats we produce", href: "/custom-sleeves/", after: " shows the band and wrap styles side by side." },
      },
      {
        h: "Measuring for a sleeve that stays put",
        body: [
          "Almost every sleeve problem comes from measuring the wrong part of the bottle. A ruler on a curved surface is also not very accurate, so use a strip of paper instead: wrap it around the glass where the sleeve will sit, mark where it meets, and measure the strip flat.",
        ],
        list: { items: [
          "Circumference at the exact height where the sleeve should rest",
          "Circumference at the widest point the sleeve must slide past",
          "Height of the band you want, and its distance from the base",
          "Whether the bottle tapers inside that band",
          "Any existing label the sleeve has to cover or leave visible",
        ] },
      },
      {
        h: "Setting up artwork for a wraparound band",
        body: [
          "A sleeve has no front panel in the way a carton does. Whatever faces out depends on how each bottle was turned when the sleeve went on, so the design has to work from more than one angle. The seam is the one place you cannot put anything important.",
        ],
        list: { ordered: true, items: [
          "Start from the dieline we supply, which already includes the overlap or tab.",
          "Mark the seam position and keep text and logos well clear of it.",
          "Repeat the brand name at least twice around the band so it shows from any angle.",
          "Check the flavor or product name reads with the bottle standing upright.",
          "Order a plain sample, wrap it on a real bottle and photograph it from four sides before you approve print.",
        ] },
        link: { before: "For bleed, safe areas and color settings, follow our ", text: "dieline setup and artwork preparation guide", href: "/resources/dieline-and-artwork-guide/", after: " before exporting the file." },
      },
    ],
  },
  'bottle-tube-packaging': {
    asks: [
      { q: "How tight should the lid be on bottle tube packaging?", a: "Firm enough that the tube can be held by the lid without the body dropping off, but loose enough to open with one easy pull. A lid that is too tight makes customers twist and tear the wrap, and one that is too loose falls off on the shelf. We adjust the fit on a plain sample, so try it in your own hands before approving the run." },
      { q: "How do I stop a bottle rattling inside bottle tube packaging?", a: "Size the internal height to the bottle including its closure, with only a small clearance, and add a neck ring or a disc of board under the lid if the bottle shape leaves a gap. A round bottle in a round tube has little room to move sideways, so most rattle is up and down. A plain sample with the real bottle shows it at once." },
      { q: "Can bottle tube packaging hold a square or flat bottle?", a: "It can, but a round tube around a square bottle leaves space at the sides and the bottle can twist. For flat flasks or square spirits bottles, a shaped insert inside the tube holds it still. In some cases a rectangular box suits the bottle better, so send us the bottle and we will tell you which format makes more sense." },
      { q: "Which end of bottle tube packaging carries the weight?", a: "The base, every time the tube is picked up or stood down. A full spirits bottle rests its whole weight on that disc, so it is specified as a structural part, glued and plugged into the wall rather than a simple cap. The lid only carries weight if someone lifts the tube by it, which is why the lid fit also matters." },
      { q: "How is artwork wrapped around bottle tube packaging?", a: "The print runs as one continuous band around the tube, with a single seam where the wrap meets itself. Designs that flow all the way round work beautifully on a tube. Plan the seam position so it sits at the back, away from the brand name, and remember the lid usually carries its own separate wrap that needs to line up with the body." },
      { q: "Can bottle tube packaging have a window?", a: "A window can be cut into the wall to show the label or the color of the drink. Because the wall is the structure of the tube, a large opening weakens it, so keep the window narrow and away from the base. For a heavy bottle, many brands choose a printed image of the bottle instead and keep the wall intact." },
      { q: "Do bottle tube packaging ship assembled?", a: "Tubes are rigid and cannot fold flat, so they ship made up, with lids fitted or nested alongside. That takes more space in transit and in your storeroom than a flat carton would. Plan storage before ordering a large run, and keep tubes standing upright in a dry place so the ends stay round." },
      { q: "Will bottle tube packaging roll off a shelf?", a: "Standing upright, no. Laid on its side, a tube will roll, which matters on sloped shelving or in a gift basket. Retailers usually stand them in a row. If your tubes will be shown lying down, ask us about a flat display tray or a small stand so they stay in place." },
      { q: "Can bottle tube packaging include a pull ribbon or tab?", a: "Yes. A ribbon or pull tab under the base disc or the neck ring helps the customer lift a snug bottle out without tipping the tube. It is a small detail, but on a heavy bottle in a close fitting tube it stops people reaching in and pulling at the neck. Tell us at quoting if you want one." },
      { q: "Is bottle tube packaging suitable for gift sets with two bottles?", a: "A wider tube can take two miniatures side by side, or a bottle with a small accessory, using an insert to separate them. Two full size bottles are better in a rectangular box, because a tube wide enough for both becomes awkward to hold and wastes space around the curve. We can sample both options if you are undecided." },
    ],
    guide: [
      {
        h: "When a tube beats a box for a bottle",
        body: [
          "Tubes look premium and hold a round bottle closely, but they are not right for every product. They take more storage space, cost more to ship to you because they cannot fold flat, and do not stack the way cartons do. Here is how they compare in the situations where buyers usually weigh the two.",
        ],
        table: {
          head: ["Situation", "Tube", "Rectangular box"],
          rows: [
            ["Single round spirits bottle as a gift", "Strong choice, close fit and a premium feel", "Works, but leaves corners of empty space"],
            ["Square or flat flask", "Needs a shaped insert to stop twisting", "Usually the better fit"],
            ["Large storeroom stock", "Takes space, ships made up", "Ships flat and stores compactly"],
            ["Wraparound illustration", "One continuous surface with no panel breaks", "Art is split across four faces"],
            ["Stacked shop floor display", "Must stand upright in rows", "Stacks in blocks"],
          ],
        },
        link: { before: "If the comparison points toward a carton, look at our ", text: "corrugated bottle boxes with dividers", href: "/bottle-boxes/", after: " for single bottles and small sets." },
      },
      {
        h: "Parts of a bottle tube to specify",
        body: [
          "A tube is several parts working together. Buyers often describe only the outside, and the parts that matter most for a heavy bottle get left on default settings.",
        ],
        list: { items: [
          "Body: internal diameter, height and wall thickness",
          "Base: a glued and plugged disc rated for the filled bottle",
          "Lid: depth and friction fit, plus whether it has its own wrap",
          "Neck ring or spacer disc to stop vertical movement",
          "Outer wrap: paper, finish and seam position",
          "Optional ribbon pull or window",
        ] },
      },
      {
        h: "From bottle to approved tube",
        body: [
          "Because tubes are rigid and made up, a sizing mistake shows up as a whole pallet of unusable stock. A careful sequence before the run avoids that.",
        ],
        list: { ordered: true, items: [
          "Send a filled bottle with its closure fitted, plus its weight.",
          "Agree the internal height, diameter and base build with us.",
          "Check a plain sample for lid fit, rattle and how the bottle comes out.",
          "Place the artwork on the wrap template, with the seam at the back.",
          "Approve the proof, and plan upright storage space for the delivery.",
        ] },
        link: { before: "Tube wraps can be printed in several ways, and our ", text: "digital, offset and screen printing compared", href: "/resources/printing-methods-guide/", after: " page shows which suits a short or long run." },
      },
    ],
  },
  'bottle-wrapping-paper': {
    asks: [
      { q: "How big should a sheet of bottle wrapping paper be for a wine bottle?", a: "Longer than the bottle by enough to fold under the base and gather well above the neck, and wide enough to go round with a generous overlap. Most stores find a sheet sized to the bottle surface is too small once those folds are made. Wrap a real bottle in plain paper, trim it to what felt comfortable, and send us that sheet as your size." },
      { q: "Can one size of bottle wrapping paper cover wine, spirits and magnums?", a: "One sheet can cover standard wine and most spirits if it is cut for the tallest of them, but a magnum or a wide decanter will need a larger sheet. Many shops order two sizes: one for everyday bottles and one for large formats. Using a big sheet on a small bottle wastes paper and leaves a bulky, untidy neck." },
      { q: "Which paper weight works best for bottle wrapping paper?", a: "A middle weight that folds crisply without cracking. Very light paper tears where it is twisted at the neck, and very heavy paper fights the fold and springs open. Ask for a few weights as plain samples and wrap the same bottle in each. Staff will usually agree on one within a few tries." },
      { q: "Is glassine or kraft better for bottle wrapping paper?", a: "Glassine is smooth, slightly translucent and feels refined, and it lets a little of the bottle shape show. Kraft is stronger, has a natural look and hides the bottle completely. Kraft suits farm shops and craft brewers; glassine suits wine shops and gift stores. Both fold well at the neck if the weight is right." },
      { q: "What pattern scale suits bottle wrapping paper?", a: "Small to medium repeats. A wrapped bottle shows only part of the sheet, folded and twisted in different places each time, so a large single logo usually lands sideways or disappears into a fold. A small repeating logo, icon or pattern looks good from any angle and makes every wrapped bottle look on brand." },
      { q: "How do staff wrap a bottle quickly with bottle wrapping paper?", a: "Lay the bottle on its side near one edge, roll it up in the sheet, fold the base end flat underneath, then gather the top and twist or tie it at the neck. With practice it takes seconds. A sheet cut to the right size is what makes it fast, because staff are not trimming or patching at the counter." },
      { q: "Should bottle wrapping paper come in sheets or on a roll?", a: "Sheets cut to size are quickest at a busy counter, since every wrap uses the same amount of paper. Rolls give flexibility for odd bottle shapes but slow staff down and lead to uneven wraps. Shops that wrap mostly standard bottles generally prefer sheets, kept flat in a drawer or tray under the counter." },
      { q: "How do I keep bottle wrapping paper flat at the counter?", a: "Store sheets flat, not rolled, and away from heat or a damp back door. Paper takes on moisture and curls when the air changes, which makes it fiddly to lay out. A shallow drawer or a weighted tray works well. Open only one pack at a time so the rest stays clean and flat." },
      { q: "Can bottle wrapping paper be printed on both sides?", a: "It can. A printed inside is a nice touch when the gift is unwrapped, but it adds a print pass and makes the sheet harder to see through on glassine. For most shops, one printed side with a plain inside is enough. Print the outside, which is the face guests see on the table." },
      { q: "What closes bottle wrapping paper at the neck?", a: "A ribbon, twine, a tie or a printed sticker. Ribbon looks the most finished, twine suits kraft, and a round sticker is fastest. A sticker with your logo closes the twist and puts your name at eye level when the bottle is handed over, which a plain ribbon cannot do." },
    ],
    guide: [
      {
        h: "Picking a paper for the shop you run",
        body: [
          "Bottle wrapping paper is a counter service, so the paper has to suit both the look of the shop and the speed of the staff using it. The table pairs the common shop types with a paper and a finish that tend to work there.",
        ],
        table: {
          head: ["Shop type", "Paper that suits", "Pattern and closure"],
          rows: [
            ["Wine merchant", "Glassine or smooth white paper", "Small logo repeat, ribbon at the neck"],
            ["Farm shop or craft brewery", "Recycled kraft paper", "One color print, twine and a sticker"],
            ["Gift store selling spirits and oils", "Uncoated text paper in a brand color", "All over pattern, printed seal sticker"],
            ["Restaurant selling bottles to take home", "Greaseproof or glassine sheet", "Simple logo repeat, quick sticker close"],
          ],
        },
      },
      {
        h: "Working out the right sheet size",
        body: [
          "Wrapping a bottle uses more paper than its surface area suggests, because the base fold and the gathered neck each eat a large piece of the sheet. The best way to set the size is a test at your own counter rather than a calculation.",
        ],
        list: { ordered: true, items: [
          "Pick the tallest and widest bottle you sell most often.",
          "Wrap it in plain paper from a roll, the way your staff would wrap it for a customer.",
          "Trim the sheet until the base fold sits flat and the neck gathers neatly.",
          "Measure that trimmed sheet and add a small margin.",
          "Repeat for any large format bottle you sell, and decide whether it needs a second size.",
          "Send us both sizes with your bottle list when you ask for a quote.",
        ] },
        link: { before: "Once the size is set, follow our steps on ", text: "preparing print-ready artwork files", href: "/blog/how-to-prepare-artwork-for-custom-packaging/", after: " so the repeat pattern prints sharp across the whole sheet." },
      },
      {
        h: "Things to check before the first order",
        body: [
          "Wrapping paper is simple, but a few details decide whether staff like using it. Test these with a plain sample pack before you print a full run.",
        ],
        list: { items: [
          "The paper folds at the neck without tearing or cracking",
          "Ink does not rub off on hands or on light clothing",
          "The pattern looks right when folded and twisted at random",
          "Sheets lie flat after a few days at your counter",
          "The size works for at least nine out of ten bottles you sell",
        ] },
        link: { before: "If you would rather brand the bottle itself than wrap it, compare with our ", text: "printed sleeves for plain bottles", href: "/bottle-sleeves-packaging/", after: ", which stay on the bottle through display and sale." },
      },
    ],
  },
  'e-juice-display-boxes': {
    asks: [
      { q: "How many bottles should e juice display boxes hold?", a: "Enough to fill the front of a counter without hiding the till. Many stores work with a unit for one flavor range, holding a small block of bottles in rows, rather than one large unit for everything. Tell us the bottle size and how many flavors and strengths you want on show, and we will lay out the positions to suit the counter space." },
      { q: "Can e juice display boxes hold both 10ml and 30ml bottles?", a: "One unit can, if each position is cut to its own bottle size, but it is easier to keep sizes in separate units. A 10ml bottle in a pocket made for 30ml will lean and fall over. If you sell both, consider two matching units with the same artwork, one for each size, so they still look like a set." },
      { q: "Where should warning copy go on e juice display boxes?", a: "On a panel the customer can see while looking at the display, not only on the bottles. Requirements differ by state and country, and some apply to displays as well as products, so check the rules for the places you sell before you finalize the artwork. We will size and place the copy as your rules require, but we do not decide what it must say." },
      { q: "How do e juice display boxes stop small bottles falling over?", a: "Each bottle sits in its own cut position, so it cannot roll or tip into its neighbors. A stepped or tiered layout lets back rows stand higher than front rows, keeping every label visible. Without positions, small round bottles slide to the front of an open tray the first time a customer picks one up." },
      { q: "Can each slot in e juice display boxes show a flavor name?", a: "Yes, and it is worth doing. Printing the flavor and strength on the step in front of each position helps staff restock the right bottle in the right place, and helps shoppers who are browsing by flavor. When the bottles sell out, the printed label also shows what needs to be reordered." },
      { q: "Do e juice display boxes need a tall header card?", a: "A header raises the brand name above the bottles so it reads from across the store. On a busy counter that can be the difference between being seen and being missed. Keep it short and simple, and check the overall height against any shelf or screen above the counter so it actually fits." },
      { q: "Are e juice display boxes for behind the counter or on it?", a: "Both are common. A unit behind the counter is a menu the customer reads at a distance, so flavor names need bigger type. A unit on the counter is closer and often within reach, so the layout should keep strength and flavor clear at arm's length. Tell us where it will stand and we will size the copy to that distance." },
      { q: "Can e juice display boxes ship to stores already filled?", a: "They can ship filled inside an outer shipper, which lets the store put the unit straight on the counter. The positions keep bottles separated in transit, but a filled display still needs an outer carton. If the units ship flat to be filled in store, include simple folding instructions on an inside flap." },
      { q: "How long do e juice display boxes last on a counter?", a: "A paperboard counter unit is meant for a promotion or a product range cycle, not years of use. Customers handle it constantly, so expect scuffed corners over time. A laminated finish helps, and some brands order a small refill run so stores can swap tired units when a new range or flavor launches." },
      { q: "Can e juice display boxes carry a QR code?", a: "Yes. A QR code on the header or a side panel can link to flavor notes, ingredient sheets or your product page. Place it on a flat panel at a height where a phone can scan it easily. Check that the page it points to also follows any rules that apply to marketing in your category." },
    ],
    guide: [
      {
        h: "Layouts for a counter in a regulated category",
        body: [
          "E juice displays sit in small spaces and hold small, easily tipped bottles. The layout has to keep every flavor visible, every bottle upright and the required copy readable. These are the layouts we see most, and where each one suits.",
        ],
        table: {
          head: ["Layout", "Where it suits", "Main trade off"],
          rows: [
            ["Single row tray with a header", "Narrow counter beside the till", "Holds the fewest flavors"],
            ["Two or three tier steps", "Main counter facing the customer", "Taller, check space under shelves"],
            ["Grid of pockets, flat", "Wall or back counter, read at a distance", "Back rows harder to see up close"],
            ["Split unit by bottle size", "Stores stocking 10ml and 30ml", "Two units to place and restock"],
          ],
        },
        link: { before: "For more formats beyond vape ranges, see our ", text: "general counter display box options", href: "/counter-display-boxes/", after: ", including open trays and tiered stands." },
      },
      {
        h: "A compliance and layout checklist",
        body: [
          "This category has more rules than most, and they change from place to place. We print what you give us, so confirm the copy with your own compliance advice before sending artwork. Then check the display against this list.",
        ],
        list: { items: [
          "Required warnings visible on the display itself, not only on bottles",
          "Copy sized to whatever your rules specify",
          "Flavor and strength printed in front of each position",
          "Positions cut to the exact bottle size, including the cap",
          "Overall height checked against shelves and screens above the counter",
          "Folding guide printed inside if stores build the unit themselves",
        ] },
      },
      {
        h: "Steps to brief a vape display",
        body: [
          "A tight brief keeps the first sample close to the final unit. Bottles in this category are small and look alike, so precise measurements matter more than usual.",
        ],
        list: { ordered: true, items: [
          "Send a filled bottle of each size, with the child resistant cap fitted.",
          "Count the flavors and strengths you want displayed at once.",
          "Measure the counter space, including any shelf or screen above it.",
          "Confirm your required warning copy and where it must appear.",
          "Approve a plain sample with bottles in place before the printed run.",
        ] },
        link: { before: "If the display will go into chain stores, read about ", text: "what retailers expect from display units", href: "/blog/retail-ready-packaging-requirements-for-store-shelves/", after: " before you finalize the footprint." },
      },
    ],
  },
  'juice-packaging': {
    asks: [
      { q: "Can juice packaging leave space for a printed use by date?", a: "Yes, and it should. Fresh juice has a short life, so the date changes with every batch. Leave a clear, uncoated or lightly coated patch where you can stamp, print or add a small label at filling. Check that your date ink or label sticks to that finish before you print the full run, because some coatings repel ink." },
      { q: "Does juice packaging work for cold pressed juice cleanses?", a: "Yes. A cleanse is usually several bottles for each day, so a carrier or box with a cell per bottle keeps the set together in the fridge. Number or color code the cells so the customer drinks them in order. The box sits in a home fridge for days, so the barrier coat matters as much there as in the shop." },
      { q: "Will ink run on juice packaging in a wet chiller?", a: "It can if the print sits on top of the coating, because constant moisture lifts it. The safer build has the print under the barrier layer, so the water never reaches the ink. Ask us to confirm the print and coating order on your proof. It is invisible on day one, and very visible after a week in a cabinet." },
      { q: "Can juice packaging hold bottles for a multipack?", a: "Yes. Two, four and six bottle carriers are common for juice and smoothies. Each cell holds a bottle, and the carrier often has a handle. Size the cells to the bottle with condensation in mind: a very tight cell rubs a wet label, so leave a little room around each bottle." },
      { q: "How does juice packaging cope with home delivery in cooler bags?", a: "Delivery with ice packs means wet board against the ice. If the juice box travels in a cooler bag, either coat it on both faces or put it in a liner bag before the ice packs go in. Uncoated board straight against an ice pack goes soft within the trip and arrives looking tired." },
      { q: "Should juice packaging show the fruit color through a window?", a: "Bright juices sell on color, so a window can help, especially for green or deep red blends. Condensation will mist the inside of a window in a chiller, though. If the cabinet runs very damp, a printed color panel matched to the juice can work better than a misted window." },
      { q: "What board grade suits juice packaging for glass bottles?", a: "Glass juice bottles are heavier than PET, so a carrier for four or six of them needs a stronger base and handle than one for plastic. Send the filled weight of the bottles and how many travel together. We grade the board to that weight with the barrier coat on top." },
      { q: "Can juice packaging be stacked in a walk in cooler?", a: "It can, if the board is graded for wet conditions as well as weight. Cold, damp board loses stiffness, so a stack that stands fine in a dry room can lean after a day in a cooler. Tell us the stack height and how long it stays there." },
      { q: "Where should flat juice packaging be stored before filling?", a: "In a dry, ambient room, not in the cold room with the juice. Flat board kept in a cooler slowly takes on moisture, so it is already softer before the first bottle goes in, and cartons can warp out of square. Bring only the day's quantity into the cold area shortly before packing and keep the rest sealed in its cartons." },
      { q: "How do I show flavors clearly on juice packaging?", a: "Use a strong color per flavor, matched to the fruit, and put the flavor name large on the face that looks out of the chiller. Shoppers choose juice fast and by color first. A small flavor name in fine type gets lost behind a glass door with lights and reflections." },
    ],
    guide: [
      {
        h: "Formats for fresh juice and smoothies",
        body: [
          "Juice brands use several pack formats, often at the same time, and each one has a slightly different job in the cold chain. The table shows the common ones and what each must handle.",
        ],
        table: {
          head: ["Format", "Typical use", "What it must handle"],
          rows: [
            ["Single bottle carton", "Premium cold pressed juice sold one at a time", "Condensation on every face in a glass door chiller"],
            ["Two to six bottle carrier", "Multipacks and family packs", "Weight on the handle while the board is cold and damp"],
            ["Cleanse kit box", "Several days of bottles in order", "Days in a home fridge, plus the trip home"],
            ["Delivery box with ice packs", "Subscription juice delivered to homes", "Direct contact with ice packs and melt water"],
            ["Counter tray", "Juice bars selling grab and go bottles", "Wet bottles placed straight onto the tray"],
          ],
        },
        link: { before: "When a multipack is the main seller, look at our ", text: "six bottle carrier boxes with dividers", href: "/6-inserts-carrier-boxes/", after: ", which are graded for the weight of a full set." },
      },
      {
        h: "Points to settle with us for chilled juice",
        body: [
          "Juice is one of the hardest settings for board packaging. It sits in cold, wet air for its whole selling life, and the box often goes home to another fridge. These points decide whether the pack still looks good on day five.",
        ],
        list: { items: [
          "Barrier coating on the outside face, where condensation forms",
          "Print under the barrier, not on top of it",
          "A patch for the use by date that accepts your ink or label",
          "Cells sized with a little room for wet labels",
          "Base and handle graded for full bottles while cold",
          "Plan for ice pack contact if you deliver",
        ] },
        link: { before: "For background on coated boards and films, see our ", text: "board grades and barrier materials explained", href: "/resources/packaging-material-guide/", after: " and match a material to the failure you want to prevent." },
      },
      {
        h: "Testing a juice pack before launch",
        body: [
          "A juice box can look perfect on approval day and fail after a few days in a real cabinet. Test it the way it will be used, which takes about a week.",
        ],
        list: { ordered: true, items: [
          "Order plain and printed samples with the barrier you plan to use.",
          "Fill them with real bottles straight from your cold room.",
          "Leave them in a working chiller for at least five days.",
          "Check corners, the base, the handle and any print for softening or lifting.",
          "Stamp your use by date on the patch and rub it to test the ink.",
          "Adjust the specification, then approve the production proof.",
        ] },
      },
    ],
  },
  'kraft-bottle-boxes': {
    asks: [
      { q: "Will my brand colors look the same on kraft bottle boxes?", a: "No, and it is better to plan for that. Kraft is brown, so every ink prints over a tan base and darkens. Reds go toward brick, blues toward navy, and pale tints can vanish. Dark inks such as black, deep green or burgundy hold up best. Ask for a printed sample if a specific color matters to you." },
      { q: "Can you print white ink on kraft bottle boxes?", a: "White on kraft is a popular look, but white is less opaque than people expect on a brown base, and it can look slightly see through. Ask whether a second pass of white is possible on your design, since it builds opacity. Treat it as a design feature, ideally on bold shapes and larger type, and check it on a printed proof before ordering." },
      { q: "Do kraft bottle boxes vary in shade between orders?", a: "Some variation is normal, because kraft is unbleached paper and its color depends on the fibers in each batch. Within one run the shade is consistent. Across orders months apart, you may see a slightly lighter or darker brown. If you need a very steady shade, keep a box from your first order to compare." },
      { q: "Why do kraft bottle boxes show fingerprints and marks?", a: "Uncoated kraft absorbs oil from hands, drips from bottles and any water it touches, and the marks stay visible. That is part of its natural character, but on a gift shelf it can look grubby. A clear matte coating reduces marking while keeping most of the raw look. Gloss coatings protect more but make the kraft look less natural." },
      { q: "Are kraft bottle boxes a good fit for chilled craft beer?", a: "Only with a coating. Kraft stains quickly when condensation hits it, and the marks show far more than on white board. If the bottles go into a fridge or ice bucket, ask for a moisture resistant coat on the outside. For room temperature shelves, plain uncoated kraft is fine." },
      { q: "How many colors should I print on kraft bottle boxes?", a: "One or two colors usually look best. The brown board is already a strong visual element, and full color photos on kraft tend to look muddy. Many craft brands use one dark ink plus a stamped or foil detail on the name. That restraint also suits buyers who pick kraft for its honest, simple look." },
      { q: "Can kraft bottle boxes be easily recycled?", a: "Plain, uncoated kraft is among the easiest boards to recycle at the curb. Adding plastic windows, heavy laminations or foil makes it harder. If recyclability is part of why you chose kraft, keep the build simple and ask us to confirm which finishes and coatings to avoid for your market." },
      { q: "Do kraft bottle boxes suit hand applied labels?", a: "Yes. Some brands order plain or one color kraft boxes and add a small printed label per product or batch. That keeps one box for many products, which helps small producers. Choose a label adhesive that grips rough kraft well, and test it, because smooth labels can lift from uncoated board." },
      { q: "Is kraft weaker than white board for bottle boxes?", a: "Kraft board is often strong for its weight, because the unbleached fibers are long. What matters for bottles is the grade and the base build, not the color. A heavy glass bottle needs the right grade and a reinforced base in either kraft or white." },
      { q: "Can kraft bottle boxes include a twine handle?", a: "Yes. A twine or rope handle threaded through punched holes suits the rustic look. It has to be anchored through a reinforced area so the bottle weight does not tear the board. Tell us the filled weight so we can place the holes and reinforcement correctly." },
    ],
    guide: [
      {
        h: "How print behaves on brown board",
        body: [
          "Printing on kraft is different from printing on white board. The brown base shows through every ink, so the same file looks different on kraft than it does on screen or on white stock. This table shows what to expect from the most common design choices.",
          "If you are unsure, order a short printed sample before committing to a design.",
        ],
        table: {
          head: ["Design choice", "Result on kraft", "Our advice"],
          rows: [
            ["Black or dark ink", "Crisp and high contrast", "Safest choice for small type"],
            ["Pale or pastel color", "Fades into the brown and loses contrast", "Use only on large shapes"],
            ["White ink", "Soft and slightly translucent", "Good for bold logos, test on a proof"],
            ["Full color photo", "Dull and muddy", "Move photos to a label or skip them"],
            ["Foil stamp", "Bright metallic contrast", "Works well on the brand name alone"],
          ],
        },
        link: { before: "For more on recycled, uncoated and plastic free builds, read about ", text: "sustainable packaging options and claims", href: "/blog/sustainable-retail-packaging-options-for-us-businesses/", after: " before you describe your box as recyclable on pack." },
      },
      {
        h: "Keeping kraft clean from packing to shelf",
        body: [
          "Most complaints about kraft boxes are about marks, not strength. A few simple habits keep the boxes looking fresh.",
        ],
        list: { items: [
          "Wipe bottles dry before boxing, especially after chilling",
          "Ask for a matte clear coat if boxes are handled a lot",
          "Store flat boxes in a dry place away from damp walls",
          "Pack with clean, dry hands or light cotton gloves",
          "Keep oily products like olive oil boxed only once the neck is wiped",
        ] },
      },
      {
        h: "Ordering kraft bottle boxes the right way",
        body: [
          "Kraft looks simple, but a careful order avoids surprises with color and marking.",
        ],
        list: { ordered: true, items: [
          "Decide whether the bottle will ever be chilled, and ask for a coating if so.",
          "Keep the design to one or two strong inks, plus a foil or stamp if wanted.",
          "Send your bottle and filled weight for sizing.",
          "Approve a printed proof on kraft, not a screen image.",
          "Keep a finished box from the run as your shade reference for repeat orders.",
        ] },
        link: { before: "If you want the same natural look on other items in your range, browse ", text: "our wider range of kraft packaging", href: "/kraft-packaging/", after: " for boxes, bags and tubes in the same board." },
      },
    ],
  },
  'water-bottle-boxes': {
    asks: [
      { q: "Do water bottle boxes fit bottles with a straw lid?", a: "Yes, if you measure with the straw lid closed and fitted. Straw lids and flip spouts often sit taller and wider than a plain screw cap. If you sell the same bottle with several lid options, size the box to the largest one so a single box works for every version." },
      { q: "Are water bottle boxes strong enough for insulated steel bottles?", a: "Insulated bottles are heavy for their size, with two walls of steel. They need a reinforced base and a stronger board than a plastic bottle would. Tell us the weight of the bottle with its lid, and whether the box is carried home or shipped in a parcel." },
      { q: "How do water bottle boxes stop a metal bottle getting dented?", a: "Dents come from knocks at the base and the shoulder. A fitted insert or a snug box keeps the bottle from hitting the walls. For shipping, put the box inside a mailer with padding at both ends. A metal bottle with a dent is often returned, so this protection matters for online sales." },
      { q: "Can water bottle boxes hang on a peg hook?", a: "Yes. A hang tab with a hole or a euro slot on top lets the box hang on a peg. The tab has to carry the full bottle weight, so it needs a double layer of board. Measure the gap between pegs and shelves in the store too, because tall boxes may not fit under the next row." },
      { q: "Should water bottle boxes show the capacity on the front?", a: "Yes, capacity is one of the first things shoppers check. Put it large on the front, close to the bottle name. If you sell several sizes in the same design, a clear capacity mark per size stops staff and buyers mixing them up on the shelf." },
      { q: "Can water bottle boxes work for corporate gifts with a logo?", a: "Yes. Many companies give branded bottles at events or to staff. The box can carry the company logo, and if you order small runs per client, keep the base design the same and change only the logo panel. That keeps each run quick to proof." },
      { q: "Do water bottle boxes need a window to show the color?", a: "A window helps when color or finish sells the bottle, such as matte powder coats or gradients. If you sell many colors in one design, a window means one printed box works for all of them. Without a window, you would need a printed color mark or a separate print version per color." },
      { q: "Can water bottle boxes include a cleaning brush or extra lid?", a: "Yes, with an insert that holds each item in its own pocket. A loose brush or spare lid will rattle and scratch the bottle. Send all the items together so we can lay out the insert and size the box around the full set." },
      { q: "Are water bottle boxes suitable for kids' bottles?", a: "Yes. Kids' bottles are often shorter and wider, with fun lids and loops. The box can be shaped to match and printed with bright graphics. Measure carefully, as kids' lids often have handles that stick out beyond the body." },
      { q: "How do I show a laser engraved logo through water bottle boxes?", a: "An engraved logo is subtle, so a window positioned over the engraving lets buyers see it. Line up the window with the logo height on the bottle and make sure the bottle is packed facing the right way. Mark the facing direction on the insert to help your packers." },
    ],
    guide: [
      {
        h: "Box style by bottle type",
        body: [
          "Reusable bottles come in many shapes and weights, and the box has to suit each one. A light plastic sports bottle and a double wall steel flask may share a shelf, yet they need very different builds underneath the print.",
          "Find your bottle in the table, then send us one so we can confirm the fit on a plain sample.",
        ],
        table: {
          head: ["Bottle type", "Box style", "Key concern"],
          rows: [
            ["Insulated steel bottle", "Tall box with reinforced base and insert", "Weight and dents"],
            ["Plastic sports bottle", "Light tuck end box with window", "Cap height and color display"],
            ["Glass bottle with sleeve", "Box with fitted insert", "Breakage in transit"],
            ["Kids' bottle with handle", "Wider box shaped to the lid", "Handle and loop clearance"],
            ["Gift set with accessories", "Box with multi pocket insert", "Items moving and scratching"],
          ],
        },
        link: { before: "To measure the assembled bottle correctly, follow our ", text: "guide to measuring products for packaging", href: "/resources/custom-packaging-size-guide/", after: " and allow the right clearance." },
      },
      {
        h: "Measurements we need for reusable bottles",
        body: [
          "Reusable bottles are rarely simple cylinders. Lids, loops and handles all stick out, and they decide the size of the box. Measure the bottle exactly as it will be packed, lid closed and loop folded the way your packers will fold it, because a loop standing upright adds height that a folded one does not.",
        ],
        list: { items: [
          "Height with the lid fully closed",
          "Widest diameter, which may be the lid or a loop",
          "Weight of the bottle with its lid",
          "Any extra items in the box, like straws or brushes",
          "Whether the box will hang on a peg or stand on a shelf",
        ] },
      },
      {
        h: "Steps for a branded bottle launch",
        body: [
          "Launching a new bottle with a branded box goes faster with a clear sequence. The common delay is a lid change late in development, so lock the final lid before you ask for a sample.",
        ],
        list: { ordered: true, items: [
          "Send a finished bottle with its lid and any accessories.",
          "Choose a box style and decide on a window or a printed color mark.",
          "Approve a plain sample to check fit and the lid clearance.",
          "Place your artwork on the dieline, with capacity on the front.",
          "Approve the printed proof before production.",
        ] },
        link: { before: "If the bottles are part of a branded gift for staff or clients, see our ", text: "corporate gift boxes for company gifting", href: "/corporate-gift-boxes/", after: " to present them with other items." },
      },
    ],
  },
  'candle-boxes-with-window': {
    asks: [
      { q: "Where should the window sit on candle boxes with window?", a: "Over the wax, at the height where the color is strongest, not in the middle of the panel. On a jar candle that is often lower than you would place it for balance, because the lid and the empty glass above the wax line show nothing useful. Put a candle in a plain sample and mark the wax line before we cut the window." },
      { q: "Can candle boxes with window use an open cut with no film?", a: "Yes, and some brands like it because shoppers can smell the candle through the opening. The downside is dust and fingers. Wax and glass both collect dust on a shelf, and people will touch the wax through the gap. For candles that sit on display for weeks, a film covered window usually keeps the product cleaner." },
      { q: "Will colored wax fade behind candle boxes with window?", a: "Dyed wax can fade under strong light over time, and a window lets shop lighting reach it. Candles on a sunny shelf or under bright spotlights for months are the ones at risk. Rotate stock, keep displays out of direct sun, and ask your wax supplier about light stability if the color is part of the brand." },
      { q: "What window shape works best on candle boxes with window?", a: "A shape that echoes the vessel or the brand. Arches suit tall jars, circles suit tins and round vessels, and a narrow vertical slot suits pillar candles. Keep the corners rounded rather than sharp, since sharp corners in a die cut can tear when the box is folded or handled." },
      { q: "Should the vessel label show through candle boxes with window?", a: "Only if the label is attractive and lined up. If the jar label is slightly off center, the window shows a crooked label, which looks careless. Many brands use a plain jar with a minimal label and let the box carry the full design, so the window shows the wax rather than a second logo." },
      { q: "Does a window weaken candle boxes with window?", a: "A large window removes board from the panel, so the box flexes more when squeezed. For light candles this rarely matters. For heavy jars, keep a solid border of board around the window and do not run it close to a fold, or the corner can buckle when the box is lifted." },
      { q: "Can a window go on the side of candle boxes with window?", a: "Yes. A side window works when the front panel is busy with branding, or when boxes are displayed side on, such as on narrow shelves. Check how stores will actually face the boxes before deciding, because a window nobody sees does not help sales." },
      { q: "Can I fit a tealight set in candle boxes with window?", a: "Yes, with an insert that holds each tealight and a window showing the row of colors. Tealights are light and small, so a thinner board works. Line the window up with the insert so every tealight sits fully in view rather than half hidden by the frame." },
      { q: "Does frosting on wax look bad through candle boxes with window?", a: "Soy and other natural waxes can develop white frosting on the surface, especially with temperature changes. A window shows it clearly. It is a natural property of the wax, but some shoppers read it as a fault. If your wax frosts, a window over the glass rather than the top surface may be a better choice." },
      { q: "Is the window film on candle boxes with window easy to remove for recycling?", a: "It is glued in, so the customer would need to tear it out. Some do, many do not. If recyclability is a selling point, ask about an open cut window or a smaller film patch, and be careful about what you claim on pack." },
    ],
    guide: [
      {
        h: "Choosing a window for the candle you sell",
        body: [
          "A window only earns its place if it shows something that helps the shopper choose. The type of candle decides what that is and where it should go.",
        ],
        table: {
          head: ["Candle type", "What the window should show", "Window placement"],
          rows: [
            ["Colored jar candle", "Wax color", "Lower front, over the wax line"],
            ["Clear glass with layered wax", "The layers", "Tall vertical slot"],
            ["Tin candle", "Tin lid design", "Top panel, round cut"],
            ["Pillar candle", "Wax texture and color", "Narrow front slot"],
            ["Tealight set", "Row of colors", "Wide strip aligned with the insert"],
          ],
        },
        link: { before: "For heavy candles with overhanging lids, compare with our ", text: "boxes sized for jar candles with lids", href: "/candle-jar-boxes/", after: " before choosing a window format." },
      },
      {
        h: "Window details to confirm before production",
        body: [
          "Window details are easy to get wrong because they only show up when a real candle is inside the box. Confirm these on a plain sample with your actual product.",
        ],
        list: { items: [
          "Window sits over the wax, not the lid or empty glass",
          "Film or open cut, depending on dust and scent",
          "A solid border of board around the window",
          "Rounded corners on the die cut",
          "Vessel label straight and centered if it shows",
          "Inner face coated against fragrance oil",
        ] },
      },
      {
        h: "Steps to get the window in the right place",
        body: [
          "Placing a window well is a small physical task. Doing it with a real candle saves a full reprint.",
        ],
        list: { ordered: true, items: [
          "Order a plain sample in the right size without a window.",
          "Put your candle inside and mark the wax line on the panel.",
          "Draw the window shape you want around that mark.",
          "Send us a photo of the marked sample so we can place the window on the dieline.",
          "Approve a second sample with the window cut before the printed run.",
        ] },
        link: { before: "If recyclability matters to your buyers, read about ", text: "sustainable packaging choices and their trade offs", href: "/resources/sustainable-packaging-guide/", after: " before deciding on film." },
      },
    ],
  },
  'candle-gift-boxes': {
    asks: [
      { q: "What accessories fit in candle gift boxes?", a: "Matches, a wick trimmer, a snuffer, a wick dipper or a small card. Each one needs its own pocket in the insert so it cannot move. Send every item you plan to include, because a trimmer and a snuffer are long and shape the layout more than the candle does. A long tool usually lies along the front edge, with the candle set back behind it, so the whole set is visible as soon as the lid lifts." },
      { q: "Can candle gift boxes have a magnetic lid?", a: "Yes. A magnetic flap gives a satisfying close and keeps the box shut on a shelf. It suits gift sets that may be opened in store to show what is inside. Lift off lids and drawer styles are other options, each giving a different opening feel. A drawer suits a slim set of small candles, while a lift off lid suits a tall jar that should be seen from above the moment the box is opened." },
      { q: "Can I ship candle gift boxes with matches inside?", a: "Carriers often have rules about shipping matches. Check with your carrier before including them in a gift set you send by parcel. If matches are restricted, leave them out of parcel sets and add them in store, or swap in an accessory that ships without restriction, such as a snuffer. Keep the pocket the same size so one insert serves both versions." },
      { q: "Should candle gift boxes have a message card slot?", a: "For gifting, yes. A small slot in the insert or lid holds a printed card or a handwritten note. It turns the box into a ready gift without extra wrapping. Size the slot to a standard card you already use, and place it in the lid or along one edge so the card is the second thing seen after the candle, not something that falls out first." },
      { q: "How do candle gift boxes hold three small candles?", a: "With an insert that has three round or square pockets, spaced so the candles do not touch. Small candles in tins or glass can knock together, so the pockets should hold them firmly. The lid should press lightly on top so nothing lifts out. If the three candles are different scents, print the scent name on the insert beside each pocket so the recipient knows which is which before lighting." },
      { q: "Do candle gift boxes ship flat?", a: "Rigid gift boxes are made up, so they ship assembled and take more storage space. If space is tight, ask about collapsible rigid boxes, which fold flat and pop up when needed. They fold flat for storage and are built up at the packing bench, which takes a little longer per box but frees a lot of shelf space if you hold a big run." },
      { q: "What color should the insert be in candle gift boxes?", a: "The insert is the first thing seen on opening. A black or deep colored insert makes glass and metal accessories stand out. A natural or white insert gives a soft, clean look. Match it to the candle style rather than to the outside of the box. A printed pattern or a short line of text on the insert is a cheap way to make the opening feel considered." },
      { q: "Can candle gift boxes include a ribbon?", a: "Yes. A ribbon around the box or through the lid adds a gift touch. It can be pre tied or tied by hand at packing. Pre tied ribbons are faster at the packing bench but less flexible if you want a different color per occasion, such as a birthday range and a wedding range sharing one box." },
      { q: "How heavy can candle gift boxes be?", a: "A set with a large glass candle and several metal tools adds up quickly. Rigid board handles the weight well, but the insert also needs to be firm enough not to sag. Tell us the total weight so we choose a suitable insert material. A paper wrapped board insert suits most sets, while a very heavy candle may need a thicker board or a foam base under the main pocket so it does not sink over time." },
      { q: "Can candle gift boxes be used for wedding favors?", a: "Yes. Small candle gift boxes make good favors, with a name or date printed on the lid. Small favors are light, so a thinner rigid board or a folding gift box keeps the cost of each one sensible. Order a single design for the whole event, and allow time for proofing, production and transit before the date." },
    ],
    guide: [
      {
        h: "Common candle gift set layouts",
        body: [
          "A gift set is a small arrangement, and each layout needs its own insert. The candle is rarely the hard part. It is the small metal tools and paper items around it that move, scratch and catch the eye when they are out of place.",
          "These are the sets we see most and what each one needs.",
        ],
        table: {
          head: ["Set", "Insert need", "Watch for"],
          rows: [
            ["Candle and matches", "Two pockets, one for the match box", "Matches rubbing on the glass"],
            ["Candle, trimmer and snuffer", "Long pockets for tools", "Metal scratching the vessel"],
            ["Trio of small candles", "Three evenly spaced pockets", "Candles touching in transit"],
            ["Candle and message card", "Pocket plus card slot", "Card bending in the lid"],
            ["Candle with wick dipper", "Narrow pocket for the dipper", "Dipper sliding out"],
          ],
        },
        link: { before: "For single candles that still need a fitted cavity, see our ", text: "single candle boxes with fitted inserts", href: "/candle-boxes-with-insert/", after: " as a lighter alternative." },
      },
      {
        h: "What to decide before quoting",
        body: [
          "Gift boxes have more choices than plain cartons, and each one changes the build. A magnetic flap, a printed insert and a ribbon are all separate steps, so it helps to settle them before asking for a quote rather than adding them one at a time.",
        ],
        list: { items: [
          "Every item in the set, with sizes",
          "Lid style: lift off, magnetic flap or drawer",
          "Insert color and material",
          "Ribbon or card slot",
          "Whether the box ships by parcel",
          "Storage space for assembled boxes",
        ] },
      },
      {
        h: "Building a gift set from start to finish",
        body: [
          "A gift set is built around its contents, so start with the items and work outward. The outer box is the last thing to decide, because its size follows from the insert, not the other way round.",
        ],
        list: { ordered: true, items: [
          "Gather every item in the set and lay them out as you want them seen.",
          "Photograph the layout and send it with the items.",
          "Approve the insert layout on a plain sample.",
          "Choose the outer finish, lid style and any ribbon.",
          "Approve the printed proof and plan assembled storage.",
        ] },
        link: { before: "Our guide to ", text: "insert materials and cavity tolerances", href: "/resources/packaging-insert-guide/", after: " sets board, foam and molded pulp side by side, which helps when a set mixes glass and metal pieces." },
      },
    ],
  },
  'candle-jar-boxes': {
    asks: [
      { q: "Do candle jar boxes fit jars with wooden lids?", a: "Yes, but wooden lids are often wider and thicker than the glass, and they are cut from natural timber, so two lids from the same batch can differ slightly. Measure several lids rather than one, use the largest, and include the lid height in the total. A cavity cut tight to a single sample lid can pinch the next one." },
      { q: "How do candle jar boxes cope with three wick bowls?", a: "A three wick bowl is wide, shallow and heavy, which is the opposite shape to a standard jar. It needs a wide, flat base that will not bow under the weight, and for larger bowls a rigid box is the sensible choice. Weigh a filled bowl and measure it at the rim, which is usually the widest point." },
      { q: "Should the scent name go on the top of candle jar boxes?", a: "If candles are shown in open drawers, crates or low tables, yes. Shoppers often look down at candles rather than across, and a scent name on the top panel lets them browse without lifting each box. On standard shelves the front panel still matters most, so printing the name on both is a good habit." },
      { q: "Where do safety warnings go on candle jar boxes?", a: "On a side or base panel, kept clear of folds and the glue flap so the text stays readable. Warning wording and symbols depend on where you sell, so take them from your own compliance check. Many makers also put a small warning label on the base of the jar itself, since the box is usually thrown away once the candle is lit." },
      { q: "How do I stop fragrance oil marking candle jar boxes?", a: "Use a coated inner face, which stops oil soaking into the board. Candles with a heavy fragrance load can sweat a film of oil onto the wax and glass, especially in a warm room. Let candles cure fully, wipe the jar and the lid rim, and only then box them. A greasy ring on the inside of a gift box is very hard to explain to a customer." },
      { q: "Do candle jar boxes need an insert for shipping?", a: "For parcels, usually yes. A heavy jar in a loose box slides and hits the walls, and glass chips at the base edge. A simple board insert that grips the jar at the shoulder keeps it centered. For boxes sold only over a counter, a snug box without an insert is often enough." },
      { q: "Should candle jar boxes show the burn time?", a: "Burn time is one of the first things buyers compare between candles, so yes, print it on the front or a side panel. Use a figure from your own burn tests on that exact jar, wick and wax, and update the box if any of those change. A stated burn time that customers cannot reach leads to complaints." },
      { q: "Can candle jar boxes color code scent families?", a: "Yes, and it helps on a busy shelf. Give each scent family its own color, such as fresh, floral, woody or gourmand, and keep the layout the same across them. Shoppers who like one candle can then find others in the same family quickly, and staff can restock the right place at a glance." },
      { q: "Will candle jar boxes protect candles from summer heat?", a: "No. Board does not insulate in any useful way, and wax can soften or sink in a hot delivery van or on a sunny porch. Plan shipping around heat, avoid leaving parcels standing over a weekend, and tell customers to bring deliveries inside promptly in warm months." },
      { q: "Do candle jar boxes fit candles in metal tins?", a: "They can, though tins are light and shallow, so a smaller and thinner box usually suits them better than a jar box. Measure with the lid fitted and check for a rolled rim, which adds a little to the diameter. A tin that rattles in an oversized box sounds cheap when a shopper picks it up." },
    ],
    guide: [
      {
        h: "Sizing the box around common jar formats",
        body: [
          "Jar candles come in a handful of familiar shapes, and each has its own measuring trap. The lid is the usual culprit, but weight and width matter too once jars get bigger.",
          "Use this table to see which dimension decides the box for your jar.",
        ],
        table: {
          head: ["Jar format", "Dimension that decides the box", "Usual build"],
          rows: [
            ["Small straight jar with a tin lid", "Total height with the lid on", "Paperboard tuck end"],
            ["Medium jar with a wooden lid", "Lid diameter, measured across several lids", "Paperboard or rigid"],
            ["Large jar of heavy glass", "Filled weight and lid overhang", "Rigid box or reinforced base"],
            ["Three wick bowl", "Rim width and weight", "Rigid box with a flat base"],
            ["Jar with a glass cloche or dome lid", "Dome height and its widest edge", "Rigid box with a shaped insert"],
          ],
        },
        link: { before: "Many makers add a warning to the jar as well as the box, and our ", text: "printed candle safety warning labels", href: "/candle-warning-labels/", after: " are sized to fit on a jar base." },
      },
      {
        h: "A packing bench checklist for jar candles",
        body: [
          "Most problems with jar boxes appear at packing, not at the printer. Fragrance oil, dust and a crooked lid all show the moment the customer opens the box. Keep this list next to the bench.",
        ],
        list: { items: [
          "Candle fully cured before it goes in the box",
          "Jar and lid rim wiped free of oil and dust",
          "Lid seated straight, so the jar sits level in the cavity",
          "Scent label facing the front panel or the window",
          "Insert in place for any box going out by parcel",
          "Warning label on the jar base if your market expects one",
        ] },
      },
      {
        h: "From finished candle to approved box",
        body: [
          "A jar box is quick to get right if the sample uses the real candle, lid and all. Most fit problems we see come from sizing to the glass alone.",
        ],
        list: { ordered: true, items: [
          "Send a finished, filled jar with its lid, or the widest lid from your current batch.",
          "Weigh it so we can choose between paperboard and a rigid build.",
          "Decide where the scent name, burn time and warnings will sit.",
          "Check a plain sample for a level fit and an easy lift out.",
          "Approve the printed proof with every scent variant shown.",
        ] },
        link: { before: "If you ship jars by parcel, see ", text: "how inserts hold and present products", href: "/blog/how-packaging-inserts-protect-and-present-products/", after: " and when a jar sold over the counter is fine without one." },
      },
    ],
  },
}
