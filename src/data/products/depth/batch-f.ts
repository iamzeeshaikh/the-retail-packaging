import type { DepthMap } from './index'

export const depthF: DepthMap = {
  'apparel-packaging': {
    asks: [
      { q: "Can one apparel packaging size cover everything from a small to an XXL?", a: "Often it can, if you fold every size to the same footprint and let the thickness change instead. A small tee and an XXL tee folded to one width and length differ mostly in height, so a box with a little spare depth takes both. Where it breaks down is heavy knitwear next to a thin tee in the same box: the tee slides around. Two depths with the same footprint usually solves that." },
      { q: "Should garments go in a polybag before they go into apparel packaging?", a: "For direct shipping, a clear bag inside the box is common and sensible. It keeps dust and handling marks off light colors and protects the garment if the carton gets damp on a porch. For in-store presentation many brands drop the bag and use tissue instead, because a bag behind a lid looks like warehouse stock. Pick based on where the box is opened." },
      { q: "Where should tissue go inside apparel packaging?", a: "Lay one sheet under the garment with the ends long enough to wrap over the top, and put a second, smaller piece inside the main fold. That inner sheet is what stops a hard crease forming where the fabric doubles back on itself. A sticker where the tissue ends meet holds the wrap closed and gives the customer something to break when they open it." },
      { q: "How should apparel packaging differ for knitwear and for t-shirts?", a: "Knitwear needs more depth and a looser fit, because a sweater pressed flat loses its loft and the ribbing at the cuffs and hem stretches. A t-shirt does better in a snug box that stops it sliding. Using the knitwear box for tees, or the reverse, is the most common sizing mistake we see on mixed apparel ranges." },
      { q: "Can customers reuse apparel packaging to send a return?", a: "They can if the box survives opening. A tuck-end carton opened at the tuck closes again cleanly, while a box sealed with tape across the lid usually tears. If returns are a regular part of your business, ask for a structure that opens without damage and print the return steps inside the lid, where the customer will see them as they unpack." },
      { q: "Does white board or kraft suit apparel packaging better?", a: "It depends on the brand more than the garment. White SBS board takes bright, flat color and fine type well, which suits fashion labels with a strong palette. 18pt kraft has a natural brown face that suits workwear, denim and basics, but dark inks on kraft print duller than on white. Look at a printed sample of your actual logo on both before you commit." },
      { q: "Will hang tags or swing tickets mark a garment packed in apparel packaging?", a: "They can. A plastic tag fastener or a stiff card ticket pressed into a folded garment for a week leaves a dent, especially on fine knits and satin. Tuck the ticket into the fold on the inside rather than leaving it on top, or lay it on a sheet of tissue so the edge does not press directly onto the fabric." },
      { q: "What is the best way to pack a two-garment order in apparel packaging?", a: "Fold both to the same footprint and stack them with tissue between, heavier item at the bottom. Two garments in a box sized for one gets squashed, and a box sized for two holding a single item lets it slide. If two-item orders are frequent, a second, deeper box with the same footprint is worth adding to the run." },
      { q: "Is a lid-and-base style better than a tuck-end style for apparel packaging?", a: "A two-piece lid and base feels more like a gift and suits boxes that are handed over in store. A tuck-end carton or a mailer-style box is quicker to pack and easier to ship, so it suits online orders. Many brands run one style for gifting and one for shipping rather than forcing a single box to do both jobs." },
      { q: "Can apparel packaging carry size and care details on the outside?", a: "Yes, and for stores it helps. A blank panel or a printed size field on one end lets staff stack boxes and still find a medium without opening anything. Care instructions are better kept on the garment label itself, because the box is usually thrown away and the care label stays with the item." },
    ],
    guide: [
      {
        h: "Match the box to the garment type, not the garment size",
        body: [
          "A clothing range rarely fits one box. What changes between garments is not so much the size printed on the label as how the fabric behaves when folded. Thin cotton lies flat and slides; knitwear springs back up; activewear is slippery and compresses to almost nothing. Group your range by fabric behavior and you will usually end up with two or three box depths on one shared footprint, which keeps print and packing simple.",
          "This table is a starting point. Send us one folded sample of each type when you ask for a quote and we will confirm the depths against the real items.",
        ],
        table: {
          head: ["Garment", "How it behaves folded", "What the box needs"],
          rows: [
            ["T-shirts and light tops", "Thin and slippery, slides if the box is loose", "Snug footprint, shallow depth"],
            ["Sweaters and knitwear", "Springs back up, loses loft if pressed", "Extra depth, looser fit, tissue in the fold"],
            ["Hoodies and sweatshirts", "Bulky at the hood and pocket", "Depth set by the hood, not the body"],
            ["Leggings and activewear", "Compresses very small, creases easily on a hard fold", "Small footprint, roll rather than fold if possible"],
            ["Light dresses and blouses", "Long folds, prone to marks across the front", "Larger footprint so there are fewer folds"],
            ["Children's clothing", "Small, often sold as sets", "Shallow box sized to the set, not one piece"],
          ],
        },
      },
      {
        h: "What to have ready before you ask for a quote",
        body: [
          "The quickest apparel quotes come from buyers who send measurements of the garment already folded the way their packing team will fold it. Measuring a flat garment on a table tells us very little, because the fold sets the box, not the garment.",
          "Run through these points first. They take ten minutes and save a round of revisions after the plain sample arrives.",
        ],
        list: { items: [
          "Folded width, length and height of the smallest and largest item that will share the box",
          "Whether the garment goes in a clear bag, tissue, or loose",
          "How the box is used: handed over in store, shipped on its own, or shipped inside another carton",
          "The number of garments per box on a typical order",
          "Which panel the customer sees first, so the main artwork goes there",
          "Any inserts you plan to add, such as a thank-you card or size exchange slip",
        ] },
        link: { before: "If you have not measured folded goods for a box before, the guide on ", text: "how to measure a product for packaging", href: "/resources/custom-packaging-size-guide/", after: " explains where to take each dimension and how much clearance to add." },
      },
      {
        h: "A packing routine that keeps garments looking new",
        body: [
          "Most creasing complaints trace back to the packing bench, not the box. Two people folding the same shirt in different ways will produce two different packs, and one of them will slide. A written routine pinned above the bench fixes more than a heavier board ever would.",
        ],
        list: { ordered: true, items: [
          "Fold every garment of one type to a fixed template, using a folding board if your team packs in volume.",
          "Place a sheet of tissue in the box first, with the long ends hanging over the sides.",
          "Lay the folded garment in, with a small piece of tissue tucked inside the main fold.",
          "Add any card or slip on top of the garment, never underneath where it presses a line into the fabric.",
          "Wrap the tissue ends over and close them with a single sticker.",
          "Close the box and check by tilting it gently: if you feel the garment shift, the box is too big for that fold.",
        ] },
        link: { before: "For basics that do not need a rigid box at all, ", text: "printed poly mailers for soft goods", href: "/custom-poly-mailers/", after: " are lighter to ship and can sit alongside a boxed range for gift orders." },
      },
    ],
  },
  'belt-boxes': {
    asks: [
      { q: "Should belt boxes hold the belt coiled or laid out straight?", a: "Coiled suits most casual and everyday belts, because it gives a compact, squarish box that stacks and gifts well. A long flat box with the belt laid straight is the better choice for formal dress belts in thin, polished leather, where any curve can leave a slight set. It is a bigger box and costs more to ship, so most brands keep it for their top line." },
      { q: "How tight should the coil be inside belt boxes?", a: "Loose enough that the strap does not crack or stress at the inner turn. Thick saddle leather and belts with a stiff lining dislike a tight inner circle, and the first turn is where cracking or a permanent curl shows. Coil around the buckle end on the outside and leave the tip in the middle, rather than winding as small as the strap will go." },
      { q: "Can belt boxes have a window without the film touching the leather?", a: "Yes, if the box depth leaves a small gap between the top of the coil and the lid. A window film resting directly on leather can leave a faint sheen mark after weeks in storage, and it also scratches when the box is handled. A shallow insert that holds the coil slightly below the lid keeps the leather visible without contact." },
      { q: "Will dyed leather rub color onto the inside of belt boxes?", a: "It can. Freshly dyed leather, especially dark brown, black or burgundy with burnished edges, sometimes transfers onto white board where the edge presses against it. A coated interior, a tissue wrap, or a dust bag between belt and board prevents it. Check this with a plain sample if your belts are hand-finished, because it only shows after a few days in contact." },
      { q: "Can belt boxes hold a strap with interchangeable buckles?", a: "Yes, with an insert that gives each buckle its own pocket next to the coiled strap. Loose buckles rattling in the box will scratch each other and press into the leather, which is exactly the damage the box is meant to prevent. Tell us how many buckles come in the set and their sizes, and we will lay out the insert around them." },
      { q: "Do belt boxes need a hang tab for peg display?", a: "Only if the store hangs them. Many accessory shops display belts on hooks, and a coiled belt box with a die-cut hang tab can sit on the same peg wall. The tab has to carry the weight of the belt and buckle, so it needs to be part of a heavier board panel, not a thin extension. Ask your retailer how they display before adding one." },
      { q: "How should waist size be marked on belt boxes for a stockroom?", a: "Print or label the size on an end panel, because belt boxes are usually stacked and only the ends show. A blank field for a size sticker works if one box design covers several sizes. Some brands also print the color, since black and dark brown belts look almost the same in a dim stockroom." },
      { q: "Can belt boxes be built as a belt and wallet gift set?", a: "They can. A two-cavity insert holds a coiled belt on one side and a wallet on the other, inside a lid-and-base box. Keep the buckle away from the wallet face, or it will mark it in transit. Gift sets also tend to be judged on opening, so this is where a soft-touch finish or foil logo is worth the extra pass." },
      { q: "Should the belt go into a dust bag inside belt boxes?", a: "For premium leather, a cotton or felt dust bag is a nice touch and also protects the leather from the board. It changes the box size, because the bagged coil is bulkier, so decide before you measure. For everyday belts, a wrap of tissue does the protective job for much less and keeps the coil visible if the box has a window." },
      { q: "Do reversible belts need a different style of belt boxes?", a: "Usually yes. A reversible belt has a swivel buckle and two finished faces, and buyers want to see both colors. A box with a window or open front showing one face, and a printed panel showing the reverse, solves that. The swivel mechanism also sits proud of the strap, so the insert needs a deeper buckle pocket than a standard frame buckle." },
    ],
    guide: [
      {
        h: "Plan the insert around your buckle",
        body: [
          "The leather strap is fairly forgiving. The buckle is not. It is the heaviest, hardest part of the belt, and wherever it sits in the box it will press on something. The job of the insert is to make sure that something is board, not the strap.",
          "Different buckles need different treatment. Here is how the common types usually work out.",
        ],
        table: {
          head: ["Buckle type", "Where it should sit", "Insert approach"],
          rows: [
            ["Frame and prong buckle", "On the outside of the coil, facing up", "Slot or step in the insert that lifts the buckle clear of the next turn"],
            ["Plate buckle", "Flat on top of the coil, face showing", "Shallow recess so the plate does not slide across the leather"],
            ["Reversible swivel buckle", "Outside the coil, with room for the swivel", "Deeper pocket than a standard buckle"],
            ["Large western or ornamental buckle", "Separate from the strap", "Divided insert with its own cavity for the buckle"],
            ["Interchangeable buckle set", "Each buckle in its own pocket", "Multi-cavity insert next to the coiled strap"],
            ["Braided or stretch belt", "Coiled loosely, buckle at the edge", "Simple locating ring, little depth needed"],
          ],
        },
      },
      {
        h: "Checklist for a belt box insert",
        body: [
          "A simple board insert is usually enough for belts. It does not need foam or a molded tray unless the buckle is large and ornamental. What it does need is to be sized from the actual belt, coiled the way you will pack it, with the buckle in place.",
        ],
        list: { items: [
          "Coil diameter measured on a real belt from your thickest leather, not a thin sample",
          "A locating ring or wall that stops the coil from unwinding in the box",
          "A step or slot that holds the buckle off the strap",
          "Enough depth that the top of the coil does not touch the lid or window",
          "A smooth surface wherever the leather face rests",
          "Space for a dust bag or tissue wrap if you use one",
        ] },
        link: { before: "Before you settle on board or foam, the notes on ", text: "choosing an insert material and cavity", href: "/resources/packaging-insert-guide/", after: " cover how tight a cavity should be and when an insert is not needed at all." },
      },
      {
        h: "How to coil and pack a belt for the box",
        body: [
          "Coiling seems obvious, but the direction matters. Wind it the wrong way and the buckle ends up in the center, pressing into every turn. Train your packers on the order below and the problem largely disappears.",
          "Do a test pack with a plain sample and leave it closed for a few days before you check the leather. Marks from a buckle often appear slowly, not on the first day.",
        ],
        list: { ordered: true, items: [
          "Start at the tip of the belt and wind loosely toward the buckle, keeping the good face outward.",
          "Finish with the buckle on the outside of the coil, sitting above the last turn rather than across it.",
          "Wrap the coil in a sheet of tissue or slide it into its dust bag.",
          "Set the coil into the insert ring and seat the buckle in its slot or step.",
          "Check that nothing rubs the window or lid when the box is closed.",
          "Add the size sticker to the end panel before the box goes on the stack.",
        ] },
        link: { before: "If you sell belts alongside small leather goods, ", text: "matching wallet boxes for gift sets", href: "/wallet-boxes/", after: " can share the same print and finish so the two sit together on a shelf." },
      },
    ],
  },
  'cap-boxes': {
    asks: [
      { q: "Can I nest two or three caps inside one of the cap boxes?", a: "Yes, and for multi-cap orders it is often the better choice. Structured caps of the same style stack crown inside crown, so three caps need only a little more depth than one. The catch is that every cap in the stack must share a crown profile. A high-profile trucker will not nest cleanly over a low-profile dad hat, and forcing it bends the front panel." },
      { q: "Do unstructured dad hats need the same cap boxes as structured caps?", a: "Not usually. An unstructured cap has no buckram behind the front panels, so it can fold softly and recover without harm. It can go in a shallower box or even a padded mailer. A structured cap cannot, because the front panels crease where they fold and the crease stays. If your range has both, price two depths." },
      { q: "Does a flat-brim cap need different cap boxes to a curved-brim cap?", a: "The footprint changes. A flat brim sticks straight out and sets the box length, while a pre-curved brim wraps down and takes less length but a little more height at the front. Buyers of flat-brim caps also tend to care that the brim stays perfectly flat, so the box floor under the brim should be level and clear of any insert edge." },
      { q: "What does a crown shaper insert do in cap boxes?", a: "It sits inside the crown and holds the front panels up from the inside, so a knock on the box lid cannot push the crown in. A shaper is usually a die-cut card form or a domed board piece. It matters most on premium caps and on caps shipped without other caps stacked inside them, since nesting already supports the crown." },
      { q: "Will raised embroidery get flattened in cap boxes?", a: "Not if the front of the cap is clear of the lid. Raised and 3D embroidery sits proud of the front panel and is the first thing to touch the box if the depth is short. Measure the crown height including the embroidery, not the bare cap, and leave a small gap. Puff embroidery that has been crushed rarely springs back fully." },
      { q: "Should cap boxes be corrugated or folding carton board?", a: "Use 16pt board when the cap box goes on a shelf or inside a shipping carton. Choose corrugated when the cap box is itself the shipper, because the crown depth makes the box tall and a thin board panel over that height dents easily in a parcel network. Corrugated also suits multi-cap orders, where the stacked weight is higher." },
      { q: "Which panels of cap boxes should carry the fit and colorway?", a: "The narrow end and side panels. Cap boxes are stacked several high on stockroom shelves and at merch tables, and the top panel is hidden. Print the fit size, colorway or team name on at least one end, or leave a printed field for a sticker if one box covers several variants. Staff then pick the right cap without opening anything." },
      { q: "Can cap boxes have a window that shows the front panel?", a: "Yes. A window over the front panel lets a buyer see the logo or embroidery, which is what most cap purchases are about. Place it on the face the crown points toward, and keep the film clear of the embroidery so it does not rub. A window weakens that panel slightly, so for shipped cap boxes we would usually skip it." },
      { q: "Do cap boxes work for team and event merchandise orders?", a: "They do, and the box often becomes part of the merch. Teams, clubs and event organizers use printed cap boxes so the cap arrives as a finished item rather than loose in a bag. For orders split across sizes or colors, a single printed box with a size field on the end keeps the artwork to one version." },
      { q: "Should the brim face up or down inside cap boxes?", a: "Lay the cap crown up with the brim flat on the box floor. Packing it crown down puts the cap's weight onto the top of the crown and the brim can lever against the lid. Crown up, the brim is supported along its whole length and the crown carries nothing on top of it, which is the position the cap holds its shape in best." },
    ],
    guide: [
      {
        h: "Cap styles and the box each one wants",
        body: [
          "A cap box is not one size scaled up and down. The crown profile and the brim shape change the box more than the cap size does. A low-profile cap and a high-profile trucker in the same fit size can need different depths.",
          "Use the table to group your range, then send one cap of each style for sizing.",
        ],
        table: {
          head: ["Cap style", "What sets the box", "Notes"],
          rows: [
            ["Structured six-panel snapback", "Crown height at the front panel", "Front panels crease if folded, so never ship flat"],
            ["Fitted and stretch-fit caps", "Crown height plus fit size range", "Size marking on the box end matters most here"],
            ["Unstructured dad hat", "Brim length, crown is soft", "Can go shallower than a structured cap"],
            ["Trucker cap with foam front", "Tall foam front panel", "Needs the deepest box in most ranges"],
            ["Five-panel and camp caps", "Short crown, flat brim", "Shallow box, long footprint for the brim"],
            ["Flat-brim caps", "Straight brim length", "Keep the box floor level under the brim"],
          ],
        },
      },
      {
        h: "Measuring a cap for its box",
        body: [
          "Measure the cap the way it will sit in the box: upright, crown up, brim on the table. Do not press the crown down to get a neater number. That is the exact compression the box exists to prevent.",
          "Then confirm everything with a plain sample before the print run, with the heaviest stack of caps you expect to send in one box.",
        ],
        list: { ordered: true, items: [
          "Set the cap upright on a flat table with the brim resting naturally.",
          "Measure the tallest point of the crown, including any raised embroidery or button on top.",
          "Measure from the back of the crown to the tip of the brim for the box length.",
          "Measure across the widest point of the crown or brim for the box width.",
          "If caps will nest, stack the maximum number and measure the stack height.",
          "Add a small clearance on top so the lid never touches the crown.",
        ] },
        link: { before: "To check the fit before printing, order a ", text: "plain structural sample before printing", href: "/resources/packaging-sampling-guide/", after: " and pack real caps into it, including your tallest style." },
      },
      {
        h: "What the outside of a cap box should show",
        body: [
          "Because cap boxes are tall and usually stacked, the large top panel is the one nobody sees on a shelf. The narrow sides do most of the work, so design those first and treat the lid as the reveal for whoever opens it.",
          "Keep these items on the edges where they can be read from a stack.",
        ],
        list: { items: [
          "Brand name or logo on at least two side panels",
          "Fit size or size range on one end panel",
          "Colorway or team name, printed or as a sticker field",
          "A small line drawing of the cap profile if you sell several styles",
          "Barcode placement agreed with your retailer, if the box goes into stores",
        ] },
        link: { before: "When the cap box travels as its own parcel, ", text: "corrugated shipping boxes for multi-cap orders", href: "/corrugated-shipping-boxes/", after: " give the stacked crowns an outer that will not dent in transit." },
      },
    ],
  },
  'hat-boxes': {
    asks: [
      { q: "Should a hat sit crown up or crown down inside hat boxes?", a: "Crown up, resting on a crown support ring or a pad of tissue, so the brim floats instead of carrying any weight. A hat laid on its brim flattens the brim edge over time. Setting it crown down protects the brim but puts all the weight on the top of the crown, which dents soft felt. A support under the crown with clearance around the brim is the safest position." },
      { q: "Do straw hats need different hat boxes from felt hats?", a: "The box size logic is the same, but straw is less forgiving. Woven straw cracks if it is bent, while felt can often be steamed back into shape. So for straw, be more generous with brim clearance and use soft tissue rather than a firm insert under the brim. Straw also dries out in a sealed box, so avoid long storage in plastic film inside the box." },
      { q: "Can hat boxes have a cord or ribbon carry handle?", a: "Yes. A cord or grosgrain ribbon threaded through the lid or the box wall is the classic look, and it means the customer carries the hat out of the shop without a separate bag. The handle needs a reinforced fixing point, because a hat box is wide and the load sits on just two holes. Tell us if you want the handle, so the fixing goes into the build." },
      { q: "Are round or square hat boxes better for wide-brim hats?", a: "Round follows the brim, so it uses the least material for the space the hat needs and has the traditional look. Square boxes waste the corners but stack more neatly on a shelf and in freight. For very wide sun hats, square can make sense in a stockroom. For gifting and millinery, most brands stay with round." },
      { q: "Can hat boxes come in graduated sizes that nest inside each other?", a: "Yes, and it is a good idea for brands selling several hat sizes. A set of round hat boxes in steps can nest for storage and freight, which matters because rigid boxes take up their full volume. Plan the steps so each box clears the next one with enough room for the lids, which are slightly wider than the base." },
      { q: "Which wrap papers suit hat boxes for millinery?", a: "Linen-finish wrap has a textured feel that suits felt hats and traditional millinery. Plain printed wrap gives the most control over color and pattern. Specialty textured papers suit high-end ranges where the box is kept. The wrap carries most of the look, so ask for samples of the paper itself in your color before you choose." },
      { q: "Will customers really keep their hat boxes?", a: "Many do. A good hat box is used to store the hat at home and to carry it when traveling, so it stays in a closet for years. That makes the lid design and the logo placement matter more than on most packaging. Treat the lid as the face of the box and keep the outer clean rather than covered in sales copy." },
      { q: "Can hat boxes hold a hat trimmed with feathers or flowers?", a: "Yes, but the trim needs its own space. Feathers, flowers and veiling stand up from the crown or brim and are the first thing to bend against the lid. Measure the hat with the trim in place, and add depth above the tallest part. For delicate trims, loosely bunched tissue around the trim holds it without pressing on it." },
      { q: "How snug should the lid on hat boxes be?", a: "Firm enough to lift the box by its lid without the base dropping off, but not so tight that the customer has to fight it. A lid that is too tight gets pried open from one side, which tilts the box and knocks the hat. On a round rigid box, the lid depth and the wrap thickness both affect the fit, so check it on a sample." },
      { q: "Do occasion and bridal hats need special hat boxes?", a: "They usually need a deeper box and more tissue support, because occasion hats often have large brims, trims and structured bases. Many buyers also keep these hats in their box between events. A lined interior or a fabric lining reads well here, and a ribbon tie on the lid suits the purpose better than a plain lift-off lid." },
    ],
    guide: [
      {
        h: "Different hats, different boxes",
        body: [
          "The brim diameter and crown height set the outline, but the material and shape of the hat change how much room it needs around that outline. Soft felt forgives a light touch; straw and sinamay do not.",
          "These are the hat types we size most often, and what each asks of the box.",
        ],
        table: {
          head: ["Hat", "What matters most", "Box approach"],
          rows: [
            ["Fedora and trilby", "Pinched crown and a short, shaped brim", "Moderate depth, crown support ring"],
            ["Wide-brim sun hat", "Large, floppy brim", "Very wide box with clearance all round"],
            ["Panama and woven straw", "Brittle weave that cracks if bent", "Generous clearance and soft tissue only"],
            ["Bowler and derby", "Hard, rounded crown", "Deep box, crown sits on a padded base"],
            ["Occasion hats with trims", "Feathers, flowers or veiling", "Extra depth above the tallest trim"],
            ["Cloche and close-fitting hats", "Little brim, deep bell crown", "Smaller diameter, depth to suit the crown"],
          ],
        },
      },
      {
        h: "Details to decide before quoting a hat box",
        body: [
          "Hat boxes are rigid grayboard, wrapped and assembled by hand, so changes after sampling are slower and more costly than on a folding carton. Settle these points first and the sample is likely to be right the first time.",
          "Send one finished hat for sizing if you can. A photo with a tape measure beside it works too, but it tends to miss the trims.",
        ],
        list: { items: [
          "Brim diameter at the widest point and crown height including any trim",
          "Round or square shape",
          "Lid style: lift-off, ribbon tie or deep lid",
          "Wrap paper choice and color, with a paper sample approved",
          "Whether you want a cord or ribbon handle",
          "Interior: plain, printed or fabric lined",
          "Whether several sizes should nest for storage",
        ] },
        link: { before: "To compare foil, embossing and laminates on a wrapped box, the ", text: "guide to foil, embossing and other finishes", href: "/resources/packaging-finishes-guide/", after: " explains what each one adds and how it behaves on paper." },
      },
      {
        h: "Packing a hat so it arrives in shape",
        body: [
          "A rigid box resists crushing, but it does not stop a hat moving around inside. Movement is what bends brims. These steps hold the hat in one position for the whole journey.",
        ],
        list: { ordered: true, items: [
          "Place a crown support ring or a firm pad of tissue in the center of the box floor.",
          "Set the hat crown up on the support, so the brim sits clear of the floor and the walls.",
          "Fill the inside of the crown loosely with tissue to keep its shape.",
          "Tuck soft tissue around the crown base, under the brim but not pressing up on it.",
          "Check the gap between brim and wall all the way round before closing.",
          "Close the lid and, for shipping, place the hat box inside a plain outer carton with padding around it.",
        ] },
      },
    ],
  },
  'lingerie-boxes': {
    asks: [
      { q: "How do I keep molded bra cups from denting in lingerie boxes?", a: "Lay the bra flat with the cups facing up and never fold one cup into the other. Molded foam cups crease if they are inverted, and the dent often stays. That means the box has to be deep enough for the cup height, which is more than most buyers expect. A small pad of tissue inside each cup helps them hold their shape in transit." },
      { q: "Can a matching bra and brief set share one of the lingerie boxes?", a: "Yes, and most sets are sold that way. Lay the bra across the top half of the box and the brief folded neatly below or beside it, with a sheet of tissue between. Avoid stacking the brief on top of the cups, because the weight flattens them. If sets are your main line, size the footprint so both items sit side by side." },
      { q: "What interior surface is safest for lace in lingerie boxes?", a: "Something smooth: a coated board, a printed and laminated inner face, or a paper or fabric lining. Raw uncoated board has a slightly fibrous surface that catches fine lace and mesh, and the die-cut edges can be sharp. Even with a smooth interior, a full tissue wrap is the cheapest insurance, because the fabric then never touches board at all." },
      { q: "Is it safe to scent the tissue in lingerie boxes?", a: "Be careful. Fragrance sprayed straight onto tissue can carry oil that marks silk and satin where it touches. A safer way is a scented card placed in the box but separate from the garment, or tissue scented well before packing and fully dry. Test on an offcut of your most delicate fabric first and leave it for a few days." },
      { q: "Will hook-and-eye fastenings catch on the tissue in lingerie boxes?", a: "They can snag tissue and, worse, pull a thread on the garment beside them. Fasten the hooks before packing so the metal faces itself, then lay the band flat. For bodysuits with snap closures, close the snaps too. It is a small step at the packing bench that saves complaints about pulled lace." },
      { q: "Can lingerie boxes hold robes, slips or bodysuits as well as sets?", a: "They can, but these pieces need a larger footprint so they lie in a few loose folds. A satin robe folded tightly into a set-sized box arrives with sharp creases across the front. Most brands run two sizes: a shallow one for sets and a larger, slightly deeper one for robes and sleepwear, both in the same print." },
      { q: "Should lingerie boxes be printed on the inside or the outside?", a: "For this category the inside often matters more. A quiet outer with your logo and a printed or lined interior reads as more considered than a busy outside and plain brown inside. It also helps when the box ships to a home address, since the outer gives little away. Inside print does add a printing pass, so check it at quoting." },
      { q: "Do lingerie boxes need a ribbon or sticker closure?", a: "A ribbon tie or a printed seal on the tissue gives the customer a moment of opening, which is part of what lingerie buyers expect. A ribbon around the outside also holds a lift-off lid shut in a bag. For shipping, a sticker on the tissue inside is more practical, since a ribbon outside gets crushed in transit." },
      { q: "How deep should lingerie boxes be for padded and push-up bras?", a: "Measure the bra lying flat with the cups facing up, from the table to the top of the tallest cup, and add a little clearance plus the tissue. Padded and push-up styles are noticeably deeper than unlined or bralette styles. If your range includes both, size the box for the padded style and fill the space for bralettes with extra tissue." },
      { q: "Can lingerie boxes be shipped straight to a gift recipient?", a: "They can, but a printed lingerie box on its own will pick up scuffs in the parcel network and tells anyone handling it what is inside. A plain outer carton or mailer around the presentation box protects the finish and keeps the gift private. The customer then opens a clean box rather than one marked by a sorting belt." },
    ],
    guide: [
      {
        h: "How each piece should lie in the box",
        body: [
          "Lingerie covers very different shapes, from a molded bra that must not be squashed to a slip that wants room to lie in loose folds. The box only works when it is sized to the most demanding item it will hold.",
          "Here is how we usually think about each piece when sizing a range.",
        ],
        table: {
          head: ["Item", "How to lay it", "What sets the box"],
          rows: [
            ["Molded or padded bra", "Flat, cups facing up, tissue inside each cup", "Cup height sets the depth"],
            ["Bralette or soft-cup bra", "Folded once across the band", "Footprint more than depth"],
            ["Bra and brief set", "Side by side with tissue between", "Width of the two items together"],
            ["Slip or chemise", "Two or three loose folds lengthwise", "Long footprint, shallow depth"],
            ["Robe or kimono", "Folded around the belt, collar on top", "Largest footprint in the range"],
            ["Bodysuit", "Snaps closed, folded at the waist", "Similar to a set, a little deeper"],
          ],
        },
      },
      {
        h: "The inside of the box is where this category is won",
        body: [
          "Buyers spend most of their time on the outer design and then use board that is raw on the inside. With lingerie, the customer handles the garment straight out of the box, so the surface it rested on and the way it was wrapped make the first impression.",
          "Check the points below before you approve a sample.",
        ],
        list: { items: [
          "Interior face coated, printed and laminated, or lined, rather than raw board",
          "No sharp die-cut edges where fabric rests",
          "Full tissue wrap so lace never touches board",
          "Hooks and snaps fastened before packing",
          "Fragrance kept on a separate card, not on the garment",
          "Closure that can be opened without tearing the box",
        ] },
        link: { before: "To understand what coated and uncoated board actually feel like, the notes on ", text: "comparing paperboard grades and coatings", href: "/resources/packaging-material-guide/", after: " explain the surface differences that matter for delicate fabric." },
      },
      {
        h: "Packing sequence for a lingerie order",
        body: [
          "A consistent sequence matters more here than in most apparel, because the garment is light and slips around easily. Write it down for your packers and keep tissue cut to size at the bench.",
        ],
        list: { ordered: true, items: [
          "Lay a sheet of tissue in the box with its edges overhanging on all sides.",
          "Fasten hooks and snaps and place a small pad of tissue inside each molded cup.",
          "Set the bra flat with the cups up, then place the brief beside it with tissue between.",
          "Add the card or note on top of the tissue fold, not against the fabric.",
          "Fold the tissue over and close it with a seal sticker.",
          "Fit the lid, then place the box in a plain outer if it is going by parcel.",
        ] },
        link: { before: "For everyday basics sold in multipacks, ", text: "smaller boxes for everyday underwear packs", href: "/underwear-boxes/", after: " suit the volume better than a presentation box built for sets." },
      },
    ],
  },
  'scarf-boxes': {
    asks: [
      { q: "Is it better to fold or roll a silk scarf for scarf boxes?", a: "For a printed silk square, fold it loosely so the best part of the design sits on top when the lid comes off. Rolling works well for long, narrow silk scarves and avoids fold lines entirely, but it hides the print. Most brands fold squares and roll skinny scarves, then size the box to whichever they sell most." },
      { q: "How do I stop fringes tangling inside scarf boxes?", a: "Comb the fringe straight before folding and fold the scarf so both fringed ends lie together on top, laid flat in one direction. A strip of tissue over the fringe holds it in place. Fringes tangle when they are folded into the middle of the scarf and then shift, so keep them on the outside of the fold." },
      { q: "Do wool winter scarves need deeper scarf boxes than silk ones?", a: "Yes. A chunky knit or a heavy wool scarf has real bulk even when folded loosely, while silk folds almost flat. Packing a knit into a shallow silk box squashes it and flattens the texture that customers are paying for. If you sell both, keep one footprint and run two depths." },
      { q: "Can scarf boxes have a window showing the print?", a: "Yes, and for printed silk it is a strong choice because buyers choose scarves almost entirely on pattern. Fold the scarf so the most recognizable part of the design sits under the window. Keep the window film from resting on the silk, or the slight pressure over weeks leaves a faint mark on the sheen." },
      { q: "Which scarf boxes suit a large silk square compared with a long oblong scarf?", a: "A square folds neatly into quarters and suits a square, shallow box. A long oblong scarf, pashmina or stole folds into a long rectangle, so a long, narrow box keeps the folds loose. Forcing an oblong scarf into a square box adds extra folds and every extra fold is another line in the fabric." },
      { q: "Will a light board feel too thin for scarf boxes at a high price point?", a: "Not if the box is well made. The scarf weighs almost nothing, so a heavy board adds cost without any protective benefit. What signals quality is the print, the finish and the tissue inside. A soft-touch laminate or a foil logo on a light board looks and feels more premium than a heavier board with a plain finish." },
      { q: "Can scarf boxes include a card showing ways to tie the scarf?", a: "They can, and it is a useful addition for silk squares, which many buyers are unsure how to wear. Place the card on top of the tissue so it is the first thing seen, not under the scarf where it can press a line into the silk. You can also print the tying ideas inside the lid, which saves the separate card." },
      { q: "Should scarf boxes be lid-and-base or a slim tuck carton?", a: "A lid-and-base box suits gifting and stores, because the lift-off lid gives a reveal and the box is easy to reuse. A slim tuck carton is cheaper, flat-packs smaller and ships well, which suits online sales. Since scarves are so light, both work protectively, so the choice is about how and where the customer opens it." },
      { q: "Can a scarf and a matching accessory share one of the scarf boxes?", a: "Yes, for example a scarf with a pocket square, a hair tie or a brooch. Keep hard items such as brooches in a separate small pocket or envelope so the pin cannot snag the scarf. Lay the scarf first and the small accessory to one side, rather than on top where it presses into the folds." },
      { q: "Can boxed scarves go into a flat mailer without crushing?", a: "Usually, because a boxed scarf is light and the box itself carries the load. Use a padded or stiff mailer sized to the box, not one much bigger where the box can slide. The box corners take the knocks, and the scarf inside stays loose. Very large gift boxes are better in a carton outer." },
    ],
    guide: [
      {
        h: "Box shapes for common scarf types",
        body: [
          "Scarves vary hugely in bulk and shape, from a silk square that folds almost flat to a winter knit that springs back up. The guiding rule is the same for all: keep the folds loose and few. The box shape is what allows that.",
          "Start from the type you sell most and size the range around it.",
        ],
        table: {
          head: ["Scarf type", "Best fold", "Box shape"],
          rows: [
            ["Large printed silk square", "Folded into quarters, design on top", "Square and shallow"],
            ["Skinny or neck silk scarf", "Rolled loosely", "Small square or short narrow box"],
            ["Long silk oblong or stole", "Folded lengthwise into a long rectangle", "Long, narrow and shallow"],
            ["Pashmina or fine wool wrap", "Loose folds with tissue between layers", "Long box, a little more depth"],
            ["Chunky knit winter scarf", "Folded loosely, not pressed", "Deeper box on the same footprint"],
            ["Fringed scarf", "Folded with the fringes together on top", "Allow extra length for the fringe"],
          ],
        },
      },
      {
        h: "Folding a silk scarf for the box",
        body: [
          "This is the routine we suggest for a printed silk square, which is the most common scarf in gift boxes. It keeps the folds soft and puts the design where the customer sees it first.",
          "For long scarves, use the same idea: fewer folds, tissue between layers, the best part of the print on top.",
        ],
        list: { ordered: true, items: [
          "Lay a full sheet of tissue in the box with the ends overhanging.",
          "Fold the scarf in half without pressing the fold, then in half again.",
          "Slip a piece of tissue between the layers so silk does not rest directly on silk.",
          "Turn the folded scarf so the strongest part of the design faces up.",
          "Lay it in the box, wrap the tissue over and close with a single sticker.",
          "Place any card on top of the tissue, then fit the lid.",
        ] },
        link: { before: "If your scarf boxes carry the same full-color patterns as the scarves, the comparison of ", text: "digital and offset printing for packaging", href: "/blog/digital-printing-vs-offset-printing-for-packaging/", after: " helps you choose a route for short seasonal designs." },
      },
      {
        h: "What we need from you to size a scarf box",
        body: [
          "Because scarves compress so easily, a scarf measured lying flat on a table gives a misleading number. We need the scarf folded the way you will pack it, with the tissue in place, and not pressed down.",
        ],
        list: { items: [
          "Unfolded size of each scarf style you plan to box",
          "The fold you will use and the folded width, length and loose height",
          "Fabric: silk, cotton, fine wool, cashmere or knit",
          "Whether the box should have a window over the print",
          "Lid-and-base or tuck carton",
          "Any card, accessory or pouch that goes in with the scarf",
        ] },
      },
    ],
  },
  'shirt-boxes': {
    asks: [
      { q: "Do shirts packed in shirt boxes still need pins and clips?", a: "Not usually. Pins were used to hold a factory fold, but they leave small holes in fine cotton and customers resent picking them out. A backing board, a collar band and a sheet of tissue hold the fold just as well in a box that fits. If you do use pins, keep them in the side seams and keep the count low." },
      { q: "What does a backing board do inside shirt boxes?", a: "It is a flat card the shirt is folded around, so the body keeps a crisp, flat shape and the sleeves have something to fold against. It also stiffens the shirt as a unit, which stops it bending inside the box when the customer lifts it out. It is a cheap part and is often printed with care or size details." },
      { q: "Can shirt boxes take a shirt and a tie together?", a: "Yes. A shirt and tie set is one of the most common gift boxes in formalwear. Lay the tie diagonally across the chest, or tucked under the collar so it shows above the top button, and keep the box a little deeper so the knot area of the tie does not press into the collar. A window then shows both together." },
      { q: "Do French cuff shirts fit the same shirt boxes as button cuffs?", a: "They fit the same footprint, but the folded cuff is thicker, so the sleeve area of the fold gets bulkier. If you include cufflinks, give them a small pocket or card at one corner so they do not press into the fabric. A loose cufflink sliding around a box is a common source of small marks on the shirt front." },
      { q: "Can slim-fit and regular shirts share the same shirt boxes?", a: "Yes, if your packers fold both to the same width using one folding board. The fit difference disappears in the fold, because the extra body fabric of a regular shirt tucks behind the board. Where it can show is in height, so check a large regular-fit shirt in the box sample as well as a small slim fit." },
      { q: "Are shirt boxes worth using for polo shirts and casual shirts?", a: "For gifting and premium casual lines, yes. A polo has a soft collar that is easier to keep in shape than a dress collar, so a shallower box often works. For everyday casual shirts shipped online, a flat mailer is usually enough. The box earns its place when the shirt is handed over or given as a present." },
      { q: "How should collar size and sleeve length be marked on shirt boxes?", a: "Put them on an end panel or a small printed field near the front edge, because shirt boxes are stacked on shelves and in stockrooms. For dress shirts, show collar size and sleeve length together, since staff search by both. One box design with a size field and a sticker keeps print runs simple across many sizes." },
      { q: "Should shirts go in a clear bag inside shirt boxes?", a: "For shipping, a clear bag keeps the shirt clean if the box is opened at a sorting depot or gets damp. For a box sold in store with a window, the bag often adds glare and hides the fabric. Many brands bag shirts for online orders and use tissue alone for retail boxes, with the same box for both." },
      { q: "Can shirt boxes ship on their own as a parcel?", a: "A 16pt folding carton will usually get there, but the corners and window take knocks and arrive dented. Since a shirt box is mostly presentation packaging, put it inside a plain mailer for direct orders. The shirt inside is rarely at risk. It is the look of the box that suffers on its own." },
      { q: "How do I stop a crease across the chest of a shirt in shirt boxes?", a: "Place the horizontal fold low, below the second or third button from the bottom, so it sits where the shirt is tucked in. Folding across the middle puts a line straight across the chest, which shows when the shirt is worn. A box sized for a slightly longer fold lets you move that line down." },
    ],
    guide: [
      {
        h: "Different shirts, slightly different boxes",
        body: [
          "A folded dress shirt is commonly around 13 by 9 by 2 inches, and many shirt boxes start from there. What changes the box is the collar, the cuffs, and what else goes in with the shirt.",
          "This is how the main shirt types usually work out.",
        ],
        table: {
          head: ["Shirt", "Fold and support", "Box consideration"],
          rows: [
            ["Dress shirt with stiff collar", "Backing board, collar band, low body fold", "Depth must clear the collar"],
            ["Button-down collar shirt", "Collar buttoned, tissue under the points", "Similar depth, collar points stay neat"],
            ["French cuff shirt", "Cuffs folded flat, cufflinks in a corner pocket", "Extra bulk in the sleeve area"],
            ["Polo shirt", "Soft collar laid flat, light board", "Often shallower than a dress shirt"],
            ["Linen or casual shirt", "Looser fold, tissue between layers", "Linen creases easily, keep the fit generous"],
            ["Shirt and tie set", "Tie under the collar or across the chest", "Slightly deeper box for the tie knot area"],
          ],
        },
      },
      {
        h: "Folding a dress shirt for the box",
        body: [
          "Most shirt complaints come from a fold that does not match the box. Use one folding board for every shirt that shares a box size, and fold the same way every time. The list below is a common sequence that keeps the collar and chest clean.",
        ],
        list: { ordered: true, items: [
          "Button the shirt fully, including the collar button, and lay it face down.",
          "Place the backing board on the back, just below the collar.",
          "Fold each side and sleeve over the board, laying the sleeves straight down the back.",
          "Fold the tail up low so the fold line sits below the waist, not across the chest.",
          "Turn the shirt over and fit a collar band or support inside the collar.",
          "Lay it on tissue in the box, wrap and close, then check the collar clears the lid.",
        ] },
        link: { before: "Many formalwear brands pair this with ", text: "tie boxes in a matching print", href: "/tie-boxes/", after: ", so a shirt and tie bought together look like one range on the counter." },
      },
      {
        h: "Specification points buyers miss",
        body: [
          "Shirt boxes look simple, which is why small details get left out of the brief. These are the ones we most often have to go back and ask about.",
          "Answer them up front and the first sample usually needs no changes.",
        ],
        list: { items: [
          "Collar height with a support fitted, not the shirt lying flat",
          "Whether a window is wanted and how large",
          "Lid-and-base, tuck end or sleeve-and-tray style",
          "Printed backing boards, or plain ones supplied separately",
          "Where size information is printed, and whether a sticker field is needed",
          "Whether the box is sold in store, shipped, or both",
        ] },
        link: { before: "If your shirts go into department or specialty stores, read up on ", text: "what retailers expect from shelf packaging", href: "/blog/retail-ready-packaging-requirements-for-store-shelves/", after: " before fixing the panel layout." },
      },
    ],
  },
  'shoe-boxes': {
    asks: [
      { q: "Do boots need different shoe boxes from shoes?", a: "Yes. Ankle boots fit a deeper version of a standard shoe box, but tall boots need a much longer box, and the shafts need support so they do not fold over and crease at the ankle. A boot shaper or a rolled card inside each shaft keeps them upright. Plan boot boxes as their own size rather than stretching the shoe box." },
      { q: "Should shoes go heel to toe in shoe boxes?", a: "For most styles, yes. One shoe facing each way lets the pair nest together and keeps the box narrower. Heels are the exception: placing them side by side, heel to heel, keeps the stiletto points apart from the uppers of the other shoe. Whatever you choose, fold tissue between the pair so the shoes do not rub." },
      { q: "Why do sneaker buyers care so much about the condition of shoe boxes?", a: "Many sneaker buyers keep the box for display or storage, and collectors treat the box as part of the product's value if they resell. A crushed or torn box can turn a delivery into a complaint even when the shoes are perfect. That is why sneaker brands nearly always ship the shoe box inside a separate outer." },
      { q: "What should go inside shoes before they go into shoe boxes?", a: "Stuff the toes with tissue or crumpled paper, or fit a card or plastic shaper, so the toe box keeps its shape and the leather does not crease. Dress shoes benefit most. Avoid newspaper, since the ink can transfer onto light linings. Keep stuffing out of sight once the lid is off, so the shoe looks finished." },
      { q: "Can stiletto heels damage shoe boxes or tissue?", a: "They can poke through thin tissue and dig into the box floor if the shoes shift. Small heel caps or a fold of tissue around each heel tip stop that, and also protect the satin or leather of the other shoe. A shallow insert with two cradles for the heels is worth it on high-end heels." },
      { q: "Are lid-and-base, hinged lid or drawer shoe boxes better?", a: "Lid-and-base is the familiar style and stacks well in stockrooms. A one-piece box with an attached hinged lid cannot lose its lid and suits brands that ship a lot. A drawer-style box that slides out of a sleeve feels more premium and suits collectors, but it costs more to make. Pick based on how the box is stored and opened." },
      { q: "How should width and half sizes appear on shoe boxes?", a: "On the end panel, in type large enough to read from a stack. Show the size, the width if you offer more than one, and the color or style name. Half sizes are where mistakes happen in a stockroom, so give the half a clear format such as 9.5 rather than a small fraction. A sticker field works if one box covers many sizes." },
      { q: "Can shoe boxes include a dust bag for the pair?", a: "Yes. Premium footwear is often shipped with a cloth bag for each shoe or one for the pair. Bagged shoes take more room, so measure them bagged before the box is sized. Bags also do some of the work tissue does, so you can reduce tissue, but keep a layer between the pair to stop the shoes rubbing." },
      { q: "Should shoe boxes be designed with customer returns in mind?", a: "In footwear, yes, because sizing returns are common and many retailers ask for shoes back in their box. A box that opens without tearing and closes neatly again comes back in better condition. Avoid taping the lid to the base. If you add a returns note, print it inside the lid so it is seen at unpacking." },
      { q: "Do children's shoes need a different approach to shoe boxes?", a: "Children's shoes are small, so the box is small and light, and 18pt board is often more than enough. The bigger concern is that children's sizes change fast, and parents order several sizes and return the rest. Clear size printing on the end and a box that survives being opened twice matter more here than heavy board." },
    ],
    guide: [
      {
        h: "Which box suits which footwear",
        body: [
          "The last a shoe is made on changes its shape more than the size does, so two styles in the same size can need different boxes. Measure each style with its tissue and stuffing in place.",
          "These are the main footwear groups and how their boxes usually differ.",
        ],
        table: {
          head: ["Footwear", "Box style", "Packing detail"],
          rows: [
            ["Sneakers and trainers", "Lid-and-base or drawer, kept by many buyers", "Ship inside a plain outer so the box stays clean"],
            ["Leather dress shoes", "Lid-and-base with tissue", "Toe stuffing or shapers keep the vamp smooth"],
            ["Heels", "Wider box, pair laid heel to heel", "Heel caps or tissue around the heel tips"],
            ["Ankle boots", "Deeper version of a shoe box", "Shafts folded only if the leather allows it"],
            ["Tall boots", "Long boot box", "Shaper in each shaft to stop creasing at the ankle"],
            ["Sandals and slides", "Shallow box", "Straps laid flat with tissue between the pair"],
          ],
        },
      },
      {
        h: "What the end panel should carry",
        body: [
          "Shoe boxes spend their life stacked, in a stockroom, on a store shelf or in a customer's closet. The end panel is the only part anyone reads until the box is pulled out, so it carries the key information.",
        ],
        list: { items: [
          "Style or model name",
          "Size, with half sizes in a clear format",
          "Width, if you sell more than one",
          "Color name, since dark colors look alike in a dim stockroom",
          "Barcode, placed where your retailer's scanner expects it",
          "A blank or printed sticker field if one box covers several sizes",
        ] },
        link: { before: "If you are still choosing between a two-piece box and a drawer, the ", text: "overview of lid, tuck and drawer box styles", href: "/resources/box-style-guide/", after: " compares how each one is built and opened." },
      },
      {
        h: "Getting a pair ready to ship direct",
        body: [
          "Shipping shoes direct to a customer means two boxes: the printed shoe box, which the customer keeps, and a plain outer that takes the knocks. Skipping the outer to save a step is the most expensive mistake in this category.",
          "Size the outer to the shoe box with a small gap all round for padding, not much more.",
        ],
        list: { ordered: true, items: [
          "Stuff the toes or fit shapers, and cap any heels.",
          "Wrap each shoe in tissue or place it in its dust bag.",
          "Set the pair in the shoe box, heel to toe or heel to heel by style.",
          "Close the lid without taping it to the base.",
          "Place the shoe box in a plain outer with paper fill on any side that has a gap.",
          "Put the shipping label on the outer only, never on the shoe box itself.",
        ] },
        link: { before: "For brands that want a branded outer as well, ", text: "mailer boxes that work as shipping outers", href: "/mailer-boxes/", after: " can be printed on the inside and left quiet outside." },
      },
    ],
  },
  'sock-boxes': {
    asks: [
      { q: "How many pairs work best in sock boxes?", a: "Three and five are the counts we see most, with seven-pair sets for gift boxes built around the days of the week. The count sets the footprint, since pairs lie side by side, so decide it before you measure. A box sized for five and sold with three looks half empty and the pairs slide into the gap." },
      { q: "Should socks be rolled or folded flat in sock boxes?", a: "Folded flat shows the design, which is what sells patterned and novelty socks. Rolled pairs take less footprint and look neat in a grid, but you only see a small part of the pattern. Plain and performance socks often roll; patterned dress and gift socks are usually folded flat in a row so the customer sees each design." },
      { q: "What keeps pairs together in sock boxes without dividers?", a: "A paper band around each pair is the simplest answer. It holds the two socks together, carries the size and design name, and slides off easily. Cardboard header clips are another option for folded pairs. Without either, pairs separate in transit and the customer opens a box of loose singles, which looks like a packing error." },
      { q: "Do knee-high and ankle socks need different sock boxes?", a: "Usually. Ankle and no-show socks fold very small and fit a compact box. Crew socks need more length, and knee-high or compression socks need a longer box again or an extra fold. Putting ankle socks in a crew-length box leaves them rattling around, so plan one box per length group rather than one for the whole range." },
      { q: "Can sock boxes show every design through a window?", a: "Yes, with folded pairs laid in a row under a long window, or rolled pairs in a grid under a square one. Make sure each pair is held in place, otherwise one pair slides and covers the next. A window is the best way to sell a multipack of different patterns, because the customer can see they are not buying three of the same." },
      { q: "Do thick hiking or wool socks fit standard sock boxes?", a: "They need more depth. Cushioned hiking socks and chunky wool socks are much bulkier than dress socks, and pressing them flat into a shallow box squashes the cushioning, which is the feature buyers pay for. Measure a pair of your thickest socks folded as you will pack them, and size the depth to that." },
      { q: "Can sock boxes be used for a monthly sock subscription?", a: "They can. A slim box holding one to three pairs fits many mail slots and suits a subscription well. Since it ships on its own, use a box that closes securely, such as a tuck end with a locking tab, and consider printing a short message inside the lid that changes with each month's design." },
      { q: "How do I label each pair in mixed-size sock boxes?", a: "Put the size on the band or header around each pair, not only on the outer box. In a mixed multipack, folded socks look much the same and the buyer cannot tell which pair is which size. Print the design name on the band too, so the buyer can match pairs when they are separated in the wash." },
      { q: "Can sock boxes hang on a peg in a store?", a: "Yes, with a die-cut hang tab on the top panel. A sock multipack is light, so the tab does not need heavy board, but it should be part of the box rather than a separate header taped on. Ask your retailer whether they use pegs or shelves before adding the tab, because it changes the box height." },
      { q: "Are sock boxes a good choice for baby socks?", a: "For gifting, very much so. Baby socks are tiny and easily lost in a bag, and a small box with three or four pairs under a window makes an easy baby shower present. Hold each pair in a small band or on a card so they do not slide together into one corner of the box." },
    ],
    guide: [
      {
        h: "Box layouts for different sock types",
        body: [
          "The sock length and thickness decide the footprint and depth. The number of pairs decides how many columns or rows sit in the box. Start with those two, then choose how the pairs are separated.",
          "These are typical layouts we size for.",
        ],
        table: {
          head: ["Sock type", "How pairs sit", "Box notes"],
          rows: [
            ["Patterned dress and crew socks", "Folded flat in a row", "Long window shows every design"],
            ["Ankle and no-show socks", "Folded small or rolled", "Compact footprint, shallow depth"],
            ["Knee-high and compression", "Folded in thirds", "Longer box, check the folded length"],
            ["Hiking and cushioned wool", "Folded loosely", "Extra depth so cushioning is not crushed"],
            ["Baby and toddler socks", "Pairs on a card or in a band", "Small gift box, often with a window"],
            ["Seven-pair weekly sets", "Folded in a single row or two rows", "Each pair labeled with its day"],
          ],
        },
      },
      {
        h: "Ways to stop pairs separating",
        body: [
          "A multipack only works if each pair arrives as a pair. Loose socks in a box always come apart once it is moved. Pick one of these methods and use it on every pair, even when the box looks tightly packed.",
          "Bands and headers can also carry the size and design name, which saves a separate label.",
        ],
        list: { items: [
          "Paper band around each folded pair, printed with size and design",
          "Card header clip that holds the toe ends of a pair together",
          "Board divider insert with a slot for each pair",
          "Small tie or string loop for rolled pairs",
          "Tissue sheet between rows so pairs in one row do not slide into the next",
        ] },
        link: { before: "A paper band can also brand the outside of a plain box, and ", text: "printed sleeves and belly bands", href: "/custom-sleeves/", after: " are a low-cost way to change designs between seasons without reprinting the box underneath." },
      },
      {
        h: "Putting together a sock multipack",
        body: [
          "The sequence below assumes folded pairs under a window, which is the most common gift layout. For rolled pairs, set them in a grid and use a divider insert instead of tissue rows.",
        ],
        list: { ordered: true, items: [
          "Fold each pair to the same width so the row lines up under the window.",
          "Fit a band or header around each pair, size side facing up.",
          "If you use a divider insert, seat it in the box before adding the socks.",
          "Lay the pairs in order, with the strongest design in the center of the window.",
          "Check the pairs cannot slide by tilting the box gently.",
          "Close the box and add any hang tab or barcode label your retailer needs.",
        ] },
        link: { before: "If you are deciding between bands and a full divider, the article on ", text: "how inserts hold and present products", href: "/blog/how-packaging-inserts-protect-and-present-products/", after: " explains when a board insert is worth adding." },
      },
    ],
  },
  'sunglasses-boxes': {
    asks: [
      { q: "What if the sunglasses ship in a soft pouch instead of a hard case?", a: "Then the box size comes from the glasses in their pouch, folded, and the box has to do more of the protecting. A soft pouch does not stop a frame being bent. A shallow insert that holds the folded frame in place, or a slightly heavier board, is worth adding. Measure the pouched glasses at the thickest point, usually across the hinges." },
      { q: "How do I stop the case sliding inside sunglasses boxes?", a: "Size the box closely to the case and add a simple insert or a folded card wall if there is a gap. A hard case moving inside a box chips its own corners and dents the box from the inside. A tight fit with just enough room for the cloth and any leaflet keeps everything still." },
      { q: "Do wraparound sport glasses need larger sunglasses boxes?", a: "Usually, because their cases are larger and often a different shape, wider and more curved than a fashion frame case. Some sport cases are semi-rigid zip cases with a carabiner or belt clip. Measure the exact case for each sport model, including any clip, rather than assuming your fashion box will stretch to it." },
      { q: "Where does the cleaning cloth go in sunglasses boxes?", a: "Inside the case with the glasses is most common, folded under the frame. If the case is tight, lay the cloth flat beneath the case in the box instead. Either way, account for it when sizing. A thick microfiber cloth folded twice adds noticeable height, and buyers forget it until the first box will not close." },
      { q: "Can sunglasses boxes carry lens information such as polarization?", a: "Yes, and many buyers expect it on the box. Print exactly what your frame supplier states for the lens, for example the lens category or that it is polarized, and keep copies of the supplier's data. We print what you supply, so the claim has to come from your own product documentation, not from the box design." },
      { q: "Should sunglasses boxes open from the end or the top?", a: "An end-opening tuck carton suits shelves and drawers, since the case slides out without lifting the box. A top-opening lid-and-base or a magnetic flap box suits presentation and gifting, where the customer lifts the lid to see the case. Many optical shops store boxes end-on, which favors the tuck end." },
      { q: "Can one size of sunglasses boxes fit several frame styles?", a: "Yes, if every frame ships in the same case. That is the main reason to standardize on one case across a range, because one box size then covers the lot. If you use two case sizes, run two box sizes with the same print, and mark the model on the end so the right box is used." },
      { q: "Do sunglasses boxes need to be rigid for premium eyewear?", a: "Not for protection, since the case already protects the frame. Rigid boxes are chosen for how they feel when opened and because many buyers keep them. A heavy folding carton with a soft-touch finish and foil logo can come close for much less. Use rigid where the frame price and brand justify a box the customer keeps." },
      { q: "How should model and color codes appear on sunglasses boxes?", a: "On a narrow end panel, since eyewear boxes are stacked on shelves and in drawers. Show model name or number, frame color and lens color, which are the three things staff use to find a frame. A blank field with a sticker lets one printed box cover a whole collection." },
      { q: "Can sunglasses boxes hold a spare lens set or an accessory?", a: "They can, with a small compartment beside the case. Spare lenses need their own soft pocket or card holder so they do not scratch, and accessories like straps or nose pads go in a small envelope. Give us their sizes at quoting so the insert is laid out around the case and the extras." },
    ],
    guide: [
      {
        h: "Measure the case you actually ship",
        body: [
          "The box is built around whatever the glasses travel in. That might be a hard clamshell, a soft pouch, a zip sport case or a folding case. Each one gives a very different box.",
          "Measure the exact case with the glasses and cloth inside it, closed.",
        ],
        table: {
          head: ["What the glasses ship in", "What to measure", "Box note"],
          rows: [
            ["Hard clamshell case", "Length, width and height of the closed case", "Close fit, small room for a leaflet"],
            ["Soft pouch", "Folded frame in the pouch, at the hinges", "Box or insert does the protecting"],
            ["Zip sport case", "Case including any clip or loop", "Larger, often deeper box"],
            ["Folding or flat case", "Case folded flat with glasses inside", "Slim box, suits mail delivery"],
            ["Case plus spare lenses", "Case and lens holder side by side", "Insert with two compartments"],
          ],
        },
      },
      {
        h: "Steps to specify a sunglasses box",
        body: [
          "This sequence keeps the most common mistake, sizing to the frame instead of the case, out of the order. It also makes sure the extras are counted before the dieline is drawn.",
        ],
        list: { ordered: true, items: [
          "Choose the case for the range and confirm it will not change during the run.",
          "Close the case with glasses and cloth inside and measure length, width and height.",
          "List every extra that goes in the box: leaflet, warranty card, spare lenses or strap.",
          "Decide end-opening or top-opening, based on how stores and buyers will handle it.",
          "Send the case measurements and extras list and request the dieline.",
          "Order a plain sample and test it with a real case before you approve print.",
        ] },
        link: { before: "Once the dieline comes back, the notes on ", text: "setting artwork on the supplied dieline", href: "/resources/dieline-and-artwork-guide/", after: " cover bleed, safe areas and the checks prepress will run." },
      },
      {
        h: "What usually goes in the box with the case",
        body: [
          "A sunglasses box often holds more than the case, and every extra item changes the internal size slightly. These are the items we see most often in eyewear packaging.",
          "If you are not sure yet, size for the full set. A little tissue fills an empty space more neatly than a box that will not close.",
        ],
        list: { items: [
          "The case, with glasses and a cleaning cloth inside",
          "A warranty or authenticity card",
          "A small leaflet on lens care",
          "Spare lenses in a soft holder, for sport and interchangeable models",
          "A neck strap or cord in a small envelope",
        ] },
        link: { before: "Eyewear brands that also sell leather accessories often add ", text: "belt boxes for a coordinated accessory range", href: "/belt-boxes/", after: " so both sit together on the counter." },
      },
    ],
  },
  'tie-boxes': {
    asks: [
      { q: "How should a tie be rolled for tie boxes so the blade stays smooth?", a: "Start at the narrow tail and roll toward the wide blade, with the back seam on the inside, so the wide end finishes on the outside of the roll with the pattern showing. Roll loosely, around two fingers rather than tight on itself. A tight roll can leave a slight curl in a silk tie, while a loose one relaxes flat within minutes of being unrolled." },
      { q: "Do bow ties need their own tie boxes?", a: "Yes, they need a much smaller and squarer box. A pre-tied bow tie sits flat with the bow showing and the neck band folded behind it. A self-tie bow tie can be laid flat in a long, slim box or rolled like a small necktie. Many brands use a small square box with a window for pre-tied styles and keep the self-tie ones in a slim box." },
      { q: "Can tie boxes hold a tie together with a matching pocket square?", a: "They can, and it is a popular gift. A rolled tie sits on one side and the pocket square, folded to show its pattern or a pointed edge, sits beside it. A divider or a simple insert keeps the two apart so the tie roll does not loosen across the square. Size the box for both items with tissue, not just the tie." },
      { q: "Do knitted ties behave differently in tie boxes than silk ties?", a: "Yes. Knit ties are thicker and springy, so a roll is bulkier and wants a slightly larger box. They also stretch if they are hung or pulled, and some knits relax into a gentle wave after a tight roll. Lay knit ties flat in a long box or roll them very loosely, and do not compress them under a lid." },
      { q: "Will extra-long ties fit standard tie boxes?", a: "Rolled, an extra-long tie adds a turn or two to the roll, so the box needs a bit more width and depth. Laid flat in a long box, it may not fit the length at all and would need an extra fold, which is what you are trying to avoid. If you sell both lengths, size the box for the long version and fill the difference with tissue." },
      { q: "Can tie boxes include a tie clip or tie bar?", a: "Yes, in a small slot or a card mount beside the tie. Do not clip the bar onto the tie in the box. The spring tension over weeks can leave a mark on silk, and a metal edge pressing on the blade can mark it too. A dedicated slot also shows the clip properly, which matters if it is part of a gift set." },
      { q: "Can tie boxes be made as matching sets for a wedding party?", a: "Yes. Wedding party sets usually mean several identical ties in individual boxes, often with a name or role printed or added on a sticker. Use one printed design with a blank field for the name, so the run stays simple. A small window or a lift-off lid lets each person see the tie before the day." },
      { q: "How do I keep a rolled tie from unrolling inside tie boxes?", a: "Size the box closely to the roll diameter, or add a simple insert with a round cradle that holds the roll. A rolled tie in a box that is too wide slowly unwinds as it is moved, and arrives half-rolled with the blade bent across. A thin paper band around the roll also helps and can carry your brand." },
      { q: "Are tie boxes useful for storing ties at home?", a: "Many buyers keep good ties in their boxes, especially silk ties worn only for special occasions. A sturdy lid and a design that is not covered in sales messages make that more likely. If you want the box to be kept, consider a plain lid with a foil or embossed logo rather than a busy print." },
      { q: "Do skinny ties need a smaller version of tie boxes?", a: "Rolled, a skinny tie makes a smaller roll, so it rattles in a box sized for a standard width tie. Either size a smaller box for skinny ties or add an insert that holds the smaller roll. Laid flat, they fit a slim, narrow box neatly, which suits shop displays where several ties sit side by side." },
    ],
    guide: [
      {
        h: "Box shapes for the ties you sell",
        body: [
          "Tie ranges usually mix widths, materials and styles, and each one rolls or lies a little differently. Sort your range by how each tie should sit in its box before you choose sizes.",
          "Here is how the common styles usually fit.",
        ],
        table: {
          head: ["Tie style", "How it sits", "Box shape"],
          rows: [
            ["Standard silk necktie", "Rolled loosely, wide end on the outside", "Small square box, often with a window"],
            ["Skinny tie", "Rolled, or laid flat for display", "Smaller square, or slim narrow box"],
            ["Knitted tie", "Laid flat or very loosely rolled", "Long box or larger square"],
            ["Pre-tied bow tie", "Flat, bow facing up", "Small square box with a window"],
            ["Tie and pocket square set", "Rolled tie beside folded square", "Wider box with a divider"],
          ],
        },
      },
      {
        h: "How to prepare a silk tie for the box",
        body: [
          "Most tie complaints are creases across the blade, and the cause is almost always how the tie was handled before boxing, not the box itself. These steps avoid it.",
        ],
        list: { ordered: true, items: [
          "Lay the tie flat, back facing up, and smooth out any kinks by hand.",
          "Start rolling from the narrow tail, loosely, toward the wide blade.",
          "Finish with the wide end on the outside so the pattern faces out.",
          "Slip a thin paper band around the roll or set it straight into the insert cradle.",
          "Place the roll in the box with the tip of the blade facing the window or the front.",
          "Close the lid and check it does not press the roll flat.",
        ] },
        link: { before: "A tie is often bought with a shirt, and ", text: "shirt boxes sized for a folded dress shirt", href: "/shirt-boxes/", after: " can carry the same design so the pair is sold together." },
      },
      {
        h: "Getting the window and print right",
        body: [
          "Since tie buying is mostly visual, the window and the print do a lot of the selling. Small details decide whether the pattern looks rich or dull through the film.",
          "Check these points on the printed proof and again on the sample.",
        ],
        list: { items: [
          "Window placed over the blade tip, where the pattern is clearest",
          "Film held clear of the silk so it does not rub",
          "Box color chosen to work with a wide range of tie patterns",
          "Logo placed away from the window, not competing with the tie",
          "Style or color name on the end panel for shop staff",
        ] },
        link: { before: "If you print short runs for new collections, the guide ", text: "comparing digital, offset and flexo printing", href: "/resources/printing-methods-guide/", after: " shows where each method makes sense." },
      },
    ],
  },
  'underwear-boxes': {
    asks: [
      { q: "How should boxer briefs be folded so the waistband shows in underwear boxes?", a: "Fold each pair so the branded waistband runs along the top edge and lies on top of the stack. In a multipack, stagger the pairs slightly so each waistband shows a little. For many underwear brands the woven waistband is the main branding, so the fold matters as much as the box print." },
      { q: "Can underwear boxes carry a seal showing the pack has not been opened?", a: "Yes, a printed seal sticker across the opening or a tear strip shows clearly whether the pack has been opened. That matters in this category, since many buyers and stores want proof that underwear is unworn. Put your logo on the seal and it does double duty as branding." },
      { q: "Do boxers and briefs need different underwear boxes?", a: "Usually. Loose woven boxers are bulkier and fold into a larger, flatter shape. Briefs and trunks fold small and neat. Packing boxers into a brief-sized box squashes them, and briefs in a boxer-sized box slide around. If you sell both, use one footprint with two depths, or two sizes with matching print." },
      { q: "Should underwear boxes have a window?", a: "For retail shelves, a window showing the fabric and waistband helps buyers who cannot open the pack. For online sales, skip it: the box ships to homes and a window shows the contents to anyone handling the parcel. Many brands run a windowed version for stores and a plain version for direct orders from the same artwork." },
      { q: "Can the plain outer around underwear boxes still carry our brand?", a: "It can carry a small, neutral mark such as a logo or wordmark that does not describe the product. Many buyers are happy with that, as long as the outer does not show what is inside. Keep the return address and sender name equally neutral, because that is often the first thing read on a doorstep." },
      { q: "Can underwear boxes hold a single pair as well as multipacks?", a: "Yes. A single-pair box is small and shallow and suits premium lines and gift sets. Multipacks of three or five need a larger footprint, with the pairs laid in a stack. If you sell both, keep the print the same and change only the size, so the range still looks consistent on a shelf." },
      { q: "Where should the size chart go on underwear boxes?", a: "On the back panel, where a buyer turns the box over in store. Show the size on the front as well, clearly, and on one end panel for stacked stock. Customers cannot try underwear on or open the pack, so the size chart on the box is often what decides the purchase." },
      { q: "Are underwear boxes suitable for subscription deliveries?", a: "They are, and discretion matters even more here, because the parcel arrives on a schedule and may be opened by someone else in the house. A plain outer or an opaque mailer around a printed box works well. Inside, a short printed note or a changing design keeps each delivery interesting." },
      { q: "Can one underwear boxes design cover men's and women's lines?", a: "The structure can, if the folded sizes are similar, but the print usually differs. A shared footprint with two artwork versions keeps the dieline and packing the same. Many brands also run a different size for women's sets that include a bra, since a bra needs more depth than folded briefs." },
      { q: "How do I keep pairs neat in multipack underwear boxes?", a: "Fold every pair to the same size using a folding board, and stack them with a sheet of tissue between each. A tight but not crushed fit stops the stack from shifting. A thin paper band around the stack keeps it together when the customer lifts it out, so the pairs do not fall apart on opening." },
    ],
    guide: [
      {
        h: "Outside and inside, by sales channel",
        body: [
          "Underwear packaging has two audiences. In a store, the box is read by the buyer, who wants information. At home, the parcel is often received by someone else first. The right balance between presentation and discretion depends on where the box goes.",
          "Most brands need at least two of these setups.",
        ],
        table: {
          head: ["Channel", "Outside", "Inside"],
          rows: [
            ["Retail shelf", "Full print, window, size chart, barcode", "Tissue and neat folds"],
            ["Direct online order", "Plain outer or opaque mailer, neutral sender", "Printed box with full branding"],
            ["Subscription", "Plain outer, same every month", "Box print or note that changes"],
            ["Gift set", "Printed box, often inside a gift bag", "Tissue wrap and a seal sticker"],
            ["Wholesale to stores", "Printed box in a plain shipping case", "Multipack ready for the shelf"],
          ],
        },
      },
      {
        h: "What a retail multipack box should show",
        body: [
          "On a shelf, the buyer cannot open the box, so everything they need to decide must be printed on it. Leave any of these out and staff end up opening packs to answer questions.",
        ],
        list: { items: [
          "Size on the front and on one end panel",
          "Number of pairs and the style, such as brief, trunk or boxer",
          "Fabric content as stated by your supplier",
          "Size chart on the back panel",
          "Barcode where your retailer's scanner expects it",
          "A seal or tear strip that shows the pack is unopened",
        ] },
        link: { before: "If your range also includes socks sold in sets, ", text: "sock boxes built for paired multipacks", href: "/sock-boxes/", after: " can share the same artwork style on the shelf." },
      },
      {
        h: "Packing a multipack for direct delivery",
        body: [
          "For online orders, the job is to keep the presentation for the buyer and show nothing to anyone else. This sequence does both.",
          "Write it down for your packers, since one printed box sent without an outer is enough to cause a complaint.",
        ],
        list: { ordered: true, items: [
          "Fold each pair to the same size with the waistband along the top.",
          "Stack the pairs with tissue between them and a band around the stack.",
          "Place the stack in the printed box and apply the seal across the opening.",
          "Put the box inside a plain carton or an opaque mailer.",
          "Use a neutral sender name on the shipping label.",
          "Check that nothing on the outer describes the contents before it leaves.",
        ] },
        link: { before: "For a lighter outer, ", text: "opaque black poly mailers", href: "/black-poly-mailers/", after: " hide the contents completely and suit small multipacks." },
      },
    ],
  },
}
