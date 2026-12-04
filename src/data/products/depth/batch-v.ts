import type { DepthMap } from './index'

export const depthV: DepthMap = {
  'corrugated-packaging-inserts': {
    asks: [
      { q: "When do corrugated packaging inserts beat a chipboard insert?", a: "Once the item has real weight or sharp edges. Chipboard is a single solid sheet, so it bends and tears where a heavy part bears on it. Corrugated has a fluted core that spreads the load across a wider area and springs back a little after a knock. For cosmetics or a light gadget, chipboard is enough. For a cast part, a pump, a metal fitting or a boxed appliance, start with corrugated." },
      { q: "Is E flute or B flute better for corrugated packaging inserts?", a: "E flute is thinner and denser, so it cuts cleaner around tight shapes and fits inside smaller outers. B flute is thicker and takes more crush before it gives, which suits heavier items and taller dividers. A useful rule: if the insert mostly locates the item, E flute. If it holds the item off the floor of the box or carries weight on its edges, B flute is usually the safer call." },
      { q: "Can corrugated packaging inserts be stacked in layers inside one shipper?", a: "Yes, and it is a common way to ship several heavy parts in one carton. Each layer sits on a flat corrugated pad, and the pad spreads the weight of the layer above onto the walls of the layer below. The thing to get right is the height of each tier, so the pad rests on the dividers rather than on the products themselves." },
      { q: "Do corrugated packaging inserts need glue to hold their shape?", a: "Most do not. A well designed insert is cut and creased so it folds into its working shape and locks with tabs or slots. Interlocking divider sets are made the same way, with half-height slots cut into each strip. Glue is only worth adding when a raised platform or a folded riser has to keep a fixed height under a heavy load." },
      { q: "How do corrugated packaging inserts handle a part with sharp corners?", a: "The cut edges of corrugated can be crushed by a corner that bears on one point. If a cast or machined part has a hard corner, we either give the cavity a little extra room at that point or add a second layer of board where the corner lands. Telling us where the sharp edges are on the part saves a round of samples." },
      { q: "Will corrugated packaging inserts lose strength in a damp warehouse?", a: "Paper board absorbs moisture from the air, and wet corrugated loses a lot of its stiffness. If goods sit in an unheated store or a humid loading bay, mention it at quoting. Keeping cartons off the floor and away from open doors helps more than anything we can do to the board, and the insert should be stored flat in its packs until it is needed." },
      { q: "Can corrugated packaging inserts replace loose void fill in my shipper?", a: "For a product that ships the same way every time, usually yes. A fitted insert holds the item in one place, so you stop topping up with paper or air pillows, and the pack goes together the same way for every packer. Loose fill still has a place when every order is a different mix of items, which an insert cannot predict." },
      { q: "Which way should the flutes run in corrugated packaging inserts used as dividers?", a: "For an upright divider, the flutes should run vertically, so the columns inside the board stand up like small pillars and take the weight from above. Dividers cut with horizontal flutes fold over far more easily when the carton is stacked on a pallet. This is one of the details we decide on your behalf once we know how the shipper is loaded." },
      { q: "Are corrugated packaging inserts easy for customers to recycle?", a: "Plain corrugated goes into normal paper and cardboard collection in most places, which is a reason heavier goods suppliers move to it from foam. Keep it simple: no foam glued to the board and no plastic laminate. If you add a printed label, a paper label is better than a film one for this reason." },
      { q: "Do corrugated packaging inserts work for products returned by customers?", a: "They help, because the customer can see exactly where each part went and put it back the same way. An insert that folds flat and then back into shape survives a second trip better than one that needs tape. For items that are often returned, a printed outline or a short line on the insert showing how it repacks saves damage on the way back." },
    ],
    guide: [
      {
        h: "Pick the flute and layout from the load",
        body: [
          "Two things decide most corrugated inserts: how heavy the item is and how it bears on the board. A part that sits flat on a platform needs a different build from one that hangs between two walls or leans against a divider. Tell us the weight and how the item rests, and the flute grade and cut follow from that.",
          "These are starting points, not fixed rules. A sample under the real part is what confirms them.",
        ],
        table: {
          head: ["How the item sits", "Typical build", "Watch for"],
          rows: [
            ["Flat on the base of the box", "E flute pad with a cut-out to locate it", "Edges lifting when the carton is tipped"],
            ["Held off the floor on a raised deck", "B flute platform folded into a box shape", "Deck sagging in the middle under weight"],
            ["Several parts side by side", "Slotted divider grid", "Flute direction on each upright strip"],
            ["Heavy part with sharp corners", "Double layer where the corner bears", "Corners cutting through a single wall"],
            ["Stacked tiers in one shipper", "Layer pads between divider sets", "Tier height matching the tallest part"],
          ],
        },
        link: { before: "If you want the difference between E, B and double-wall grades in more depth, the ", text: "corrugated flutes section of our material guide", href: "/resources/packaging-material-guide/", after: " sets them side by side." },
      },
      {
        h: "Details that make a corrugated insert last",
        body: [
          "A corrugated insert is a working part, so the details that matter are mechanical. Print is rarely worth adding. Spend the effort on the cut instead, and on how the packer gets the item in and the customer gets it out.",
        ],
        list: {
          items: [
            "Flute direction marked on the dieline, not left to whoever lays out the sheet",
            "A thumb notch or pull tab beside any heavy item that sits deep",
            "Extra board where hard corners or bolts bear on the cut edge",
            "Tabs and slots that lock without tape or glue",
            "Divider slots cut to half height so the grid sits level",
            "A part number or arrow printed in one color if packers need guidance",
          ],
        },
      },
      {
        h: "How to brief and test a corrugated insert",
        body: [
          "Heavy goods punish a guessed insert, so build a short test into the order. The steps below fit around the 3 to 5 business day production window and stop you from approving a structure that only works on paper.",
          "If the product is still changing, wait. An insert cut around a prototype housing that later grows a few millimeters is wasted.",
        ],
        list: {
          ordered: true,
          items: [
            "Weigh the item and note which face it rests on when packed",
            "Send a real unit, or a drawing with the sharp corners and fixings marked",
            "Review the dieline, checking flute direction and how the insert folds",
            "Pack a plain sample with the real part and tip, drop and stack the carton",
            "Approve the proof, then run the order of 100 units or more",
          ],
        },
        link: { before: "For lighter items that only need locating, ", text: "die-cut cardboard box inserts in chipboard", href: "/cardboard-box-inserts/", after: " are the simpler option to compare against." },
      },
    ],
  },
  'custom-mailer-boxes-with-inserts': {
    asks: [
      { q: "Should custom mailer boxes with inserts ship without an outer carton?", a: "That is what most of them are built for. The roll-end mailer goes straight into the carrier network with a label on the lid, so the corrugated wall is the only thing between your product and the sorting belt. That is why the insert matters: it keeps the item off the walls, so a dented corner on the box does not become a dented product inside." },
      { q: "What goes on the label side of custom mailer boxes with inserts?", a: "Keep the lid, or whichever panel carries the shipping label, clear of fine detail. Carrier labels cover a large patch and scanners need a plain area to read the barcode. Many brands print the outside in one simple color with a logo and put the bold artwork inside, where no label, scuff or tape will ever touch it." },
      { q: "Can custom mailer boxes with inserts hold a subscription box that changes every month?", a: "Yes, if the insert is designed around the largest and most awkward item you expect to send, with cavities general enough to take a few shapes. A grid of two or three wells works better than one cut to a single bottle. If the contents vary a lot, a shallow tray insert with tissue on top may suit better than a fully fitted cavity." },
      { q: "How do packers fill custom mailer boxes with inserts quickly?", a: "The fastest setups keep the insert loose and drop it into the flat-packed mailer after it is folded, then place the product. Some brands prefer inserts shipped already sitting in the box. Ask yourself where the bottleneck is on your bench. If folding is slow, a pre-set insert helps. If placing the item is slow, finger notches help more." },
      { q: "Do custom mailer boxes with inserts need a tear strip?", a: "A tear strip suits mailers that are sealed with the built-in adhesive strip, because the customer has no way to open them cleanly otherwise. If you close the box with its tuck flaps and a sticker, it is not needed. Think about returns too: a box with a tear strip cannot be resealed the same way, so returning customers will need tape." },
      { q: "Where should the product sit in custom mailer boxes with inserts so it looks right on opening?", a: "Toward the middle, raised a little, and facing the customer as the lid swings up. The lid of a roll-end mailer opens away from the person holding it, so the front of the product should face the hinge side of the box. That sounds minor, but it decides whether the first view is the logo on the product or its back label." },
      { q: "Can custom mailer boxes with inserts hold a card or leaflet as well?", a: "Yes. The simplest way is a shallow slot cut into the insert, or a card laid on top of the product under the lid. A slot keeps the card flat and in place, so it does not slide under the product during transit. If you add a card, tell us its size at the start so the slot is part of the first dieline." },
      { q: "How tight should the lid be on custom mailer boxes with inserts?", a: "The closed lid should just touch the top of the product or the insert, with no gap. A gap lets the item lift and drop as the parcel is thrown, which is where most damage happens. Too much pressure, though, bows the lid and makes the tuck flaps hard to close, so we size the depth to the tallest point of the packed item." },
      { q: "Do custom mailer boxes with inserts suit fragile glass items?", a: "They can, with the right insert. Light glass, such as a candle jar or small bottle, ships well in a board cavity that holds it off every wall. Heavier glass or thin-walled items are better with a foam layer under the board or a deeper cavity, because a roll-end mailer does not have the double walls of a shipping carton." },
      { q: "Can I reuse the same custom mailer boxes with inserts for two product sizes?", a: "One outer with two insert versions is a common way to do it. The mailer stays the same, which keeps the artwork and the stock simple, and only the cavity changes. It only works when both products fit the same footprint and depth without large gaps, so measure both before you commit to a single outer." },
    ],
    guide: [
      {
        h: "Right-sizing the mailer around its insert",
        body: [
          "The order you design things in decides the parcel size. If you take the mailer you already have and add an insert, you keep the old box size and often need to go up one. If you start from the item, add the insert wall and then the corrugated, the box usually comes out smaller than the one you were filling with paper.",
          "Carriers price a parcel by its measured size as well as its weight, so a smaller outer can matter on every order you ship. Check the outer dimensions against your carrier bands before approving the dieline.",
        ],
        list: {
          items: [
            "Measure the product at its widest and tallest points, including caps and handles",
            "Add the insert wall thickness on each side, not just a general margin",
            "Add the corrugated wall thickness to get the outer size",
            "Compare that outer size with your carrier size bands",
            "Leave out void fill from the plan; the insert replaces it",
          ],
        },
        link: { before: "Carrier size bands and how they interact with box dimensions are covered in the ", text: "dimensional weight part of our size guide", href: "/resources/custom-packaging-size-guide/", after: ", which is worth reading before you approve an outer." },
      },
      {
        h: "Where to spend print on a shipped mailer",
        body: [
          "A mailer has three print areas: the outside, the inside of the lid and the top face of the insert. Only the outside gets scuffed and labeled. The inside two are what the customer sees and what ends up in photos and videos, so they repay print more than the outside does.",
        ],
        table: {
          head: ["Print area", "What it does", "Our view"],
          rows: [
            ["Outside of the box", "Identifies the parcel at the door", "Keep it simple; labels and scuffs cover detail"],
            ["Inside of the lid", "First thing seen when the box opens", "Best place for a message or pattern"],
            ["Top face of the insert", "Frames the product", "A flood color here costs little for the effect"],
            ["Insert slot card", "Instructions, thanks or a code", "Cheaper to change than reprinting the box"],
          ],
        },
      },
      {
        h: "Ordering mailers and inserts as one job",
        body: [
          "Order the box and the insert together, from one dieline set, so a change to one is checked against the other. Splitting them between suppliers is the usual reason inserts arrive a few millimeters off.",
        ],
        list: {
          ordered: true,
          items: [
            "Send one packed product, or exact dimensions with photos of each face",
            "Decide what else goes in the box: cards, tissue, samples",
            "Approve the cavity layout on the dieline before any artwork goes on",
            "Pack and ship a plain sample to yourself through your usual carrier",
            "Approve the printed proof and confirm the quantity, 100 units or more",
          ],
        },
        link: { before: "If you are still choosing the outer itself, our ", text: "corrugated roll-end mailer boxes page", href: "/mailer-boxes/", after: " explains the box without an insert." },
      },
    ],
  },
  'custom-packaging-boxes-with-inserts': {
    asks: [
      { q: "Which box style should custom packaging boxes with inserts use?", a: "It follows from how the product is opened and shown. A tuck end carton suits a single item taken out from the top. A two-piece lid and base suits a kit laid out flat. A sleeve over a tray suits a product that slides out to be seen. Choose the style after the cavity layout is settled, because the layout tells you which face the customer should open." },
      { q: "Can custom packaging boxes with inserts hold a kit of different items?", a: "That is one of their best uses. A starter kit, a tool set or a gift set of three products each gets its own well, sized to that item, so the customer sees every part at once and nothing knocks into its neighbor. Arrange the heaviest item near the center or the hinge side so the box does not tip when it is opened." },
      { q: "Why do custom packaging boxes with inserts often come out smaller than expected?", a: "Because the insert removes the need for padding. When the outer is drawn around the cavity layout, there is no extra room left for paper or air pillows. Buyers who used to fill a larger box with loose fill are often surprised by how much smaller the new pack is, and that saves shelf space, storage and shipping." },
      { q: "Do custom packaging boxes with inserts arrive assembled?", a: "Usually flat. The outer and the insert ship flat in separate bundles so they take less space in transit and in your stockroom. Your team folds the box, drops in the insert and adds the product. If you have a big launch and little packing time, tell us how many people are on the bench so we can keep the folding simple." },
      { q: "Can one supplier handle both parts of custom packaging boxes with inserts?", a: "That is the point of ordering them together. One dieline set covers both parts, so when the outer changes by a millimeter the cavity is checked against it at the same time. When the box and insert come from two suppliers, a small difference in board thickness is enough to make the insert too tight or too loose." },
      { q: "What board is used for the outer of custom packaging boxes with inserts?", a: "Often a lighter grade than you would need for an empty box. The insert holds the item still and stiffens the inside, so the outer does not have to resist the product moving. A carton for retail might be paperboard; a box that ships on its own would be corrugated. Tell us how the pack travels and we will set the grade." },
      { q: "How do custom packaging boxes with inserts handle a product launch with unknown final sizes?", a: "Wait for the final product if you can. Cavities are cut to a few millimeters, and a bottle that changes shape after tooling will not fit. If the date cannot move, design the outer around the largest likely size and make the insert the part that changes. Reprinting a plain insert is easier than reprinting a full outer." },
      { q: "Are custom packaging boxes with inserts suitable for retail shelves?", a: "Yes. A fitted pack sits square on a shelf and does not rattle when picked up, which shoppers notice. If the box will be displayed, think about which face carries the product name, and whether a window or a cut-out on the front should line up with the item in its cavity, which only works when the insert holds it in exactly one place." },
      { q: "Should custom packaging boxes with inserts have a finger hole or pull ribbon?", a: "If an item sits flush in a deep well, yes. Customers pinch at the edges and tear the insert otherwise. A half moon notch beside the item is the simplest fix. A ribbon under the product is neater for a gift pack and lets the customer lift it straight out, though it adds a hand step when packing." },
      { q: "What do I send to get custom packaging boxes with inserts quoted?", a: "The products themselves, or their exact sizes, plus how the box will be opened, how it will travel and how many units you need. Photos of the products laid out the way you picture them in the box help. With those, we can draw the cavity layout and the outer in one dieline rather than going back and forth." },
    ],
    guide: [
      {
        h: "Start from the layout, not the box",
        body: [
          "Lay your products on a table the way you want the customer to see them. Measure the space they take up together, including gaps between items. That footprint is the inside of the insert, and the outer is the insert plus its walls. Doing it this way round gives the smallest box that still presents properly.",
          "The table shows how different layouts point to different outers.",
        ],
        table: {
          head: ["Product layout", "Outer that usually fits", "Why"],
          rows: [
            ["One upright item", "Tuck end carton", "Opens from the top, item lifts straight out"],
            ["Three to six items side by side", "Two-piece lid and base", "The whole layout is seen at once"],
            ["One flat item that slides", "Sleeve over a tray", "The slide is part of the reveal"],
            ["Mixed kit with a booklet", "Hinged box with a lid pocket", "Paperwork sits apart from the products"],
            ["Item that ships on its own", "Corrugated mailer", "Survives the carrier network"],
          ],
        },
        link: { before: "Each of those structures is explained, with how it opens and what it costs to make, in our ", text: "box style guide for custom packaging", href: "/resources/box-style-guide/", after: "." },
      },
      {
        h: "What to settle before artwork",
        body: [
          "The structure has to be fixed before anyone designs on it, because print panels move when the box size changes. These points are the ones that most often get changed late, so agree them early.",
        ],
        list: {
          items: [
            "The final products, or their final sizes, for every cavity",
            "Which face opens and which way the customer holds the box",
            "Insert material: board for regular shapes, foam for fragile ones",
            "Whether the insert is printed to match the outer or left plain",
            "Space for paperwork, a card or a small booklet",
            "Retail shelf, mailing or hand delivery, since that sets the outer board",
          ],
        },
      },
      {
        h: "Taking a box and insert from sketch to order",
        body: [
          "A complete pack has two parts that must agree with each other, so test them together. These steps keep the sample stage short.",
        ],
        list: {
          ordered: true,
          items: [
            "Lay out the products and photograph the arrangement from above",
            "Send the photo with measurements and how the box should open",
            "Check the dieline for both parts side by side",
            "Pack a plain sample and open it the way a customer would",
            "Add artwork to the approved dieline and sign off the proof",
          ],
        },
        link: { before: "If you are choosing between board, foam and molded pulp for the cavity, our ", text: "insert guide on materials and tolerance", href: "/resources/packaging-insert-guide/", after: " compares them." },
      },
    ],
  },
  'custom-perfume-boxes-with-inserts': {
    asks: [
      { q: "Why should I send a bottle for custom perfume boxes with inserts instead of measurements?", a: "Fragrance bottles are rarely simple shapes. Shoulders curve, bases are thick and uneven, and caps are a different size from the body. Calipers capture the widest points but not the curve between them, and that curve is what the cradle has to follow. With the actual bottle and cap in hand, the cavity can hug the profile so the bottle sits without moving." },
      { q: "Should the cap be on or off in custom perfume boxes with inserts?", a: "Usually on, with the cradle supporting the cap and the shoulder separately. Heavy caps can loosen or rub if they take the bottle's weight in transit, so the cavity holds the glass and lets the cap rest without bearing. Some brands show the cap beside the bottle in its own well, which looks considered but adds a hand step to packing." },
      { q: "Is foam or wrapped board better in custom perfume boxes with inserts?", a: "Foam grips an irregular bottle well and absorbs knocks, which suits heavy glass or unusual shapes. A wrapped board cradle, covered in paper or fabric, looks richer when the lid lifts and suits bottles with simpler profiles. Many premium packs use board on the visible surface with foam underneath, so you get the look and the protection." },
      { q: "Can custom perfume boxes with inserts hold a bottle and a travel spray?", a: "Yes. Each gets its own cavity, sized to its shape, with a little space between so they do not touch. A gift set with a full bottle, a small atomizer and a sample vial works well as three wells of different depths. Put the large bottle at the center or the back, where it anchors the pack and catches the eye first." },
      { q: "Do custom perfume boxes with inserts need a cellophane wrap?", a: "That is a choice for the outer, not the insert. Overwrap shows a box has not been opened, which matters for fragrance sold in stores. If you plan to wrap, the outer must be square and rigid enough for the film to pull tight. Tell us at quoting, because a magnetic lid or ribbon tab does not wrap as neatly." },
      { q: "What color should the cavity be in custom perfume boxes with inserts?", a: "Pick it against the bottle and the juice, not just the outer. Clear glass with pale liquid disappears on white, and stands out on black or a deep color. Amber or tinted glass reads well on cream or soft neutrals. Ask for a sample of the lining paper or foam color next to the real bottle before deciding." },
      { q: "How do custom perfume boxes with inserts keep the bottle from pushing through the lid?", a: "The cavity depth sets the top of the bottle just under the lid, with the closed lid resting on the insert rather than the cap. That way any knock to the lid is taken by the insert walls. If the cap stands above the insert, a drop on the lid presses straight on the pump and the neck." },
      { q: "Will custom perfume boxes with inserts work for refill bottles or plain glass?", a: "Yes, and refill bottles often need it more, because they are plain and heavy and have no decorative cap to protect. A simple, accurate cradle keeps the glass still. Refill packs are a good place to use a plainer outer with a well finished cavity, since the customer already knows the brand." },
      { q: "How should I test custom perfume boxes with inserts before production?", a: "Fill a real bottle, close it in a plain sample and shake the box hard next to your ear. Any sound at all means the fit is wrong. Then turn the box upside down and open it. The bottle should stay seated. Finally, take it out and put it back several times to see whether the cavity edges hold their shape." },
      { q: "Can the lid of custom perfume boxes with inserts be printed inside?", a: "It can, and it is worth doing. The inside of the lid is seen in the same moment as the bottle in its cradle, so a short line, a pattern or the fragrance name there frames the bottle. Keep it restrained: the bottle is the subject, and a busy lid competes with it." },
    ],
    guide: [
      {
        h: "Matching the cradle to the bottle",
        body: [
          "Fragrance bottles vary more than almost any other retail product, and the cradle should follow the bottle rather than the other way round. Look at the bottle's weight, its base and its cap, then decide on the material and the cut.",
          "Use the table as a first pass and confirm with a sample of the real bottle.",
        ],
        table: {
          head: ["Bottle type", "Cradle we would start with", "Main risk"],
          rows: [
            ["Heavy square glass with a thick base", "Dense foam under a wrapped board top", "Base weight cracking a thin board cradle"],
            ["Curved or sculpted bottle", "Foam cut to the full profile", "Gaps along the curve letting it rock"],
            ["Bottle with a tall or heavy cap", "Separate support for cap and shoulder", "Cap loosening or scratching the glass"],
            ["Slim tall bottle", "Deep cavity with a neck support", "Bottle tipping when the box is opened"],
            ["Gift set with travel spray and vial", "Three wells of different depths", "Small pieces sliding under the main bottle"],
          ],
        },
        link: { before: "If you need only the outer carton without a fitted cradle, look at our ", text: "printed perfume boxes for retail", href: "/perfume-boxes/", after: " instead." },
      },
      {
        h: "What a perfume cavity spec should cover",
        body: [
          "Premium fragrance packs are judged in the second the lid lifts. Most of what makes that moment work is in the cavity, so write it into the spec rather than leaving it to the sample.",
        ],
        list: {
          items: [
            "The real bottle, filled, with its cap and any collar",
            "How the bottle should face the customer on opening",
            "Cradle surface: foam, paper wrapped board or fabric",
            "Lining color chosen against the glass and liquid",
            "Lid depth so the lid rests on the insert, not the cap",
            "Any second well for a travel spray, vial or card",
          ],
        },
      },
      {
        h: "From bottle to approved perfume pack",
        body: [
          "Fragrance launches tend to run late on glass and early on packaging, so plan the order around when final bottles arrive. A cavity cut to a sample bottle that changes is wasted.",
        ],
        list: {
          ordered: true,
          items: [
            "Send final production bottles, filled and capped",
            "Agree the cradle material and how the bottle should sit",
            "Shake test and invert test a plain sample with the real bottle",
            "Check the lining color next to the glass in daylight",
            "Approve the proof for the outer and the cradle together",
          ],
        },
        link: { before: "Plain structural samples, printed prototypes and when each is worth it are explained in our ", text: "packaging sampling guide for new packs", href: "/resources/packaging-sampling-guide/", after: "." },
      },
    ],
  },
  'custom-printed-boxes-with-inserts': {
    asks: [
      { q: "What should be printed on the insert of custom printed boxes with inserts?", a: "Less than on the outer. The insert sits around the product, so a solid brand color, a fine pattern or a single line of text near the edge works best. Large logos get covered by the product itself. Think of it as the frame, not the picture. A short note printed under where the item sits is a nice touch the customer finds when they lift it out." },
      { q: "Will the color on the insert match the outer in custom printed boxes with inserts?", a: "It can be close, but expect a small difference if the two parts are on different boards. Ink sits differently on a coated carton than on uncoated or corrugated board, so the same color reference can look a shade apart. Printing both on the same board, or approving them side by side on the proof, is the way to keep them together." },
      { q: "Can custom printed boxes with inserts have print inside the cavity walls?", a: "On a folded board insert, yes, because the walls are part of the printed sheet before it is folded. The artwork has to be placed on the dieline exactly where each wall lands after folding, which our template marks. On a foam insert, the cavity itself is not printed; a printed board top layer is used instead." },
      { q: "Is it worth printing both faces of the insert in custom printed boxes with inserts?", a: "Usually not. The underside of the insert is hidden once the box is packed, and the only time a customer sees it is after the product is gone. The exception is an insert that lifts out to reveal a second layer, such as a lower compartment with instructions, where the underside becomes a visible surface." },
      { q: "How do I avoid the product covering the artwork in custom printed boxes with inserts?", a: "Place the product outline on your artwork file before you design. Our dieline shows each cavity, so you can see exactly what will be hidden once the item is in. Keep logos and text in the border around the cavities, and use the area under the product for something the customer finds after unpacking." },
      { q: "Does a printed insert in custom printed boxes with inserts show wear after packing?", a: "Dark flood colors can show scuffs where packers slide the product in, especially on uncoated board. A matte or gloss lamination on the insert sheet protects the print and makes it easier to wipe. If the product has a rough base, a lighter insert color hides marks better than black or navy." },
      { q: "Can custom printed boxes with inserts use different print methods for each part?", a: "Yes, and it sometimes makes sense. A detailed outer might run on a digital press for a short run, with the insert printed in one flat color. What matters is approving both together, so the two finishes look like they belong to one pack. We list the method for each part on the quote so you can see where the effort goes." },
      { q: "Should instructions go on the insert of custom printed boxes with inserts?", a: "Short ones can. A few setup steps or a QR code printed beside the product saves a separate leaflet and is always found. Long instructions are better on a card or booklet, because the insert stays in the box and the customer may throw it away before reading every line." },
      { q: "Can I change the insert print later on custom printed boxes with inserts without changing the box?", a: "Yes, as long as the cavity layout stays the same. The insert is a separate printed sheet, so you can reprint it with a new message, season or edition and keep the outer as it is. That is a cheaper way to refresh a pack than reprinting the whole box." },
      { q: "How do custom printed boxes with inserts look when the product is removed?", a: "Plan for that moment too. Once the item is out, the empty cavity is often what stays on a desk or shelf if the box is kept. A printed message, pattern or color inside the well rewards the customer and makes the box more likely to be kept than thrown out." },
    ],
    guide: [
      {
        h: "Planning the print across outer and insert",
        body: [
          "A printed box with an insert has more print surfaces than people expect, and not all of them are worth the same effort. Look at what the customer sees, in the order they see it, and give each surface a job.",
        ],
        table: {
          head: ["Surface", "Seen when", "Print that suits it"],
          rows: [
            ["Outer panels", "On the shelf or at the door", "Full artwork, brand and product name"],
            ["Inside of the lid", "As the box opens", "A message or a simple pattern"],
            ["Insert top face", "Around the product on opening", "Flood color or a fine repeat"],
            ["Inside the cavity well", "After the product is lifted out", "A short line or a small mark"],
            ["Underside of the insert", "Rarely", "Leave plain unless the insert lifts out"],
          ],
        },
        link: { before: "If you are unsure which press suits a short run of two printed parts, read ", text: "digital versus offset printing for packaging", href: "/blog/digital-printing-vs-offset-printing-for-packaging/", after: " before choosing." },
      },
      {
        h: "Artwork checks for a printed insert",
        body: [
          "Print on an insert has to line up with the cut, and the cut is tighter than on most outers. These checks catch the problems before the proof.",
          "If you are working in a design app, ask for our dieline as a separate layer and keep it locked while you design.",
        ],
        list: {
          items: [
            "Product outlines placed on the artwork, so hidden areas are clear",
            "Text kept clear of fold lines and cavity edges",
            "Bleed added around every cavity cut, not just the outer edge",
            "Flood colors checked against the outer on the same proof",
            "Lamination chosen if dark colors will be handled at packing",
          ],
        },
      },
      {
        h: "Steps to approve a two-part printed pack",
        body: [
          "Two printed parts means two sets of artwork to approve, but they should be approved as one job. These steps keep them in step.",
        ],
        list: {
          ordered: true,
          items: [
            "Fix the cavity layout and the outer size on a plain sample first",
            "Design the outer and insert on the same dieline set",
            "Review both on one proof, viewed together",
            "Check a printed sample with the product in it, under normal light",
            "Approve and order both parts in the same run",
          ],
        },
        link: { before: "Laminations, spot UV and foil each change how a printed insert holds up, and our ", text: "guide to packaging finishes and coatings", href: "/resources/packaging-finishes-guide/", after: " explains the trade-offs." },
      },
    ],
  },
  'foam-inserts-for-boxes': {
    asks: [
      { q: "How much clearance should foam inserts for boxes have around the item?", a: "Enough for the foam to give a little before the item meets the wall. Board inserts are cut close, but foam needs a controlled gap or a slightly softer cut so it can compress when the box is dropped. The right amount depends on the item's weight and the foam type, which is why we ask for the weight with the dimensions." },
      { q: "Should foam inserts for boxes be PE or PU foam?", a: "PE is closed-cell, firmer and holds its shape under heavier items, so it suits tools, metal parts and dense electronics. PU is open-cell, softer and gentler, so it suits light, delicate items like glassware, sensors or small instruments. If the item is both heavy and delicate, a firm PE base with a softer layer on top is a common answer." },
      { q: "Do foam inserts for boxes need a lid pad as well?", a: "If the item can lift inside the box, yes. A cavity holds the item on four sides and the bottom, but a drop on the base pushes it up into the lid. A flat foam pad under the lid stops that movement and protects the top of the item. On deep boxes it is often the cheapest piece of protection you can add." },
      { q: "Can foam inserts for boxes hold several items at once?", a: "Yes. Each item gets its own cavity, with foam left between them so they cannot touch. Leave enough foam wall between cavities, because a thin web of foam tears when items are pulled out. For kits that are packed and unpacked often, a finger slot beside each item makes removal easier and saves the foam." },
      { q: "Will foam inserts for boxes mark a polished product?", a: "Foam can leave light marks on very glossy or soft surfaces when items are pressed into it for a long time. If the product has a high gloss finish, ask for a sample and leave the item in it for several days before approving. A thin paper or fabric layer over the cavity is an option where marks would be a problem." },
      { q: "How are foam inserts for boxes cut to shape?", a: "The cavities are cut from sheet foam to the item's outline, layered if a cavity needs different depths. The cut finish depends on the foam: PE gives a cleaner edge, PU is softer and less crisp. For awkward items, a cavity built from two or three layers lets the item sit at different depths along its length." },
      { q: "Can foam inserts for boxes go inside a printed retail box?", a: "They can. Foam itself is not printed, so retail packs often put a printed board tray on top of the foam, cut to the same cavity shape. The board carries the look and the foam carries the protection. It suits electronics, audio gear and instruments sold in stores as well as shipped." },
      { q: "Are foam inserts for boxes reusable?", a: "PE foam in particular holds up well to repeat packing, which is why it is used in cases and kits that go back and forth. It springs back after being compressed. PU is softer and gives way over time with heavy use. If the box will be opened and closed many times, tell us so the foam type and density suit that life." },
      { q: "Do foam inserts for boxes stop static for electronics?", a: "Standard foam is not made for static protection. If your product is sensitive to static, raise it with us when you ask for a quote and we will tell you what is available for that job. Do not assume a normal foam insert gives that protection just because it is protective in other ways." },
      { q: "How do I decide the depth of foam inserts for boxes?", a: "Start from the tallest point of the item, then add foam below it and, where needed, a lid pad above. The base layer should be thick enough that the item does not bottom out when the box is dropped. A thin base under a heavy item is one of the most common mistakes, because it looks fine until the first drop." },
    ],
    guide: [
      {
        h: "PE or PU, and how thick",
        body: [
          "Foam choice comes down to two things: how heavy the item is and how easily it breaks. A heavy item on a soft foam sinks through it; a light item on a firm foam gets jolted as if the foam were not there. Match the foam to both.",
          "These are starting points. A drop test with the real item tells you more than any chart.",
        ],
        table: {
          head: ["Item", "Foam we would start with", "Layout"],
          rows: [
            ["Small sensor or delicate instrument", "PU, soft", "Single cavity with a lid pad"],
            ["Camera lens or optical part", "PE base with a PU top layer", "Cavity cut through both layers"],
            ["Heavy metal part", "PE, firm", "Thick base, cavity only as deep as needed"],
            ["Glassware or ceramics", "PU, with foam walls all round", "Space between items"],
            ["Mixed electronics kit", "PE with a printed board top", "One cavity per piece, finger slots"],
          ],
        },
      },
      {
        h: "What to tell us about the item",
        body: [
          "Foam is cut around the item, so the more we know about it, the fewer samples you need. These details matter most.",
        ],
        list: {
          items: [
            "Weight of each item, not just its size",
            "Which parts are fragile: a lens, a screen, a thin edge",
            "Surface finish, if it is glossy or soft",
            "How many times the box will be opened and repacked",
            "How it travels: shelf, courier parcel or freight",
            "Whether the box is a retail pack or a working case",
          ],
        },
        link: { before: "For a plain explanation of how foam differs from board and molded pulp, see ", text: "how packaging inserts protect and present products", href: "/blog/how-packaging-inserts-protect-and-present-products/", after: " on our blog." },
      },
      {
        h: "Getting a foam insert right on the first run",
        body: [
          "Foam that is cut too tight works like a solid block and passes every knock straight to the item. The steps below are built around avoiding that.",
        ],
        list: {
          ordered: true,
          items: [
            "Send the item, its weight and the box it goes into",
            "Agree the foam type and the base and lid thickness",
            "Check a plain sample: press the item in, it should seat without force",
            "Drop the packed box on its corners and faces, then inspect the item",
            "Approve and order 100 units or more, with the foam spec written on the order",
          ],
        },
      },
    ],
  },
  'foam-inserts-for-pastel-boxes': {
    asks: [
      { q: "What kind of pastels are foam inserts for pastel boxes made for?", a: "Soft art pastels, the chalky sticks artists use for drawing and blending. They are pressed from pigment with very little binder, so they snap and crumble far more easily than oil pastels or hard pastels. The insert is designed around that weakness: the stick rests on soft foam in a shallow channel, with nothing squeezing it from the sides." },
      { q: "Why do foam inserts for pastel boxes use channels rather than cavities?", a: "A cavity grips an item from all sides, which is what you want for a bottle or a tool. A soft pastel cannot take that grip; the pressure itself breaks it. A shallow channel cradles the stick from underneath and only lightly touches the sides, so the pastel is supported along its whole length but never squeezed." },
      { q: "Can foam inserts for pastel boxes take both round and square sticks?", a: "Each set needs its own channel shape. Round sticks sit best in a curved or V shaped channel that touches them along a line. Square sticks need a flat floor and a little side room, or the corners chip. If you sell both shapes, they need separate inserts. Send a stick of each so we can cut the channel to match." },
      { q: "How do foam inserts for pastel boxes handle half sticks?", a: "Half sticks are short and light, so they are more likely to roll out of a shallow channel than full ones. Shorter channels, closer together, with a small stop at each end, keep them in place. Some half stick sets sit in a grid of small pockets instead of long channels. Tell us the stick length at quoting." },
      { q: "Should the lid touch the pastels in foam inserts for pastel boxes?", a: "Not with any pressure. A heavy lid pressing down breaks sticks just as a tight side grip does. A thin, very soft foam sheet or a layer of paper under the lid stops the sticks from bouncing out of their channels without pressing on them. The lid height should leave that layer just resting on the sticks." },
      { q: "How do buyers tell colors apart in foam inserts for pastel boxes?", a: "Pastels look similar in a tray, especially in the darker and grayer shades, and their paper wrappers are often removed during use. A printed color name or number beside each channel, on a board top layer or a strip along the edge of the insert, lets the artist find a color and put it back in the same place." },
      { q: "Do foam inserts for pastel boxes get dirty from pastel dust?", a: "Yes. Pastel dust settles into soft foam over time, and artists accept that, since the tray is a working tool. A darker foam color hides the dust better than white. If the set is sold as a gift and shown open in a store, a lighter color looks cleaner on day one; artists will still mark it once they start using it." },
      { q: "Are foam inserts for pastel boxes good for sets that ship to customers?", a: "They are the main reason a set arrives whole. The channels absorb small knocks from below, and the soft top layer stops the sticks lifting. Ship the pastel box inside a mailer or carton, not on its own, because a retail tin or board box is not built for the carrier network." },
      { q: "Can foam inserts for pastel boxes hold blending tools as well?", a: "Yes, a separate channel or pocket can hold a blending stump, a small sponge or a pencil. Keep those items in their own area at the edge of the tray, so they do not roll into the pastels. Hard tools next to soft sticks are a common cause of breakage inside a set." },
      { q: "How many rows should foam inserts for pastel boxes have?", a: "As many as fit without crowding the sticks. Rows that are too close leave thin foam walls that tear and let sticks touch each other. Large sets often use two or three layers, each a separate insert, rather than one very wide tray. We work out the row count from the stick size and the box footprint you have." },
    ],
    guide: [
      {
        h: "Why a pastel tray works backwards",
        body: [
          "Most protective inserts work by holding the item firmly from every side. Soft pastels need the opposite. They should be supported underneath along their full length and barely touched at the sides, because the pressure of a grip is enough to snap a stick.",
          "That changes how the foam is chosen and cut. Soft open-cell foam is used instead of a firm closed-cell foam, and channels are shallow, so the stick is cradled rather than clamped.",
        ],
        table: {
          head: ["Pastel set", "Channel shape", "Extra detail"],
          rows: [
            ["Full round sticks", "Shallow curved channel", "Soft sheet under the lid"],
            ["Full square sticks", "Flat floor with side room", "Corners kept clear of the walls"],
            ["Half sticks", "Short channels or pockets", "Stops at each end"],
            ["Large studio set", "Two or three stacked trays", "Color labels on each tray"],
            ["Set with blending tools", "Pastel channels plus an edge pocket", "Tools kept apart from the sticks"],
          ],
        },
      },
      {
        h: "What to decide for a pastel insert",
        body: [
          "Pastel brands usually know their sticks well but have not thought through the tray. These choices shape it.",
        ],
        list: {
          items: [
            "Stick shape and length, with or without paper wrappers",
            "Number of colors, and whether the set is one tray or several",
            "Color labels: on a board top layer or a strip along the edge",
            "Foam color: dark to hide dust, light for a gift display",
            "A soft layer under the lid that rests on the sticks without pressure",
          ],
        },
        link: { before: "If you print color names on a board top layer, our ", text: "dieline and artwork guide for print files", href: "/resources/dieline-and-artwork-guide/", after: " shows how to place text so it lines up with each channel." },
      },
      {
        h: "Testing a pastel tray before the run",
        body: [
          "Breakage in a pastel set usually shows up only after shipping, so a sample has to go through a real journey before you approve it.",
        ],
        list: {
          ordered: true,
          items: [
            "Send a full set of sticks from current production",
            "Agree the channel shape, foam softness and tray count",
            "Fill a plain sample and check that each stick lifts out with two fingers",
            "Ship the filled sample to yourself and count any broken sticks",
            "Approve the color labels and the proof, then order the run",
          ],
        },
      },
    ],
  },
  'foam-inserts-for-tool-boxes': {
    asks: [
      { q: "Why do foam inserts for tool boxes use a shadow outline?", a: "So a missing tool shows up straight away. Each tool sits in a recess cut to its outline, and when it is out, the empty shape is obvious. On a service van or a production line, that saves time at the end of a job and stops tools being left behind inside a machine or at a customer site." },
      { q: "How do foam inserts for tool boxes stop similar tools going in the wrong slot?", a: "By making the slots different on purpose. Two spanners a size apart can fit each other's recess if both are cut loosely. We can vary the depth, add a step or a notch at a key point, or space the recesses so each tool only sits properly in its own place." },
      { q: "Why is closed-cell PE used for foam inserts for tool boxes?", a: "Tools carry oil, grease and cleaning solvent, and closed-cell foam does not soak them up the way open-cell foam does. It also holds a crisp cut edge, so the outline of each tool stays sharp after months of use. Open-cell foam would fill with grime and its edges would round off, which spoils the shadow effect." },
      { q: "Can foam inserts for tool boxes use two colors of foam?", a: "Two-color layered foam is a common choice, with a bright layer under a dark top layer. When a tool is removed, the bright layer shows through the recess, so a missing tool is even easier to spot. Ask about it at quoting and we will confirm whether it suits your layout, since it changes how the layers are built." },
      { q: "How do I lay out foam inserts for tool boxes for a full kit?", a: "Lay the tools on paper inside the case outline, in the order a technician reaches for them, and photograph from directly above with a ruler in shot. Put the most used tools near the front and heavy tools near the hinge, so the case does not tip open. Leave space between outlines for fingers." },
      { q: "Do foam inserts for tool boxes need finger cut-outs?", a: "Almost always. Tools sit flush in their recesses, so without a finger space there is nothing to grip. A half circle cut beside the handle of each tool is enough. For small items like bits and screwdrivers, a shared finger trench along a row is neater than one cut-out per tool." },
      { q: "Can foam inserts for tool boxes be labeled?", a: "Yes, and labels help more than printing the foam. Engraved text or applied labels beside each recess name the tool or its size, which matters when tools look alike. Labels also help new staff learn the kit. Keep the text short and place it where the tool does not cover it." },
      { q: "Will foam inserts for tool boxes fit a case I already own?", a: "Yes, if you send the case or its inside measurements, including the corner radius and the depth of the lid and base. Many cases have rounded inside corners and a slight draft on the walls, so the foam needs to match. The lid usually takes a plain foam pad that holds the tools down when the case is closed." },
      { q: "How deep should foam inserts for tool boxes be cut?", a: "Deep enough that the tool sits slightly below the top surface, so the lid pad presses on foam, not on steel. Too shallow and tools lift out when the case is carried on its side. Too deep and they are hard to grip. Most layouts cut each recess to the tool's own thickness rather than one depth for all." },
      { q: "Can foam inserts for tool boxes include spare spaces for later tools?", a: "You can leave a blank area or a general pocket for future tools, but blank foam undoes the shadow idea if staff start putting loose items there. A labeled spare pocket for consumables, such as tape or bits, is often better than unmarked foam left for the future." },
    ],
    guide: [
      {
        h: "Planning the tool layout",
        body: [
          "A tool insert is designed as a layout, not item by item. The case size, the number of tools and how a technician works with them all shape it. Get the arrangement right on paper before anything is cut.",
        ],
        list: {
          items: [
            "Every tool in the kit, laid out on paper and photographed from above",
            "The inside size of the case, including corner radius and depth",
            "Which tools are used most, so they sit near the front",
            "Pairs of tools that look alike and need different recesses",
            "Labels: tool name, size or a number for each recess",
            "Single color foam or two-color layered foam",
          ],
        },
      },
      {
        h: "Cut choices for different kits",
        body: [
          "Different kits put different demands on the foam. A van kit is opened all day; a calibration kit is opened rarely but must come back complete every time. The table shows how we would approach common cases.",
        ],
        table: {
          head: ["Kit", "Layout approach", "Key detail"],
          rows: [
            ["Service van hand tools", "Front to back by how often used", "Finger cut-out at every handle"],
            ["Socket and bit set", "Rows by size with a shared finger trench", "Engraved sizes beside each recess"],
            ["Calibration or measuring kit", "Each item in a deep, distinct recess", "Two-color foam to show gaps"],
            ["Aircraft or production line kit", "Strict outline per tool, no spare foam", "Labels on every recess"],
          ],
        },
        link: { before: "If you are packing a single fragile product rather than a kit, our ", text: "foam inserts for shipping boxes", href: "/foam-inserts-for-boxes/", after: " are cut for protection instead of tool control." },
      },
      {
        h: "From tool photo to finished insert",
        body: [
          "Tool inserts depend on accurate outlines. These steps keep the first cut close to final.",
          "If tools get replaced with a different brand later, the recesses may not fit. Plan a reorder of the insert when the kit changes.",
        ],
        list: {
          ordered: true,
          items: [
            "Photograph the tools from directly above on a plain background with a ruler",
            "Send the case, or its inside measurements",
            "Approve the layout drawing with labels and finger cut-outs marked",
            "Check a sample with the real tools: each should fit only its own recess",
            "Approve and order, keeping the layout file for later changes",
          ],
        },
      },
    ],
  },
  'folder-with-stitched-inserts': {
    asks: [
      { q: "What is a folder with stitched inserts?", a: "A presentation folder made from board, with a booklet of pages bound inside it by saddle stitching, which means staples through the fold. The booklet becomes part of the folder rather than loose sheets in a pocket. It suits documents you want read in order, such as a proposal, a course guide or a product catalog handed over in a meeting." },
      { q: "How many pages can a folder with stitched inserts hold?", a: "Saddle stitching works for a modest page count. Each sheet folded in half makes four pages, and as the count rises the pages at the center push outward and the spine gets thicker. Very thick documents are better as a separately bound book placed in a pocket. Tell us the page count and paper weight and we will check it fits." },
      { q: "Why does a folder with stitched inserts need a wider spine?", a: "Because the stitched booklet adds bulk at the fold. If the folder is designed for flat pages, it will not close flat once the booklet is in, and it springs open on a desk. The spine has to be made wider by an amount worked out from the number of pages and the paper weight." },
      { q: "Can a folder with stitched inserts also have a pocket?", a: "Yes, and many do. The stitched booklet sits on one side and a pocket on the other holds loose items: a price sheet, a letter or a business card. That lets you keep the main document fixed and change the loose sheets for each client without reprinting the whole folder." },
      { q: "What paper should the pages of a folder with stitched inserts be?", a: "A text weight paper that folds cleanly and does not crack at the spine. Very heavy paper adds bulk quickly and makes the booklet stiff. Coated paper suits image-heavy pages; uncoated is easier to write notes on. The folder cover is a heavier board, chosen so it stands up on its own." },
      { q: "What should go on the inside cover of a folder with stitched inserts?", a: "Something useful, because it is the first thing seen when the folder opens and it is often left blank. A contact block, a short welcome, a contents list for the booklet or a large photo all work. It sits opposite the first page of the booklet, so design the two together as a spread." },
      { q: "Can a folder with stitched inserts be mailed?", a: "Yes, in a flat mailer that keeps it from bending. A folder that is handed over in a meeting needs no extra packaging, but one sent in the post needs a stiff envelope or board mailer. Allow for the thicker spine when you choose the mailer, or the folder will be squeezed at one edge." },
      { q: "How do I lay out pages for a folder with stitched inserts?", a: "Work in spreads, and keep the page count a multiple of four. Leave extra margin on the inner edge, because the stitches and the curve of the fold take up space. Pages near the center of a thick booklet also stick out slightly at the outer edge, which our layout allows for when trimming." },
      { q: "Can the booklet in a folder with stitched inserts be updated later?", a: "Only by printing a new folder, since the booklet is stitched in. If parts of your content change often, put those parts on loose sheets in a pocket and keep the stitched booklet for material that stays the same, such as the company profile or course rules." },
      { q: "Is a folder with stitched inserts good for training courses?", a: "It is a good fit. The stitched booklet holds the course guide in order, so pages are not lost, and a pocket on the facing side takes handouts given out during the day. The folder survives being carried around for several sessions better than a loose booklet does." },
    ],
    guide: [
      {
        h: "Allowing for the stitched section",
        body: [
          "The most common mistake with this format is sizing the folder as though it held flat paper. A saddle-stitched booklet is thicker at the fold than at the edges, and the folder spine has to take that thickness.",
          "Page count and paper weight decide the allowance. The table shows how the right build changes as the document grows.",
        ],
        table: {
          head: ["Document", "Folder build", "Watch for"],
          rows: [
            ["Short brochure, a few sheets", "Standard folder with a narrow spine", "Very little; stitching barely adds bulk"],
            ["Medium proposal or course guide", "Folder with a calculated spine width", "Folder not closing flat if spine is skipped"],
            ["Long catalog on heavy paper", "Wider spine, or a separate book in a pocket", "Pages pushing out at the center"],
            ["Booklet plus loose sheets", "Stitched side and pocket side", "Pocket depth for the loose papers"],
          ],
        },
      },
      {
        h: "What to give us for a stitched folder",
        body: [
          "We need to know the booklet as well as the folder, because they are made as one piece. These details make the quote accurate.",
        ],
        list: {
          items: [
            "Page size: US Letter or A4",
            "Page count, kept to a multiple of four",
            "Paper weight and finish for the pages",
            "Board and finish for the folder cover",
            "Whether a pocket or card slot is needed on the facing side",
            "How it is handed over: in person or mailed",
          ],
        },
        link: { before: "If the folders will be posted to clients, our ", text: "flat literature mailers for printed documents", href: "/literature-mailers/", after: " keep them from bending on the way." },
      },
      {
        h: "Preparing pages and cover for print",
        body: [
          "The booklet and the folder are separate files that must agree. These steps help avoid a reprint.",
        ],
        list: {
          ordered: true,
          items: [
            "Lay out the booklet in spreads with a wide inner margin",
            "Confirm the final page count before the folder dieline is drawn",
            "Design the inside cover and first page as one spread",
            "Check the proof with the spine width shown",
            "Approve both files together and confirm the order quantity",
          ],
        },
        link: { before: "Before sending artwork, check our ", text: "packaging file requirements for print", href: "/resources/packaging-file-requirements/", after: " for color setup, resolution and fonts." },
      },
    ],
  },
  'hexpand-inserts': {
    asks: [
      { q: "How do hexpand inserts turn into cushioning?", a: "They arrive as a flat sheet or pad of slit kraft paper. When you pull the ends apart, the slits open into a honeycomb of small cells that stand up at an angle. Those cells lock against each other and against the item, and that springy structure is what does the cushioning. Left flat, it is just paper and protects almost nothing." },
      { q: "How far should hexpand inserts be stretched?", a: "Until the cells are fully open and the sheet stops getting longer. Packers new to it often pull a little and stop, so the cells stay half closed. A good habit is to show each packer what a fully expanded sheet looks and feels like, and keep one pinned up at the bench as the reference." },
      { q: "Do hexpand inserts need a dispenser?", a: "Not for the sheets and pads described in its spec. Packers stretch them by hand, which takes a moment once they have done it a few times. What helps more than any equipment is a clear bench with room to pull a sheet to full length, and the sheets stacked within reach so nobody packs with a half-opened one to save time." },
      { q: "What items suit hexpand inserts best?", a: "Items of moderate weight that need wrapping rather than a fitted cavity: bottles, candles, ceramics, cosmetics, books and boxed goods. The honeycomb grips odd shapes well. Very heavy items or ones with sharp points can flatten or cut the cells, so they are better in a fitted corrugated or foam insert." },
      { q: "Are hexpand inserts a straight swap for bubble wrap?", a: "Close to it, for many products. The packer wraps the item and puts it in the box in much the same way. The differences: it needs stretching first, it is not see-through, and it does not stick to itself, so wraps are usually tucked or held with paper tape. Test a few real parcels before switching everything over." },
      { q: "Can customers recycle hexpand inserts?", a: "The spec is plain kraft paper, which goes into normal paper collection in most places. That is usually why brands choose it. Keep it that way: avoid adding plastic tape or plastic stickers to the wrap, because a customer may then put the whole lot in general waste." },
      { q: "How many layers of hexpand inserts should go around an item?", a: "One wrap suits a light item that is already in its own box. Fragile or heavier items need two or three wraps, with the cells of each layer running a different way. The aim is for the item not to feel the box wall through the paper when you press it. Try a few counts and pick the lowest that passes a drop." },
      { q: "Do hexpand inserts work in a box with empty space?", a: "They protect the item but do not fill space well. Expanded honeycomb is thin compared with crumpled paper, so an item wrapped in it can still slide around a large box. Pick a box that fits the wrapped item, or add a separate void fill if order sizes vary a lot." },
      { q: "How should hexpand inserts be stored before use?", a: "Dry and flat, away from damp floors. Kraft paper takes in moisture, and damp sheets can tear when they are stretched. Keep sheets and pads in their wrapping until they go on the bench, and store them off the floor in the same way as your cartons." },
      { q: "Can hexpand inserts be printed with a logo?", a: "Printing is rarely done on this material, because the cells open and break up any image. It is a working part of the pack, not the part that shows the brand. If you want branding at the unboxing, put it on a tissue sheet, a card or the box itself and let the paper wrap do its job." },
    ],
    guide: [
      {
        h: "When honeycomb paper is the right choice",
        body: [
          "Expandable kraft honeycomb is chosen mostly by brands moving away from plastic bubble wrap and air pillows. It works well for many items but not all, and knowing where it fits saves trouble.",
        ],
        table: {
          head: ["Product", "Honeycomb fit", "Better alternative if not"],
          rows: [
            ["Candles and boxed cosmetics", "Good, one or two wraps", "None needed"],
            ["Glass bottles and jars", "Good, two or three wraps", "Fitted board cavity for heavy glass"],
            ["Ceramics and mugs", "Good, with extra wrap on handles", "Foam for very thin china"],
            ["Heavy metal parts", "Poor, cells flatten", "Corrugated insert"],
            ["Mixed orders in large boxes", "Protects items, fills little space", "Add void fill or use smaller boxes"],
          ],
        },
        link: { before: "If you are writing a recyclable claim for your packs, the ", text: "sustainable packaging guide on defensible claims", href: "/resources/sustainable-packaging-guide/", after: " explains what to check before you put it on a box." },
      },
      {
        h: "Setting up the packing bench",
        body: [
          "Most problems with honeycomb paper come from how it is used, not the paper. A packer who does not stretch it properly sends out a parcel wrapped in flat paper.",
          "Spend half an hour with each packer on the first day. It pays off quickly.",
        ],
        list: {
          items: [
            "A fully stretched sample pinned up as the reference",
            "Sheet or pad size matched to your usual item size",
            "Paper tape or tucks to hold the wrap, not plastic tape",
            "Number of wraps per product written on a bench card",
            "Dry storage for sheets and pads, off the floor",
          ],
        },
      },
      {
        h: "Switching from bubble wrap",
        body: [
          "Change over one product line at a time, so a problem shows up on a small number of parcels.",
        ],
        list: {
          ordered: true,
          items: [
            "Pick your most shipped product and pack ten parcels with honeycomb",
            "Drop test them and compare with your bubble wrap packs",
            "Settle the number of wraps and the sheet size",
            "Train packers with the reference sheet and bench card",
            "Move the rest of the range over, product by product",
          ],
        },
      },
    ],
  },
  'kraft-boxes-with-inserts': {
    asks: [
      { q: "Should the insert in kraft boxes with inserts be kraft too?", a: "Yes. The reason for choosing kraft is the natural, unbleached look, and a white insert inside a brown box breaks that the moment the lid lifts. Customers notice the contrast and read the box as part eco, part standard. Keeping the insert in kraft board as well makes the whole pack consistent." },
      { q: "How does print look on kraft boxes with inserts?", a: "Darker and softer than on white board, because the brown base shows through the ink. Black, dark green, navy and deep red work well. Light colors and pale skin tones look muddy. White ink is possible on some presses but costs a pass. Most kraft brands use one or two colors and let the board do the rest." },
      { q: "Will kraft boxes with inserts look the same on every order?", a: "Not exactly. Kraft board is natural fiber and its shade varies a little between batches, from lighter tan to a deeper brown. Most kraft brands accept that as part of the look. If an exact shade matters, keep a sample from your approved run and send it with every reorder." },
      { q: "Is a kraft insert strong enough in kraft boxes with inserts?", a: "For most retail products, yes. Kraft board is made from unbleached fiber, which tends to be strong for its weight. For heavy items, a corrugated kraft insert gives more support than a solid board one and still keeps the brown look throughout the pack." },
      { q: "Can kraft boxes with inserts hold food?", a: "Plain kraft board is not a food contact material on its own. If the product touches the insert directly, such as loose chocolates or baked goods, ask about a food-safe liner or a grease-resistant board, and check what your local rules require. Wrapped food in its own packaging can sit in a plain kraft insert." },
      { q: "Do kraft boxes with inserts suit candles and soaps?", a: "They are a natural match for handmade candles, soaps and other craft goods, where the brown board fits the product story. Oily soaps and scented wax can mark kraft board over time, so a wrapped product or a short time on the shelf works best. The insert stops jars rattling against each other in a gift set." },
      { q: "Can kraft boxes with inserts have a window?", a: "Yes. A die-cut window lets the shopper see the product held in its cavity. The window film is plastic, so if your story is plastic-free, consider an open cut-out with no film instead. It shows the product but does not seal the box, which matters for items that pick up dust." },
      { q: "How should stamping or foil be used on kraft boxes with inserts?", a: "Sparingly. One foil or a blind emboss on the lid sits well against plain kraft. Heavy foil coverage starts to work against the natural look. A small mark on the insert, such as a stamped logo next to the product, can tie the inside and outside together without much cost." },
      { q: "Are kraft boxes with inserts more fragile in damp conditions?", a: "Uncoated kraft takes in moisture like any paper board. In a humid store or a bathroom shop display, it can soften and curl at the edges. Keep stock dry and off the floor. If the boxes sit in damp places, ask whether a light coating suits your product, knowing it may change the texture." },
      { q: "What sells well in kraft boxes with inserts?", a: "Products where natural materials are part of the message: handmade soaps, tea, coffee accessories, candles, skincare with plant ingredients, wooden toys and craft gifts. The fitted insert lifts these from a plain box into a gift pack without leaving the natural look behind." },
    ],
    guide: [
      {
        h: "Keeping the material story consistent",
        body: [
          "When kraft is chosen, the board is part of the brand message. Every part of the pack should carry it: outer, insert and any card. Mixing in bleached white board or a glossy plastic tray undoes it.",
        ],
        table: {
          head: ["Part of the pack", "Kraft choice", "What breaks the look"],
          rows: [
            ["Outer box", "Kraft board, one or two colors", "Full color coverage"],
            ["Insert", "Kraft board or kraft corrugated", "White board or plastic tray"],
            ["Window", "Open cut-out", "Large glossy film window"],
            ["Card or leaflet", "Uncoated brown or natural paper", "Bright white gloss card"],
            ["Closure", "Paper sticker or twine", "Plastic tape"],
          ],
        },
        link: { before: "For the wider picture of recycled board, molded pulp and plastic-free builds, read ", text: "our post on sustainable retail packaging options", href: "/blog/sustainable-retail-packaging-options-for-us-businesses/", after: "." },
      },
      {
        h: "Designing for brown board",
        body: [
          "Artwork that looks good on screen often looks dull on kraft, because screens show colors on white. Design with the brown base in mind.",
          "If you are moving from white boxes to kraft, simplify the artwork rather than trying to match it.",
        ],
        list: {
          items: [
            "One or two inks, dark colors only",
            "Line art and type rather than photos",
            "Light areas left unprinted so the kraft shows",
            "One foil or emboss for emphasis",
            "Proof on real kraft, not on white paper",
          ],
        },
        link: { before: "Flexography and digital printing each behave differently on uncoated board, and our ", text: "guide to packaging printing methods", href: "/resources/printing-methods-guide/", after: " covers which suits what." },
      },
      {
        h: "Ordering kraft boxes with inserts",
        body: [
          "These steps keep the board, print and insert in line with each other.",
        ],
        list: {
          ordered: true,
          items: [
            "Send the product and decide how it sits in the box",
            "Choose kraft board for the outer and kraft board or corrugated for the insert",
            "Keep artwork to one or two dark colors",
            "Check a printed sample on real kraft in daylight",
            "Approve, order and keep a sample for shade matching later",
          ],
        },
      },
    ],
  },
  'rigid-boxes-with-inserts': {
    asks: [
      { q: "How much space do the walls take up in rigid boxes with inserts?", a: "More than most buyers expect. A rigid box is grayboard wrapped in paper, and the walls are much thicker than a folded carton. Add the insert wall on top, and the usable space inside is smaller than the outside size suggests. Start from the space the product needs and let the outer size follow." },
      { q: "What lid styles suit rigid boxes with inserts?", a: "A lift-off lid suits a product that is shown whole when the lid comes away. A hinged lid, often with a magnetic closure, suits a box that is opened and closed again, such as jewelry or a watch. A drawer slide suits a reveal that comes out toward the customer. The insert is cut differently for each, so choose the lid first." },
      { q: "Is foam or board better in rigid boxes with inserts?", a: "Board, wrapped in the same paper as the box or a contrasting one, looks most refined and suits regular shapes. Foam, often covered in fabric or flocking, grips irregular or heavy items and stops them shifting. Many rigid packs use foam underneath and a wrapped board top, cut together, so the surface looks fine and the item is held." },
      { q: "Can the insert in rigid boxes with inserts be lifted out?", a: "Yes, and that is a useful feature. A lift-out insert can reveal a second layer below with a booklet, a certificate or accessories. A ribbon pull or finger notches let the customer lift it. Tell us early, because the box depth has to allow for both layers." },
      { q: "How are rigid boxes with inserts shipped?", a: "A standard rigid box does not fold flat, so they take more space in freight and in your stockroom than cartons. For mailing to customers, they go inside a shipping carton or mailer. A rigid box on its own in the carrier network will scuff and dent at the corners." },
      { q: "What should the lining paper look like in rigid boxes with inserts?", a: "Pick it to frame the product. The lining over the cavity is seen in the same moment as the item, so it should contrast with it. Dark lining makes silver and glass stand out; light lining suits dark products. Textured or colored papers add value for little extra effort." },
      { q: "What goes inside the lid of rigid boxes with inserts?", a: "Print or a lining with a message. The inside of the lid is seen first after the lid lifts, before the eye drops to the product. A short line, a logo or a pattern there makes the opening feel finished. Leaving it plain is a missed chance in a pack where every other surface has been chosen with care." },
      { q: "Do rigid boxes with inserts suit corporate gifts?", a: "They are often the first choice for corporate gifts and awards, because the box looks like part of the gift and the recipient tends to keep it. Pen sets, glassware, watches and engraved items all suit a fitted rigid pack. Logo placement on the lid and a message inside are the usual brief." },
      { q: "Can rigid boxes with inserts hold a set of items?", a: "Yes. A multi-cavity insert holds a set side by side, such as a skincare trio, a whisky glass pair or a jewelry set. Leave enough wall between cavities for the insert to stay neat after repeated handling. Heavy items should sit near the hinge or the center so the box does not tip open." },
      { q: "Why do rigid boxes with inserts need a lid that rests on the insert?", a: "Because a rigid lid is heavy and stiff, and any knock on it travels straight down. If the lid rests on the insert walls, the walls take that force. If it rests on the product, a jewelry stone, a glass stopper or a watch crystal takes it instead. We set the cavity depth so the product sits just below the insert top." },
    ],
    guide: [
      {
        h: "Allowing for thick walls",
        body: [
          "A rigid box is built from grayboard wrapped in paper. Its walls are thick, and the insert walls add more. So at the same outside size, a rigid box holds noticeably less than a folding carton. Work from the inside.",
          "The table shows how the build choices affect usable space.",
        ],
        table: {
          head: ["Build choice", "Effect on space", "What to do"],
          rows: [
            ["Thick grayboard walls", "Less inside room at the same outside size", "Size from the product outward"],
            ["Foam under a wrapped board top", "Cavity floor rises", "Add depth to the box"],
            ["Lift-out insert with a second layer", "Two layers share the depth", "Plan both layers together"],
            ["Hinged lid with a magnet", "Lid flap takes some space", "Allow for the flap thickness"],
          ],
        },
      },
      {
        h: "The brief for a rigid pack",
        body: [
          "These packs are handmade and every detail is chosen. Settle them early, because changes late in the process are hard to make on a hand-built box.",
        ],
        list: {
          items: [
            "Lid style: lift-off, hinged or drawer",
            "Insert: wrapped board, covered foam or both",
            "Lining paper color and texture",
            "Inside lid print or message",
            "Lift-out layer, ribbon or finger notches",
            "Wrap paper for the outside and any foil or emboss",
          ],
        },
        link: { before: "For handovers, awards and sample sets, our ", text: "hand-wrapped rigid presentation boxes", href: "/presentation-boxes/", after: " are built in the same grayboard construction." },
      },
      {
        h: "From product to a finished rigid box",
        body: [
          "A rigid box is the most expensive format to correct after production. These steps catch problems on a sample.",
        ],
        list: {
          ordered: true,
          items: [
            "Send the product and the inside space it needs",
            "Choose the lid style and insert type",
            "Check a plain sample for fit and how it opens",
            "Approve lining and wrap papers in daylight",
            "Approve the proof and order",
          ],
        },
      },
    ],
  },
}
