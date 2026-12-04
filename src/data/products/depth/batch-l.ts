import type { DepthMap } from './index'

export const depthL: DepthMap = {
  'makeup-boxes': {
    asks: [
      { q: "How do I plan the cavity layout for makeup boxes that hold a full kit?", a: "Put every real item on a sheet of paper in the order you want the customer to meet them, with the hero product in the middle or top left. Leave a finger gap beside anything that has to be lifted out. Trace round the group, photograph it with a ruler in shot and send that with the item list. The outer size comes from that tracing, not the other way round." },
      { q: "Should makeup boxes for a set be rigid or a heavy folding carton?", a: "Go rigid when the set is a gift, sells at a higher price, or will be kept afterwards as storage. A heavy folding carton with a fitted insert suits starter kits, sample trios and anything sold in larger volume where shelf space and freight matter more than the keep-it feeling. Both need the insert; the outer only changes how the set feels in the hand." },
      { q: "What insert material works best in makeup boxes with mixed items?", a: "Board inserts suit flat items like palettes and compacts and print well if the insert is on show. Foam holds odd shapes such as brushes and glass bottles more firmly but looks less refined unless it is flocked or covered. Molded pulp is the natural-looking choice. Many kits mix them: a board top layer the customer sees and a firmer base underneath." },
      { q: "How do I stop a compact mirror cracking inside makeup boxes?", a: "Stop it moving and keep it off the lid. A cavity that grips the compact edge to edge, with the mirror side facing down into the insert, means a knock on the lid presses on the case rather than the glass. If the compact sits loose in a pocket sized for something bigger, it will shift on every drop, and mirrors are usually the first thing to fail." },
      { q: "Can makeup boxes hold a brush that is longer than the other items?", a: "Yes, but the brush usually sets the length of the whole box, so decide early whether it runs along the top edge or diagonally. A long brush in a short channel gets bent bristles. Give the bristle end its own clear space at the end of the channel and grip the handle, not the head, so the shape survives transit." },
      { q: "Can one design of makeup boxes take different product combinations?", a: "Only if the cavities are planned for it. Some brands use the same outer with two or three insert versions, one per kit, so the printed box stays common and only the insert changes. That works when every item in every version fits inside the same outer footprint. Swapping in a taller lipstick or a deeper palette later rarely fits an insert cut for the original line-up." },
      { q: "Do makeup boxes for a gift set need a sleeve or a band to stay closed?", a: "A two-piece rigid lid with a snug fit stays on by friction, but a loose lid slides off when someone lifts the box by its top. A printed sleeve holds it shut, carries the set name and gives you a place for shade details without printing them on the lid. A hinged lid with a closure avoids the problem altogether." },
      { q: "How should makeup boxes be packed for shipping to customers?", a: "Put them inside a plain shipping carton with a little void fill around the set. A rigid set box is built to look good, not to take the beating of a parcel network, and corners crush easily. Shipping the printed box naked through a courier is how lids arrive dented and inserts end up loose." },
      { q: "What should the outside of makeup boxes say if the set is sealed?", a: "Enough for someone to buy it without opening it: what is inside, the shade names, the size of each item and the usual ingredient and warning text for each product. A small line drawing or photo of the opened layout on the back panel helps a lot. Customers like to see the contents before they commit to a set." },
      { q: "Can makeup boxes be designed to be kept and reused?", a: "Many sets are, and it is worth planning for. A rigid box with a hinged or two-piece lid gets kept as a vanity case far more often than a folding carton. If the insert lifts out, the empty tray becomes storage, so say whether you want it glued in or removable before the insert is cut." },
    ],
    guide: [
      {
        h: "Start with the kit on a table, not with a box size",
        body: [
          "A makeup set is a small arrangement problem before it is a printing job. The palette, the brush, the lip product and the mini mascara all have different heights, and the deepest item decides how deep the whole box has to be. Shallow items then need a raised floor in the insert so they sit level, otherwise they look lost at the bottom of a deep pocket.",
          "Work through it in this order and you will avoid the most common reprint, which is an insert that does not quite fit the second batch of products.",
        ],
        list: { ordered: true, items: [
          "Collect one production sample of every item, not the prototypes, since caps and cases change between versions.",
          "Arrange them the way the customer should see them, then measure the footprint and the tallest item including its cap.",
          "Decide which items must lift out easily and add a finger notch or ribbon pull beside each one.",
          "Choose the outer structure from the table below and confirm the insert material.",
          "Ask for a plain sample with the real items placed in it and shake it hard before any artwork goes on.",
          "Only then design the lid, the inside of the lid and any sleeve on the dieline.",
        ] },
        link: { before: "If you are deciding between board, foam and pulp, our article on ", text: "how packaging inserts protect and present products", href: "/blog/how-packaging-inserts-protect-and-present-products/", after: " compares the three and covers when you can skip an insert altogether." },
      },
      {
        h: "Which structure suits which kind of set",
        body: [
          "The outer structure changes the price point a set can carry and how the customer opens it. Pick it from what the kit is for, not from what looks best in a mock-up.",
        ],
        table: {
          head: ["Set type", "Structure that tends to work", "Watch out for"],
          rows: [
            ["Gift set kept as a keepsake", "Rigid box with a hinged or two-piece lid and a fitted insert", "Lid fit that is too loose to lift the box by its top"],
            ["Starter kit or travel trio", "Heavy folding carton with a board insert", "Minis rattling in cavities sized for full-size products"],
            ["Brush collection", "Long rigid box or a sleeve over a tray", "Bristle ends pressed against the end wall"],
            ["Limited edition or collaboration set", "Rigid box with a printed sleeve carrying the edition name", "Sleeve sized so tight it scuffs the box print"],
            ["Subscription or sample kit", "Folding carton that also fits a standard shipping carton", "Set box too tall to ship without a larger parcel"],
          ],
        },
      },
      {
        h: "Getting the most from the inside of the lid",
        body: [
          "On a set, the first printed surface the recipient really looks at is the underside of the lid, because it rises into view as the box opens. Most brands leave it plain and spend the budget on the outside, which the customer has already seen on the shelf or in the product photos.",
          "A short, considered message works better than a crowded panel. Treat it like the first page of a booklet.",
        ],
        list: { items: [
          "A one-line welcome or the set name, set large enough to read at arm's length",
          "A simple map of what sits where, useful for kits with several shades",
          "A suggested order of use, if the kit is built around a routine",
          "A QR code to a tutorial, kept away from the lid's fold or hinge",
          "Brand colors that match the outer, checked on the proof against the lid board",
        ] },
      },
    ],
  },
  'mascara-boxes': {
    asks: [
      { q: "Which end of mascara boxes should the customer open?", a: "The top, nearest the cap, so the tube slides out cap first and the customer grips the part designed to be held. If the box opens at the base end, people tip it up and pull the tube out by the wand end, which can loosen a cap that is only finger tight. Tell us which way up the tube goes in and we put the tuck flap at the cap end." },
      { q: "How narrow can mascara boxes be before the print gets hard to read?", a: "A mascara carton is often only about an inch across, so every side panel is a thin strip. Brand names set across that strip get small fast. Many brands run the name vertically up the front panel instead, which gives it the full height of the box. Keep shade or formula names large enough to read when the box sits in a row with others." },
      { q: "Do mascara boxes need a tamper seal on the tuck flap?", a: "In beauty retail, testers get opened and swapped, and shoppers want to know the unit they are buying has not been used. A small clear seal across the tuck flap, or a tear strip, shows the box has not been opened. Plan where it goes on the artwork so it does not cover the shade name or the barcode." },
      { q: "Can mascara boxes carry a hang tab for peg display?", a: "Yes. A hang tab is a die-cut extension on the top panel with a hole or a sombrero slot for a peg hook. It adds height, so check the shelf system you sell into. A tall thin carton hanging from a peg can twist, so a centered slot helps the front face stay square to the shopper." },
      { q: "Why do dark mascara boxes show scuffs and fingerprints so badly?", a: "Large areas of black or deep color pick up every rub mark, especially on uncoated board, and mascara cartons get handled a lot. A matte or soft-touch lamination hides some marks but can still show greasy fingerprints. A gloss coating wipes clean more easily. Ask for a printed sample and handle it for a day before you choose." },
      { q: "How do I tell waterproof and regular versions apart on mascara boxes?", a: "Give each formula a clear color band or a large word on the front, not just a line of small text on the back. Shoppers pick mascara quickly, often from a row of near identical boxes, and buy the wrong formula when the difference is subtle. The same cue should appear on the cap end of the box, since that end often faces outward in a drawer or a tester tray." },
      { q: "Can mascara boxes have a window to show the tube?", a: "They can, but think about what the window shows. A plain black tube seen through a window adds little, while a printed or metallic tube can sell itself. A window also weakens a narrow panel and gives any leaked product a clear place to be seen. On mascara, a printed image of the wand often does more than a cut-out." },
      { q: "How much clearance should mascara boxes allow around the cap?", a: "Enough that the tube slides in without the cap catching on the inner flap, but not so much that it can twist. Measure the cap at its widest point, often a ridge or logo band, and size from that rather than from the tube body. Caps with a sloped or faceted top need extra length so the tip does not press into the tuck flap." },
      { q: "Can mascara boxes be made as a duo with an eyeliner?", a: "Yes, as a wider carton with a divider or a two-cavity insert. The two items are often different lengths, so the insert sets them level at the top for a tidy opening. A liquid liner and a mascara both carry leak risk, so the coated inner face matters even more when two products share one box." },
      { q: "What happens if mascara boxes are filled with a tube that has a loose cap?", a: "The cap works loose further in transit, pigment escapes and a black mark shows through the board, usually on the base. A coated inner face keeps a small leak inside the box, but it cannot fix a poorly closed tube. Check cap torque on the filling line and turn a few filled boxes upside down overnight as a simple test." },
    ],
    guide: [
      {
        h: "Using a tall, thin carton well",
        body: [
          "A mascara box gives you a long front face and very little else. The side panels are narrow strips and the ends are about the size of a fingertip, so the layout has to be planned around how the box will actually be seen: standing in a row on a beauty shelf, lying in a drawer at home, or hanging from a peg.",
          "Before the designer starts, decide which of those three matters most for your range, because each one puts the important panel in a different place.",
        ],
        list: { items: [
          "Brand name at the top of the front face, where it still shows when boxes stand in a row",
          "Formula and color name repeated on the cap end for drawer and tray storage",
          "Barcode on the back or a side strip, kept off the fold so it scans",
          "Ingredient list on the back with enough type size to stay legible",
          "Batch code area left clear for printing or stamping after filling",
          "No important copy across the tuck flap, which gets torn or creased first",
        ] },
        link: { before: "If you sell a matching liner, our ", text: "custom eyeliner boxes for pencils and liquids", href: "/eyeliner-boxes/", after: " can carry the same design so the two look like a pair on the shelf." },
      },
      {
        h: "What the inside of the box has to do for each formula",
        body: [
          "The inner face of a mascara carton is the part nobody sees until something goes wrong. Formulas differ in how likely they are to escape a cap and how visible the mark is when they do, so match the inside to what you are filling.",
        ],
        table: {
          head: ["What you are filling", "Why it matters for the carton", "Sensible choice"],
          rows: [
            ["Black or brown classic mascara", "Dark pigment shows through board even from a small leak", "Coated inner face on 14pt SBS"],
            ["Waterproof formula", "Harder to wipe off, so any smear stays visible", "Coated inner face and a snug tube fit"],
            ["Clear brow or lash gel", "Leaks are less visible but can soften the board", "Coated inner face, lighter print inside is fine"],
            ["Colored mascara range", "Bright pigments stain light board strongly", "Coated inner face and a darker interior print"],
            ["Tester units for the counter", "Opened and closed many times a day", "Sturdier tuck and a clear tester marking"],
          ],
        },
      },
      {
        h: "Measuring the tube before you order",
        body: [
          "Most fit problems on mascara cartons come from measuring the tube on its own. The finished pack is the tube, the wand seated fully and the cap screwed down, and any decorative cap adds height and width that the bare tube does not have.",
        ],
        list: { ordered: true, items: [
          "Take a filled production tube with the cap closed to its normal torque.",
          "Measure the overall length from the base to the highest point of the cap.",
          "Measure the widest point, which is often the cap ridge, not the tube body.",
          "Check whether the tube has a flat base or a rounded one that might rock.",
          "Send the measurements with a physical tube so the carton is sized to the real thing.",
        ] },
        link: { before: "For a wider view of clearance and fit, the ", text: "custom packaging size guide on measuring products", href: "/resources/custom-packaging-size-guide/", after: " explains where to allow room and where a tight fit is better." },
      },
    ],
  },
  'nail-polish-boxes': {
    asks: [
      { q: "How do I get the printed shade swatch on nail polish boxes to match the bottle?", a: "Send a painted swatch on white card, not just a screen color or a bottle photo, since polish looks different in the bottle than on a nail. Prepress works from that physical reference, and a printed prototype under daylight will show whether the swatch reads true. Shimmer, glitter and metallic shades cannot be printed exactly, so aim for the base color and let the bottle show the effect." },
      { q: "Should nail polish boxes show the shade through a window or a printed swatch?", a: "A window shows the real color, which buyers trust, but it also lets light reach the bottle and gives less room for print on an already small carton. A printed swatch keeps the box closed and lets you add the shade name and number next to the color. Many ranges use a small window on the front for the shade and print everything else around it." },
      { q: "Can nail polish boxes hold a bottle with an oversized decorative cap?", a: "Yes, but size the box from the cap, not the bottle. Sculpted, faceted or tall caps are often wider than the glass and set the inside width of the carton. An insert that holds the bottle at the shoulder stops the heavy glass base from swinging while the cap has room above it. Send a capped bottle so the fit is checked on the real shape." },
      { q: "How should nail polish boxes be labeled across a long shade range?", a: "Put the shade number and name on at least two faces, including one end, so stock can be found in a drawer or a stockroom shelf without pulling boxes out. Keep the layout identical across shades and change only the swatch area and the name, which makes a wall of fifty shades look like one collection and lets staff restock quickly." },
      { q: "Can nail polish boxes be made as a trio or a set of minis?", a: "Yes. A wider carton with a three or four cavity insert holds minis upright and apart, so glass does not knock glass. Mini bottles are light individually but a set adds up, so the base needs the same care as a single full size bottle. Showing the shades on the outside matters even more on a set, because the customer buys the combination." },
      { q: "Why does a heavy bottle push through the base of thin nail polish boxes?", a: "A small glass bottle concentrates its weight on a tiny footprint, and every drop or knock lands that weight on the base flaps. A thin board or a simple tuck base can give way. Heavier board, a lock bottom or an insert that spreads the load across the base all help. Test by dropping a filled box onto a hard floor several times." },
      { q: "How long can filled nail polish boxes sit in storage?", a: "Polish ranges often sit for months, so plan for it. Keep filled stock cool, out of direct sun and away from heaters, since warmth speeds up solvent vapor inside the carton. Check a few stored boxes every few months for soft seams. If you know stock will sit a long time, mention it at quoting so the adhesive choice suits that storage life." },
      { q: "Do nail polish boxes for gel polish need anything different?", a: "Gel polish cures under UV or LED light, which is why it usually comes in an opaque bottle. A closed carton with no window keeps extra light away while it sits on a shelf near a bright window. Gel ranges also tend to sell to salons, so clear shade numbering for professional reordering matters as much as shelf appeal." },
      { q: "Can nail polish boxes be posted in a padded envelope?", a: "The carton protects the print and keeps the bottle upright, but a glass bottle in a thin envelope is easily broken in sorting machines. Put the boxed bottle into a small rigid mailer or a shipping carton with void fill. Polish is also often treated as a flammable item by carriers, so check your courier's rules before you ship." },
      { q: "What insert keeps a nail polish bottle upright in its box?", a: "A board collar with a cut-out that grips the neck or shoulder of the bottle, or a base tray with a pocket for the glass, keeps it from tipping and keeps the glass off the carton walls. Foam is rarely needed for a single bottle. The insert also stops the weight of the bottle sliding to one end and pressing on the tuck flap." },
    ],
    guide: [
      {
        h: "Showing a shade the customer can trust",
        body: [
          "People buy polish by color, and a box that shows the wrong shade gets returned or left on the shelf. The bottle itself is the best swatch, but it is often hidden inside the carton, so whatever is printed on the outside carries the decision. Getting that printed color right is mostly about giving prepress a good reference and checking it in the right light.",
          "A few habits make a long range much easier to keep consistent from one print run to the next.",
        ],
        list: { items: [
          "Supply a painted card swatch for every shade, labeled with its name and number",
          "Approve swatch colors on a printed sample in daylight, not on a monitor",
          "Accept that glitter and chrome effects will print as a base color only",
          "Keep the swatch shape and position identical on every shade in the range",
          "Store the approved printed samples as the master reference for reruns",
        ] },
        link: { before: "Our ", text: "guide to printed prototypes and sampling", href: "/resources/packaging-sampling-guide/", after: " explains when a printed sample is worth ordering, which on a shade-led range it nearly always is." },
      },
      {
        h: "Ways to organize a range of many shades",
        body: [
          "Nail polish ranges run long, often dozens of shades at once with new ones added each season. The packaging has to look like one family while letting a shopper or a stock picker find one shade fast. These are the approaches most brands choose between.",
        ],
        table: {
          head: ["Approach", "How it works on the box", "Best suited to"],
          rows: [
            ["Shared design, swatch changes", "One layout, only the swatch and shade name differ", "Large core ranges restocked often"],
            ["Colored end panels", "Each shade family gets its own end color", "Stockrooms and drawers where only the end shows"],
            ["Numbered system", "Large shade number on the front and one end", "Salon and professional ranges"],
            ["Collection artwork", "Each themed drop gets its own design", "Limited edition sets and seasonal launches"],
            ["Small front window", "Bottle color shows through a cut-out", "Brands with distinctive bottle shapes"],
          ],
        },
      },
      {
        h: "Specifying a polish carton that lasts on the shelf",
        body: [
          "A polish box can look perfect on the day it is filled and fail months later, because the product inside is solvent based and keeps giving off vapor. The steps below cover both the look and the slower problems.",
        ],
        list: { ordered: true, items: [
          "Tell us the formulation base, for example standard solvent polish, gel or a water-based formula.",
          "Send a filled, capped bottle so the carton is sized from the widest point of the cap.",
          "Choose an insert that keeps the glass off the carton walls and stops the bottle tipping.",
          "Confirm the solvent-compatible adhesive is on the specification before you approve it.",
          "Plan the swatch, shade name and number positions so they repeat on every shade.",
          "Keep a few filled boxes from the first run in normal storage and check the seams over time.",
        ] },
      },
    ],
  },
  'perfume-boxes': {
    asks: [
      { q: "Which insert suits perfume boxes for an unusually shaped bottle?", a: "For a sculpted, faceted or asymmetric bottle, a cradle cut to the bottle's own outline holds it better than a simple square collar. Foam or a molded pulp insert can follow curves that board cannot, and a covered or flocked insert keeps the look premium. Send the real bottle, because drawings rarely show the small bulges that decide whether a cradle grips or slips." },
      { q: "Should tester units look different from retail perfume boxes?", a: "Usually yes. Testers sit open on a counter and get handled all day, so many brands use a plainer box clearly marked as a tester, which also stops it being sold by mistake. The retail box then keeps its full finish for the customer who buys. If you supply testers to stockists, ask for both versions on the same dieline so they share a size." },
      { q: "Can perfume boxes hold a full bottle and a travel spray together?", a: "Yes, as a wider box with a two-cavity insert. The travel spray is light and tends to rattle if its cavity is sized loosely, so each item needs its own snug pocket. Set the tops level so the opening looks deliberate. A set like this is often bought as a gift, so plan the inside of the lid as well as the front." },
      { q: "How do shoppers know perfume boxes have not been opened?", a: "Fragrance buyers expect a sealed box, because a sprayed bottle is easy to swap. Common answers are a clear overwrap film applied after filling, or a printed seal label across the opening. If your filler applies film, make sure the box has square, crisp edges so the wrap sits tight, and keep embossed details where the film will not flatten their look." },
      { q: "Can the bottle shape be shown on perfume boxes without a window?", a: "A debossed or blind embossed outline of the bottle on the front panel shows the shape and keeps the box closed. Foil can trace the outline instead. Both read best on a plain, smooth background with soft-touch or matte lamination. A window shows the real glass but lets light in, which many perfumers prefer to avoid for stock that sits on display." },
      { q: "Can one size of perfume boxes fit both a smaller and a larger bottle?", a: "Rarely well. Two bottle sizes in one line usually differ in height and width, and a box sized for the larger bottle leaves the smaller one loose, which is exactly the movement this category cannot afford. Keep the same artwork scaled to two box sizes, each with its own insert, so the line looks consistent while each bottle is held firmly." },
      { q: "How heavy should the board be for perfume boxes with thick glass?", a: "Heavier than for most beauty cartons. A thick-walled bottle is dense for its size, and a light board flexes when the box is picked up by one end. If you prefer a folding carton over a rigid box, use a heavy grade with a cradle that carries the bottle so the carton walls do not take the weight. A rigid box solves it by construction." },
      { q: "Does foil on perfume boxes hold up at a busy fragrance counter?", a: "Foil on a laminated surface wears well. Foil on uncoated or textured paper can scuff on edges and corners where hands grip the box. Keep fine foil lines away from the edges and use foil for the brand name and a detail or two rather than large flat areas, which show every scratch." },
      { q: "Should the spray cap face up or lie sideways in perfume boxes?", a: "Upright is the norm and what most buyers expect: the bottle lifts out by its shoulders and the cap stays protected at the top. Lying a bottle on its side can suit a flat gift box or a set, but the cradle must then hold the cap clear of the lid so the spray pump is not pressed in transit." },
      { q: "What details belong on the base or back of perfume boxes?", a: "The volume, the concentration such as eau de parfum or eau de toilette, the ingredient list with any allergens your market requires, a batch code area and the barcode. Keep the front clean and put this information where it can be read without competing with the name. Check the labeling rules for each country you sell into." },
    ],
    guide: [
      {
        h: "Holding the bottle still for each bottle style",
        body: [
          "Every fragrance pack starts with the same requirement: the bottle must not move. How you achieve it depends on the shape of the glass and the cap, and on whether the box is a single bottle or a set.",
          "The table below covers common bottle styles and the holding method that usually suits them.",
        ],
        table: {
          head: ["Bottle style", "Holding method", "What to check on the sample"],
          rows: [
            ["Heavy rectangular flacon", "Rigid box with a fitted board insert around the shoulders", "No movement when the closed box is shaken"],
            ["Round bottle with a tall cap", "Base cradle plus a collar at the neck", "Cap clear of the lid by a small margin"],
            ["Sculpted or irregular glass", "Shaped foam or molded pulp following the outline", "Bottle lifts out without force"],
            ["Bottle with a travel spray", "Two-cavity insert with tops set level", "Travel spray does not rattle"],
            ["Refill bottle sold alone", "Heavy folding carton with a locating cradle", "Base flaps carry the weight without bowing"],
          ],
        },
      },
      {
        h: "Finishes that suit a fragrance box",
        body: [
          "Fragrance is a category where the box is touched before it is opened, so finishes do more work here than on most packs. The trick is choosing one tactile finish and one visual one, then stopping. A box with foil, spot gloss, embossing and soft-touch all at once looks busy rather than expensive.",
        ],
        list: { items: [
          "Soft-touch lamination for a velvety feel that customers notice in the hand",
          "Foil on the brand or fragrance name, kept away from edges that get gripped",
          "Deboss or blind emboss for the bottle outline or a monogram",
          "Matte lamination where you want a calm look without the soft-touch feel",
          "A printed interior or insert color that matches the fragrance's mood",
        ] },
        link: { before: "Our ", text: "packaging finishes guide covering foil and lamination", href: "/resources/packaging-finishes-guide/", after: " explains how each finish behaves in production and what tends to go wrong." },
      },
      {
        h: "How to specify a perfume box in order",
        body: [
          "Most of the budget mistakes in this category come from designing the outside first. Work from the bottle outward and the finishes will sit on a box that already feels right in the hand.",
        ],
        list: { ordered: true, items: [
          "Send a filled bottle with its cap, since filled glass is heavier and the cap often sets the height.",
          "Choose rigid or heavy folding carton based on the price point and how the box is opened.",
          "Approve a plain sample with the insert or cradle and shake it hard to confirm no movement.",
          "Decide the opening: lift-off lid, hinged lid or tuck end, and where the customer's fingers go.",
          "Pick one tactile finish and one visual finish, then check them on a printed prototype.",
          "Confirm how sealing will be done, by overwrap film or a seal label, before final artwork.",
        ] },
        link: { before: "If the range includes a men's scent, our ", text: "custom cologne boxes for squarer bottles", href: "/cologne-boxes/", after: " cover the different proportions and design style that category tends to use." },
      },
    ],
  },
  'serum-boxes': {
    asks: [
      { q: "Why do dropper bulbs leak when serum boxes are too short?", a: "If the lid or tuck flap presses on the rubber bulb, it squeezes air out of the pipette. When the pressure eases, the pipette draws serum up, and with every knock in transit some of it finds its way past the collar. Size the carton so the bulb has a little headroom and never touches the closure." },
      { q: "Should serum boxes have a window if the formula is light sensitive?", a: "Usually not. Ingredients such as vitamin C and retinol are often sold in amber or opaque glass for this reason, and a window undoes some of that by letting light reach the bottle while it sits on display. A closed carton with a good photo or illustration of the bottle shows the product without the exposure." },
      { q: "Can serum boxes fit an airless pump bottle instead of a dropper?", a: "Yes, but the proportions change. Airless bottles are often taller and slimmer, with a pump head and an overcap that add height. They are usually plastic, so the chipping risk of glass is gone, but the pump can be pressed by a tight lid. Measure with the overcap on and allow a little room above it." },
      { q: "Where should the directions for use go on serum boxes?", a: "On the back panel or one side, in short numbered lines: how many drops, morning or evening, and where the serum sits in a routine. If space is tight, the inside of the tuck flap or a printed insert works well, since customers open the box anyway. Keep any warnings, such as sun advice for exfoliating acids, on the outside where they can be read before purchase." },
      { q: "How do serum boxes show the active ingredient without crowding the front?", a: "Pick one line for the front: the active and its strength in large type, under the product name. Everything else, such as supporting ingredients and claims, moves to a side panel. Shoppers compare serums by active ingredient on a crowded shelf, so that single line does more work than a paragraph of benefits." },
      { q: "Can serum boxes hold a bottle shipped with the dropper packed separately?", a: "Some brands ship the bottle sealed with a flat cap and put the dropper in its own cavity, to avoid leaks before first use. The insert then needs two pockets: one for the capped bottle and a slim channel for the dropper. Print a short line telling the customer to swap the cap for the dropper." },
      { q: "Can serum boxes be made as a three-step routine set?", a: "Yes. A wider carton or a rigid box with a three-cavity insert holds the bottles in the order they are used, often numbered on the insert or the lid. Each bottle still needs its own snug pocket so glass never touches glass. Bottle heights often differ between steps, so the insert can raise the shorter ones to a level line." },
      { q: "Is soft-touch lamination practical on serum boxes kept in a bathroom?", a: "Most customers keep the bottle and throw the carton away, so the box rarely lives in the bathroom. Soft-touch works well on the shelf and in the hand at the point of sale. It can mark with oily fingers, though, so if your customers do keep the box as storage, a matte lamination is easier to wipe clean." },
      { q: "How do I stop tall, narrow serum boxes tipping over on a shelf?", a: "A carton about as wide as a small bottle and three or four times as tall is easy to knock over. Keep the bottle seated low with a base insert so the weight sits at the bottom, and ask about a lock bottom that stays flat rather than a tuck base that can bow. A shelf tray or counter unit also helps keep a row standing." },
      { q: "Can serum boxes carry a tamper seal that customers can see?", a: "Yes, a small clear or printed seal across the tuck flap shows that nobody has opened the box. Skincare shoppers are wary of products that might have been tested and put back, especially droppers. Leave a clear area on the artwork for the seal so it does not cover the product name or barcode." },
    ],
    guide: [
      {
        h: "The weak points on a dropper bottle",
        body: [
          "A dropper bottle has more fragile parts than it seems. The glass is thin at the neck, the rubber bulb deforms under pressure, and the pipette tip inside can crack if the bottle takes a sharp knock. A snug carton alone presses on some of these. A fitted insert holds the bottle by the parts that can take load and leaves the others alone.",
          "Check each of these on a plain sample with a filled bottle before you approve the size.",
        ],
        list: { items: [
          "Neck and shoulder: held by the insert, never pressed by a hard board edge",
          "Rubber bulb: clear headroom above it so the closure cannot squeeze it",
          "Collar: no sideways pressure that could loosen the seal",
          "Base: sits flat in a pocket so the bottle cannot rock or slide",
          "Label: not rubbed by the insert as the bottle goes in and out",
        ] },
        link: { before: "Our ", text: "packaging insert guide on cavity tolerance", href: "/resources/packaging-insert-guide/", after: " explains how tight a cavity should be and how to test that it holds without scuffing." },
      },
      {
        h: "Matching the carton to the bottle you fill",
        body: [
          "Serum is sold in several container styles, and each one asks something slightly different of the carton. Check the row that matches your bottle before sizing.",
        ],
        table: {
          head: ["Container", "Main fit concern", "Carton approach"],
          rows: [
            ["Clear glass dropper", "Neck chipping and a visible leak", "Fitted board insert in a 16pt SBS carton"],
            ["Amber or opaque glass dropper", "Same chipping risk, plus light protection", "Closed carton, no window"],
            ["Airless pump bottle", "Pump pressed by a tight closure", "Headroom above the overcap"],
            ["Frosted glass with a treatment pump", "Heavier glass and a tall pump head", "Deeper base insert, heavier board"],
            ["Ampoule or vial set", "Many small fragile parts in one box", "Multi-cavity insert, items spaced apart"],
          ],
        },
      },
      {
        h: "Planning a serum box from bottle to proof",
        body: [
          "Serums carry a lot of information on a small carton: the active, its strength, directions, cautions and a long ingredient list. Plan the panels and the fit together, since a change to one usually affects the other.",
        ],
        list: { ordered: true, items: [
          "Send a filled bottle with its dropper or pump fitted, plus the overcap if there is one.",
          "Decide between a single carton and a set, and whether the dropper ships separately.",
          "Write the ingredient list and cautions first so the back panel size is known.",
          "Choose the insert and approve a plain sample with the real bottle inside.",
          "Lay out the front with the product name and active in large type, then add finishes.",
          "Check the printed proof for legibility at the final size before you sign it off.",
        ] },
        link: { before: "If the routine includes a moisturizer in a jar, our ", text: "custom cream boxes for heavy jars", href: "/cream-boxes/", after: " are designed around the wider, squat shape that a serum carton does not suit." },
      },
    ],
  },
  'shampoo-boxes': {
    asks: [
      { q: "Which haircare products really justify shampoo boxes?", a: "Salon and professional lines sold at a higher price, gift sets, treatment shampoos with a lot of claim copy, and anything sold in glass or a refillable aluminum bottle. In those cases the carton protects, informs and signals value. A large everyday bottle in a supermarket aisle rarely needs one, and a good label usually serves it better." },
      { q: "Can shampoo boxes be used for solid shampoo bars?", a: "Yes, and this is where cartons are almost always the right answer, since a bar has no bottle to print on. A small tuck end carton or a sleeve with a tray suits most bars. Bars can sweat if sealed in while still damp, so an uncoated kraft or SBS board that lets moisture escape is often better than a fully laminated box." },
      { q: "How do shampoo boxes cope with the weight of a one litre bottle?", a: "A litre of liquid is heavy, and all of it lands on the base flaps whenever the box is put down hard. A thick board such as 18pt SBS and a lock bottom that does not depend on glue alone are the minimum. Test by lifting a filled box by its top flap a few times and dropping it onto a hard floor from bench height." },
      { q: "Can shampoo boxes hold a shampoo and conditioner pair?", a: "Yes, as a double-width carton with a center divider or a two-cavity insert. Two full bottles are heavy, so the base needs the same care as a litre size, and the divider stops the bottles knocking together. Pairs are often bought as gifts, so put both product names and hair types clearly on the front." },
      { q: "What stops a flip cap opening inside shampoo boxes during shipping?", a: "Not much, if the cap is pressed against the closure. A flip cap held shut only by its hinge can open when the box is squeezed, and liquid then soaks the board. Leave a little headroom above the cap, and if the bottle has no induction seal under the cap, ask your filler about adding one or a shrink band." },
      { q: "Should shampoo boxes for a pump bottle be sized with the pump locked down?", a: "Size the box to the bottle as it will actually be packed. Most pumps ship locked in the down position to stop accidental dispensing, which makes the bottle shorter. If your pumps ship up, measure them at full height. Tell us which, because a box sized for a locked pump will not close over an extended one." },
      { q: "How much copy fits on shampoo boxes for hair type and directions?", a: "A tall carton has generous side panels, which is one of the few real advantages it has over a label. Use the front for the product name and the hair type it suits, one side for directions and the other for ingredients. Hair type is the main buying cue in this category, so give it real size on the front." },
      { q: "Can shampoo boxes work for travel minis and hotel amenities?", a: "Individual minis rarely need a carton each, but a set of travel minis in one printed box works well as a gift or a trial kit. Hotel amenities usually skip cartons and rely on printed bottles. If you sell a trial kit, a carton with a simple insert keeps the minis upright and lets you print usage advice inside the lid." },
      { q: "Do shampoo boxes for glass bottles need an insert?", a: "Usually yes. Glass and refillable aluminum bottles are used for premium haircare, and a heavy glass bottle sliding around a carton chips at the shoulder or breaks the base flaps on a drop. A board collar at the neck and a base pocket keep it centered. Plastic bottles can normally go without one if the carton fits closely." },
      { q: "Is a half-height sleeve a better option than full shampoo boxes?", a: "Often, yes. A printed band around the bottle carries the brand and the key claims, lets the shopper see and hold the bottle, and uses far less board. It suits gift bundles and limited editions well. It does not protect the bottle or catch a leak, so it is a presentation choice rather than a protective one." },
    ],
    guide: [
      {
        h: "Carton, sleeve or label: decide before you design",
        body: [
          "Most packaging buyers decide whether a product needs a box. With shampoo, the question deserves a real answer, because the bottle is large, the price point is often modest and the bottle itself can carry a lot of print. Compare the options against your price, your channel and your bottle.",
        ],
        table: {
          head: ["Option", "When it earns its place", "Trade-off"],
          rows: [
            ["Full printed carton", "Salon, premium and treatment lines, glass bottles", "Most board and the biggest freight volume"],
            ["Printed sleeve or band", "Gift bundles and limited runs on an existing bottle", "Little protection, no leak containment"],
            ["Bottle label only", "Mainstream retail at everyday price points", "All information must fit on the bottle"],
            ["Twin gift box", "Shampoo and conditioner sold together", "Heavy when full, needs a strong base"],
            ["Carton for a solid bar", "Plastic-free and zero waste ranges", "Board must let a damp bar breathe"],
          ],
        },
        link: { before: "If a label wins, our explainer on ", text: "how pressure-sensitive labels work on bottles", href: "/blog/how-pressure-sensitive-labels-work/", after: " covers face stocks, adhesives and how moisture affects them, which matters for a bottle used in the shower." },
      },
      {
        h: "What a carton for a full bottle needs",
        body: [
          "If the carton is the right answer, build it for the weight it carries. A litre bottle in a light carton bows at the base and creases at the corners, and a dented box at the salon price point does more harm than no box at all.",
        ],
        list: { items: [
          "18pt SBS or heavier, chosen for the full weight of the filled bottle",
          "A lock bottom so the base does not depend on glue alone",
          "Headroom above flip caps and pumps so the closure never presses on them",
          "A coated inner face if the formula is colored or the cap is not sealed",
          "Hair type and product name large on the front, readable from the aisle",
          "Directions and ingredients on the side panels rather than squeezed on the back",
        ] },
      },
      {
        h: "Rolling cartons out across a haircare range",
        body: [
          "Haircare ranges grow sideways: a shampoo becomes a shampoo, conditioner, mask and oil. Plan the carton system so new products slot in without redesigning the first ones.",
          "A sensible order of work keeps the range consistent and avoids paying for a structure twice.",
        ],
        list: { ordered: true, items: [
          "List every bottle in the range with its volume, height and cap type.",
          "Decide which products get a full carton, which a sleeve and which a label only.",
          "Fix a shared front layout so hair type and product name sit in the same place on every pack.",
          "Order plain samples of the largest bottle first, since it sets the board grade.",
          "Add the smaller sizes as scaled versions of the same design.",
          "Review the gift pair and any travel kit last, once single products are approved.",
        ] },
        link: { before: "For body care products sold alongside the range, our ", text: "custom lotion boxes for pump bottles", href: "/lotion-boxes/", after: " are sized around pump heads and slimmer bottles." },
      },
    ],
  },
  'skincare-boxes': {
    asks: [
      { q: "Do skincare boxes sold in Canada need French as well as English?", a: "Canada generally expects consumer product labeling in both English and French, which roughly doubles the text on a small carton. Plan for it at the start rather than adding French to an English layout later, because it usually changes the panel sizes or the type size. Check the current rules for your product type before you finalize artwork." },
      { q: "What changes on skincare boxes for a sunscreen or SPF moisturizer?", a: "In the US, sunscreens are regulated as over-the-counter drugs, so the carton carries a Drug Facts panel in a set format with active ingredients, uses, warnings and directions. That panel takes far more room than a cosmetic ingredient list. An SPF product often needs a larger carton than the same cream without sun protection, so confirm the panel text before sizing." },
      { q: "Where does the period-after-opening symbol go on skincare boxes?", a: "The small open-jar symbol with a number of months, used in the UK and Europe, normally sits on the back or a side panel near the batch code. It needs to be clearly visible but not large. Put it on the container too where you can, since the carton is usually thrown away soon after purchase." },
      { q: "How should skincare boxes be planned for a range sorted by skin type?", a: "Give each skin type one clear visual cue, such as a color band or a large word, in the same position on every carton. Shoppers scan a skincare shelf for their skin type first and the product name second. Keep everything else identical across the range so the brand looks consistent and the differences stand out." },
      { q: "Can skincare boxes print routine advice on the inside of the carton?", a: "Yes, and it is a good use of space that otherwise goes blank. Inside panels suit a step-by-step routine, pairing suggestions or a note from the founder. Keep anything a shopper needs before buying, such as ingredients, warnings and net contents, on the outside where it can be read on the shelf." },
      { q: "How should claims like dermatologist tested be handled on skincare boxes?", a: "Only print claims you can back up with your own test records, and word them exactly as the testing supports. Customers in this category read claims closely, and retailers may ask for evidence before listing a product. Keep claims in one place on the front or a side panel rather than scattered, so they are easy to update." },
      { q: "Can skincare boxes for a jar and a tube share one dieline?", a: "Not usually. A jar is squat and wide and a tube is long and flat, so they need different carton shapes. What they can share is a design grid: the same logo position, the same panel order and the same type styles. That way a jar carton and a tube carton look like the same brand on a shelf." },
      { q: "How do I keep small type legible on skincare boxes?", a: "Use dark type on a light background for ingredient lists, avoid very thin fonts, and do not reverse small text out of a dark color or set it in foil. Soft-touch and textured papers can soften fine type slightly. Ask for a printed proof and read the ingredient panel at arm's length before you approve it." },
      { q: "Should skincare boxes include a space for batch codes and expiry dates?", a: "Yes. These are usually added after filling by inkjet, stamp or label, so leave a plain, uncoated or lightly coated area on an end or side panel. Coatings such as heavy gloss or soft-touch can stop inkjet codes drying properly, so mention how codes will be applied when the finish is chosen." },
      { q: "What should I do with old skincare boxes when the formula changes?", a: "Treat cartons as part of the formula version. When ingredients change, the ingredient list on the box changes too, so old stock cannot be used for the new formula. Order in quantities that match how often you update, and add a small version code in the artwork so the right cartons go with the right batch." },
    ],
    guide: [
      {
        h: "Laying out the back panel before the front",
        body: [
          "In skincare the information panel often sets the minimum carton size. A designer who starts with the front can end up with a lovely face panel and a back that will not fit the required text at a readable size. Reversing the order avoids a late redesign.",
        ],
        list: { ordered: true, items: [
          "Write the final ingredient list, warnings, directions and net contents in plain text.",
          "Add the business name and address and any market-specific text such as French copy.",
          "Set it at a legible type size on a back panel sketch and see how much space it needs.",
          "Size the carton to fit both that panel and the container, whichever is larger.",
          "Design the front into what is left and keep a spare area for future claims.",
          "Check the proof for legibility at final size before signing it off.",
        ] },
        link: { before: "Our ", text: "packaging design checklist for regulated panels", href: "/resources/packaging-design-checklist/", after: " walks through hierarchy, barcode placement and pre-flight checks that suit this order of work." },
      },
      {
        h: "What different markets ask of the text panels",
        body: [
          "Cartons ship to all 50 US states, the UK, Canada and Australia, and skincare text requirements differ between those markets. The table is a planning aid, not legal advice: confirm the detail with whoever advises you on regulations before final artwork.",
        ],
        table: {
          head: ["Selling into", "Text to plan room for", "Effect on the carton"],
          rows: [
            ["United States, cosmetic skincare", "Ingredient list, net contents on the front, business name and address", "Back panel often sets the size"],
            ["United States, sunscreen products", "Full Drug Facts panel in its set format", "Usually a larger carton than a plain moisturizer"],
            ["Canada", "Text in both English and French", "Roughly double the copy on every panel"],
            ["United Kingdom", "Responsible person details and the opened shelf life symbol", "Extra lines on the back or a side"],
            ["Australia", "Ingredient list and local labeling requirements", "Check before reusing a US layout"],
          ],
        },
      },
      {
        h: "Leaving room for claims you have not written yet",
        body: [
          "A skincare carton lives through several reprints, and the copy on it tends to grow. New test results, a cruelty-free logo once approved, a recycling instruction, a retailer's own requirement. If the first layout fills every corner, each addition forces a redesign.",
          "A little planned emptiness saves money over the life of the product.",
        ],
        list: { items: [
          "A reserved block on a side panel for future claims or logos",
          "Claims grouped in one place so they can be edited without moving other copy",
          "A version code in the artwork that changes whenever the copy does",
          "Ingredient list set with a little spare length for formula changes",
          "Plain coding area on an end panel for batch and expiry",
        ] },
        link: { before: "For dropper bottles in the same range, our ", text: "custom serum boxes with fitted inserts", href: "/serum-boxes/", after: " handle the extra care that thin glass needs." },
      },
    ],
  },
  'soap-boxes': {
    asks: [
      { q: "Should soap boxes have a die-cut window or scent holes?", a: "Scent is a big part of why people pick up handmade soap, and a fully closed carton hides it. A small die-cut shape on the front or a few holes on a side let the fragrance out and show the bar's color. Keep cut-outs away from fold lines and the base, which carry the weight, and remember that an opening also lets in dust on a shop shelf." },
      { q: "Why do some bars leave grease marks on soap boxes?", a: "Bars with a high proportion of unsaponified oil, often sold as extra moisturizing, can wick oil into uncoated board over a few weeks and leave dark patches. Kraft shows it more than white board. If your recipe is rich, test a carton with a bar inside for a month, or use a light coating on the inner face while keeping the outside natural." },
      { q: "Do glycerin or melt-and-pour bars need different soap boxes?", a: "Usually yes. Glycerin soap draws moisture from the air and can sweat in humid rooms, which leaves beads of water on the surface and softens the board around it. These bars are normally shrink wrapped or wrapped in film first, then boxed. Cold process bars that are fully cured are the ones that suit an unwrapped, breathable carton." },
      { q: "What net weight should I print on soap boxes for a curing bar?", a: "Bars lose water and weight as they cure, so a weight measured straight from the mold can be more than the customer receives. Weigh fully cured bars from several batches and declare a figure you can meet consistently. If you box bars before the cure finishes, account for the loss that will happen in the box." },
      { q: "Can soap boxes fit round or oval bars?", a: "Yes. A square carton around a round bar works but leaves corners empty, so the bar can rotate and rub. A simple board insert with a round cut-out holds it, or a sleeve sized to the oval's longest dimension keeps the footprint small. Tell us the shape and send a few bars, since round molds vary less than hand-cut loaves." },
      { q: "What is the difference between a soap band and soap boxes?", a: "A band is a strip of printed paper wrapped around the middle of the bar. It shows most of the soap, lets the scent out and uses very little material, but it gives no protection to the edges. A box covers the bar fully, protects it in shipping and gives far more room for ingredients and the story. Many makers use bands at markets and boxes for shops and online sales." },
      { q: "Can soap boxes hold a gift set of three bars?", a: "Yes, as a wider carton or a tray with a lid, with a divider between each bar so scents do not mix on the surfaces. Handmade bars vary in size, so cut each compartment with a little room. A set is a good place to show each bar's scent and color, either through small windows or a printed key inside the lid." },
      { q: "How should finished soap boxes be stored so the scent stays strong?", a: "Keep boxed stock in a cool, dry room out of direct sunlight, and store strongly scented bars apart from mild ones, since fragrance migrates through board. A closed shipping carton around the boxed bars slows scent loss further. Humid storage is the main enemy, as it softens both the soap and the board." },
      { q: "How do I list ingredients on soap boxes for handmade bars?", a: "It depends on how the bar is sold. In the US, a bar made mainly of oils and lye and sold only as soap is treated differently from one that makes cosmetic claims such as moisturizing or deodorizing, and the labeling rules change with it. Many makers list ingredients anyway, since their customers want to see them. Check the rules for your claims before printing." },
      { q: "Can soap boxes show a bar with a stamped or embedded design?", a: "A front window or a lift-off lid shows the design, which is worth doing if the stamp or swirl is part of what you sell. A window weakens a small carton, so keep a good border of board around it. For a pressed stamp, a photo printed on the front can show it just as well while keeping the bar fully protected." },
    ],
    guide: [
      {
        h: "Measure a batch of bars, not one",
        body: [
          "Hand-cut soap is never quite the same size twice. A loaf cut by hand gives bars a few millimeters apart in thickness, and bars shrink a little as they cure. A carton sized to your best-looking bar will be loose on the small ones and refuse the large ones.",
          "Ten minutes with a ruler and a notebook prevents a run of cartons that only fit half your stock.",
        ],
        list: { ordered: true, items: [
          "Pick ten fully cured bars from at least two different batches.",
          "Measure length, width and height on each one and note the largest of each.",
          "Add a small allowance so the largest bar slides in without forcing the flaps.",
          "Check that the smallest bar does not rattle, or plan a simple insert to take up space.",
          "Order a plain sample and test it with your biggest and smallest bars before printing.",
        ] },
      },
      {
        h: "Choosing a pack style for your bars",
        body: [
          "Soap makers sell through markets, shops, online stores and gift sets, and each channel suits a different pack. Pick the style from where the bar will be sold.",
        ],
        table: {
          head: ["Pack style", "Suits", "Keep in mind"],
          rows: [
            ["Full tuck end carton", "Shops and online orders that need protection", "Add a cut-out if scent is the main sell"],
            ["Sleeve over the bar", "Market stalls and gift shops", "Edges of the bar stay exposed"],
            ["Paper band", "Low cost display where the bar shows", "No protection in shipping"],
            ["Window carton", "Bars with a strong color or a stamped face", "Keep the window away from folds"],
            ["Three-bar gift box", "Gift sets and sampler packs", "Divide bars so scents stay separate"],
          ],
        },
        link: { before: "If you also make bath products, our ", text: "custom bath bomb boxes for fragile spheres", href: "/bath-bomb-boxes/", after: " deal with a product that crumbles and reacts to moisture far faster than a bar does." },
      },
      {
        h: "Printing on kraft and natural boards",
        body: [
          "Kraft suits handmade soap because the board looks like the product: natural, warm and plain. It prints differently from white board, though. Inks sit darker and less bright on brown fiber, and fine detail softens slightly. Plan the artwork for the board rather than designing on a white screen and hoping.",
        ],
        list: { items: [
          "Use one or two strong, dark ink colors rather than pale pastels",
          "Ask about a white underprint if a light color has to show on kraft",
          "Keep ingredient type a little larger than you would on white board",
          "Leave the inside unprinted and uncoated so a curing bar can breathe",
          "Check a printed sample in daylight, since kraft color varies between board lots",
        ] },
        link: { before: "Our ", text: "sustainable packaging guide on material claims", href: "/resources/sustainable-packaging-guide/", after: " separates recycled, recyclable and compostable claims, which makers of natural soap often blur on the box." },
      },
    ],
  },
  'cosmetic-display-boxes': {
    asks: [
      { q: "How do cosmetic display boxes keep testers apart from sealed stock?", a: "Give testers their own row, usually at the front and slightly raised, with a printed strip that says tester. Sealed stock sits behind or below in a separate well that is visibly different, for example a deeper pocket with a lip. When the two areas look the same, customers try whatever is nearest, and that is usually the unit you meant to sell." },
      { q: "What surface should the tester area of cosmetic display boxes have?", a: "Something that wipes clean. Lipstick, foundation and powder end up on the board around testers within days, and uncoated card stains permanently. A laminated or well coated tester tray can be wiped by store staff, which keeps the unit looking cared for. Darker colors in the tester zone also hide marks better than white." },
      { q: "Can cosmetic display boxes hold lipsticks upright in individual holes?", a: "Yes, with a die-cut insert that has a round hole for each bullet, sized to the cap so the product drops in and stands straight. Holes cut too loose let lipsticks lean and look messy after a few customers. Holes cut too tight make staff struggle to restock. Send a sample of the product with its cap to set the hole size." },
      { q: "How should shades be labeled on cosmetic display boxes?", a: "Print the shade name and number directly in front of or below each position, so there is no doubt which tester matches which stock. Beauty ranges often have many similar shades, and a single label at the top of the unit leads to mismatches. A printed swatch beside each position helps shoppers compare without opening anything." },
      { q: "Can cosmetic display boxes include a mirror?", a: "A board panel with a metallized finish gives a soft reflection but not a true mirror image, so it suits a decorative look more than real use. If shoppers need to see themselves, plan a flat area on the header or back panel where a small acrylic mirror can be fixed. Mirror panels add weight high up, so check the unit still stands steady." },
      { q: "How do stores refill cosmetic display boxes without moving the unit?", a: "A unit that refills from the front or top lets staff drop new stock in without lifting it off the shelf. Open-backed wells or a stock drawer behind the tester row work well on counters where the back faces staff. Ask the retailers you supply how they restock, since a unit that is awkward to refill gets left half empty." },
      { q: "Do cosmetic display boxes come ready for a stockist to put up?", a: "Card display units are normally supplied flat to save space in shipping, then folded into shape at the store. Simple tab-and-slot or auto-lock designs go up in a minute or two without tools. Print short assembly steps on an inside panel, because the person setting it up has probably never seen your unit before." },
      { q: "How do I protect small, high-value products in cosmetic display boxes?", a: "Small beauty items are easy to pocket. Many brands put only testers on the open display and keep sealed stock behind the counter, or use shallow wells that hold one or two units at a time. Placing the unit at the till, where staff can see it, also helps. Plan the capacity around what the retailer is comfortable leaving within reach." },
      { q: "How big should the header be on cosmetic display boxes?", a: "Big enough to name the brand and one message from a few steps away, but not so tall that the unit topples or blocks the counter. On a compact beauty unit the header is often the only part seen from across the shop. One clear line, such as the product type and brand, works better than a list of benefits." },
      { q: "How long do cosmetic display boxes last in a busy store?", a: "Card units are designed for promotional periods and launches rather than years of use. Heavy handling around testers is what wears them first. A laminated finish, a reinforced base and wipe-clean tester areas help a unit stay presentable longer. If you supply a stockist for a long period, plan replacement units with each reorder of stock." },
    ],
    guide: [
      {
        h: "Zoning a beauty display so it works",
        body: [
          "A cosmetic display does several jobs in a very small space: it lets people try, it holds stock they can take, it tells them which is which and it names the brand. Each job needs its own zone. When the zones blur, customers open sealed stock, testers go missing and staff spend their time tidying.",
        ],
        table: {
          head: ["Zone", "Its job", "Design detail that helps"],
          rows: [
            ["Tester row", "Let shoppers try a shade or texture", "Raised position, wipe-clean surface, printed tester label"],
            ["Sealed stock wells", "Hold units ready to buy", "Deeper pockets set back or below the testers"],
            ["Shade strip", "Match each tester to its stock", "Name, number and swatch printed at every position"],
            ["Header card", "Name the brand from across the shop", "One clear line, sized to the footprint"],
            ["Back or side panel", "Carry the story or a QR code", "Facing the shopper, not the wall"],
          ],
        },
      },
      {
        h: "Checks before units go out to stockists",
        body: [
          "A display unit is judged by the store manager before any customer sees it. If it is unstable, awkward to fill or larger than the space on offer, it goes in the stockroom. Run through these points on a built sample with real product loaded.",
        ],
        list: { items: [
          "The unit stands steady when the heaviest products are all at the top",
          "Testers and stock are clearly different at a glance",
          "Every position has a shade name or number in front of it",
          "Staff can refill it without lifting it off the counter",
          "The footprint matches the counter or shelf space the retailer offered",
          "Assembly steps are printed where the person building it will find them",
        ] },
        link: { before: "Our article on ", text: "retail-ready packaging requirements for store shelves", href: "/blog/retail-ready-packaging-requirements-for-store-shelves/", after: " explains what retailers check on counter and floor units, including footprint and header copy." },
      },
      {
        h: "Specifying a cosmetic display from the products up",
        body: [
          "The products decide the unit, so collect them before talking about size. Lipsticks, compacts, mascaras and small jars all need different positions, and a unit that mixes them needs a plan for each.",
        ],
        list: { ordered: true, items: [
          "Gather one tester and one boxed or sealed unit of every product the display will carry.",
          "Decide how many testers and how many stock units each position should hold.",
          "Ask the retailer for the counter or shelf space they can give and work inside it.",
          "Choose the tester surface finish and the shade labeling style.",
          "Approve a plain built sample loaded with real stock before artwork goes on.",
          "Print the header, shade strips and assembly steps once the structure is fixed.",
        ] },
        link: { before: "If the display carries boxed kits, our ", text: "custom makeup boxes for gift sets", href: "/makeup-boxes/", after: " are built around fitted cavity inserts and can be sized to sit in the unit's wells." },
      },
    ],
  },
  'counter-display-boxes': {
    asks: [
      { q: "Which products sell well from counter display boxes?", a: "Small, light items that people add to a purchase without much thought: lip balms, mints, gum, snack bars, hair ties, phone cables, keyrings, sachets and travel sizes. The product needs to be recognizable at a glance and cheap enough to grab on impulse. Larger or considered purchases rarely move from the till, even in an attractive unit." },
      { q: "How do counter display boxes stay upright when customers knock them?", a: "Keep the weight low and the base wide. A unit that is tall and narrow tips the first time a bag swings past it. A double-thickness base, a low front tray and a header that is not too tall all help. Some brands add a weighted card or a heavier board in the base panel. Test it by brushing it with a shopping bag." },
      { q: "Should counter display boxes be tiered or a single tray?", a: "A single tray with a raised back is the most compact and the easiest for a retailer to accept. Tiers show more variants, such as flavors or colors, in the same footprint, but they add height and need more care to stay stable. If your range has three or more variants that sell equally, tiers earn their place." },
      { q: "How do counter display boxes still look good when stock runs low?", a: "A sloped floor that tilts forward makes the remaining items slide to the front, so the unit looks stocked even when half empty. Shallow wells help too, since a few items at the bottom of a deep tray look forgotten. Print something worth seeing on the tray floor, such as the brand or a message, so an emptying unit still sells." },
      { q: "Can counter display boxes ship already filled with product?", a: "Yes, and many brands prefer it. The display is filled at your end, closed with a lid or an outer shipper and sent to the store ready to open and place. That saves the retailer time and keeps the product arranged the way you intended. The unit then needs to be strong enough to travel full, so say this at quoting." },
      { q: "How tall should the header be on counter display boxes?", a: "Short enough not to block the card reader, the till screen or the staff member's view of the customer. Retailers notice when a header gets in the way of the sale itself. A header that stands a little above the products, printed on both sides if the till is approached from more than one direction, is usually enough." },
      { q: "Can counter display boxes have a lid that turns into the header?", a: "Yes, it is a common design. The unit ships closed like a box, then the lid lifts, folds back and tucks into the rear panel to stand up as the header. Print the header artwork on the inside face of the lid so it is revealed when opened, and the outside can carry shipping and product details." },
      { q: "Where should the brand go on counter display boxes?", a: "On the front lip and the header. Counter units are seen from above and up close, so the top edge of the tray and the front face are where eyes land. The side panels are often hidden by other items on the counter. Keep the product name big enough to read while standing at the till." },
      { q: "Do counter display boxes need a tear-off top to open?", a: "Only if they ship closed. A perforated tear line lets store staff remove the top cleanly without a knife, which matters because a knife can cut into product. Make sure the line is printed and easy to find, and that the edge left behind is neat, since it becomes part of the display." },
      { q: "How do I decide how many units go in counter display boxes?", a: "Start from the footprint the retailer will give you, then fit as much stock as looks good in it. A small unit that is sited beats a large one that sits in the stockroom. Think about how often the store restocks too: a unit that holds a week of sales and is easy to refill is better than one that holds more but looks messy." },
    ],
    guide: [
      {
        h: "Matching the unit style to what you sell",
        body: [
          "The product shape decides the unit more than the brand does. Small round sticks need dividers, flat packets need an upright dispenser, and boxed items need steps. Start from the row that matches yours.",
        ],
        table: {
          head: ["Product", "Unit style that suits it", "Why it works"],
          rows: [
            ["Lip balms and small sticks", "Low tray with a divider grid", "Each item stays upright and countable"],
            ["Sachets and flat packets", "Upright dispenser with a front opening", "Packs stand on edge and pull forward"],
            ["Small boxed products", "Two or three tier steps", "Fronts face the shopper at each level"],
            ["Bars and single snacks", "Sloped tray with a front lip", "Stock slides forward as it sells"],
            ["Mixed flavors or colors", "Tray with labeled lanes", "Shoppers find their variant fast"],
          ],
        },
      },
      {
        h: "Built for life beside the till",
        body: [
          "A till is the busiest few feet in a store. Bags, elbows and baskets hit the counter all day, staff move things to make room, and the unit gets wiped down at closing. A counter display has to survive all of that and still look tidy.",
          "These are the details that make the difference in daily use.",
        ],
        list: { items: [
          "A wide base and low center of gravity, with weight kept near the bottom",
          "A double-thickness floor so the tray does not sag under full stock",
          "A front lip high enough to stop items sliding off when the unit is bumped",
          "Corners locked rather than glued only, so a knock does not open a seam",
          "A coated surface that survives being wiped with a damp cloth",
        ] },
        link: { before: "Our ", text: "box style guide to display and counter units", href: "/resources/box-style-guide/", after: " shows how these structures compare with tuck end cartons and shippers." },
      },
      {
        h: "Getting your unit onto the counter",
        body: [
          "Retailers decide in seconds whether a counter unit gets a place by the till. Making that decision easy is part of the design work, so plan the unit with the store's point of view in mind from the start.",
        ],
        list: { ordered: true, items: [
          "Ask each retailer for the counter space they can offer, width and depth.",
          "Design to the smallest space on that list so one unit fits every store.",
          "Decide whether the unit ships filled or empty and size the strength to match.",
          "Order a plain built sample, load it with real stock and knock it over on purpose.",
          "Check the header height against a real till so it does not block the screen.",
          "Print short setup steps inside the unit for the store staff.",
        ] },
        link: { before: "If a retailer offers shelf space instead, our ", text: "general cardboard display boxes for retail", href: "/cardboard-display-boxes/", after: " are not tied to a counter footprint and can carry a larger range." },
      },
    ],
  },
  'display-gift-boxes': {
    asks: [
      { q: "Where should the barcode go on display gift boxes so it does not spoil the gift?", a: "On the base, or on a removable sleeve or hang tag. The store needs to scan it, but the person receiving the gift should not find a barcode and stock code on the front. Keep the base layout tidy as well, because recipients turn a gift over. Tell the retailer where the code sits so staff do not add a sticker to the lid." },
      { q: "Can display gift boxes have a printed to and from panel?", a: "Yes, and it saves the buyer finding a tag. A small panel on the lid or the back, printed in a light tone with lines for writing, works on uncoated or matte surfaces. Gloss and soft-touch laminations resist many pens, so if you want people to write on the box, choose a finish that takes ink or keep the panel unlaminated." },
      { q: "Should display gift boxes use a window or a printed image of the product?", a: "A window lets shoppers see exactly what they are buying, which helps on the shelf. It also shows the gift before it is opened, which spoils some of the surprise. A sleeve with a window over a plain box gives both: the sleeve sells in the store and the closed box underneath stays a surprise when the sleeve comes off." },
      { q: "How do display gift boxes stay clean on an open shelf?", a: "Gift boxes are picked up and put back many times before they sell, and a scuffed or dusty corner makes a poor gift. A laminated surface wipes clean and resists marks better than uncoated paper. Dark, solid colors show fingerprints more than patterned designs. Some brands overwrap the box in clear film, which the buyer removes at home." },
      { q: "Can display gift boxes include a slot for a message card?", a: "Yes. A die-cut slot in the insert or under the lid holds a small card, and it is a detail buyers notice. Supply the card size first so the slot fits it, and decide whether the card comes blank, printed with a short message or left for the retailer to add. Keep the slot clear of the product so the card does not get creased." },
      { q: "Do display gift boxes work stacked as well as faced on a shelf?", a: "They can, if the design plans for it. Faced boxes show the front panel. Stacked boxes show the lid and one end, so those need the brand and product name too. A rigid box stacks well, but a lid that is only a friction fit can slide when the stack is touched. Ask the retailer how they will merchandise it." },
      { q: "Can the sleeve on display gift boxes come off to reveal a plainer box?", a: "Yes, and it is one of the neatest ways to make one box do both jobs. The printed sleeve carries the shelf information, the barcode and the product description. Underneath, a calmer box with a simple logo or pattern looks like a gift rather than a retail pack. Size the sleeve so it slides off easily without tearing." },
      { q: "How do I design display gift boxes that sell all year round?", a: "Avoid artwork tied to a single date or occasion. A design based on the brand, the product and a good material finish works for birthdays, thank-you gifts, weddings and corporate gifting alike. If you want occasion versions, use a sleeve or a small sticker for the occasion and keep the box itself the same, so leftover stock still sells." },
      { q: "Can display gift boxes carry a ribbon or handle without being hard to shelve?", a: "A flat ribbon pulled through slots in the lid sits close to the box and still stacks. A loop handle on top adds height and makes stacking difficult, so it suits boxes that hang or stand alone. If a bow is wanted, consider a flat printed bow on the lid for the shelf and let the buyer add a real one." },
      { q: "What should the inside of display gift boxes show when opened?", a: "Something that rewards opening: a printed inside lid with a short message, a colored insert that frames the product, or tissue in the brand color. This is what separates a gift box from a retail carton, and it often costs comparatively little. Keep product instructions on a separate card so they do not clutter the reveal." },
    ],
    guide: [
      {
        h: "One box serving two very different people",
        body: [
          "A display gift box is bought by one person and opened by another. The shopper wants to know what is inside, what it is for and whether it looks generous enough. The recipient wants none of that information and simply wants a box that feels like a present. Most design problems in this format come from forgetting one of them.",
          "The table sets out where their needs pull in different directions and the usual way to serve both.",
        ],
        table: {
          head: ["Feature", "What the shopper wants", "What the recipient wants", "Usual answer"],
          rows: [
            ["Front panel", "Clear product name and contents", "A clean, attractive lid", "Printed sleeve over a calmer box"],
            ["Barcode and codes", "Fast checkout", "No codes in sight", "Barcode on the base or the sleeve"],
            ["Window", "See the product", "A surprise when opened", "Window in the sleeve only"],
            ["Product description", "Details before buying", "No sales copy", "Description on a removable panel"],
            ["Interior", "Rarely sees it", "The best part of the box", "Printed lid and colored insert"],
          ],
        },
      },
      {
        h: "Planning a display gift box step by step",
        body: [
          "Decide early whether this is a rigid box or a heavy folding carton, and whether a sleeve is involved, because both change the dieline, the budget and the shelf footprint.",
        ],
        list: { ordered: true, items: [
          "Measure the product and any extras, such as a card or a small accessory, together.",
          "Ask the retailer for the shelf depth and whether boxes will be faced or stacked.",
          "Choose rigid or heavy carton, and decide if a removable sleeve carries the retail copy.",
          "Plan the insert so the product sits centered and visible when the lid is lifted.",
          "Lay out the inside of the lid and the insert color before finalizing the outside.",
          "Approve a printed prototype and check it on a shelf and as a wrapped gift.",
        ] },
        link: { before: "When the product needs a fitted cavity, our ", text: "rigid boxes with custom inserts", href: "/rigid-boxes-with-inserts/", after: " show how the box and insert are built together." },
      },
      {
        h: "Details that make the gift side work",
        body: [
          "Once the shelf side is covered, the small details decide whether the box feels like a present. None of these add much to a run, and each one is noticed by the person who opens it.",
        ],
        list: { items: [
          "A printed message inside the lid, short and warm rather than salesy",
          "An insert in a color that frames the product rather than matching the board",
          "A slot or pocket for a message card",
          "A to and from panel on an unlaminated area",
          "No barcode, price label or stock code on any visible surface",
        ] },
        link: { before: "For gifts that do not need to sell from a shelf, our ", text: "custom gift boxes made to size", href: "/custom-gift-boxes/", after: " drop the retail panels and concentrate on the opening." },
      },
    ],
  },
  'display-mailer-boxes': {
    asks: [
      { q: "How do I stop the tear line on display mailer boxes opening in transit?", a: "The perforation needs enough uncut board between the slits to hold through sorting, stacking and drops, while still tearing cleanly by hand. Too many cuts and it splits in the van; too few and staff reach for a knife. Ask for a plain sample, ship it to yourself through your usual carrier and see how the line looks when it arrives." },
      { q: "Where should the shipping label go on display mailer boxes?", a: "On a panel that is removed or hidden when the box becomes a display, usually the top flap or the part that tears away. A carrier label stuck across the display face leaves adhesive and paper behind after it is peeled. Print a clear label area on the right panel so your packers use it every time." },
      { q: "How should products be packed in display mailer boxes so they face forward after opening?", a: "Pack them in the orientation they will be sold in, front labels toward the panel that will become the open face. Staff rarely rearrange stock once the box is opened, so whatever faces forward at packing is what shoppers see. A simple divider or a printed packing diagram inside the lid keeps your team consistent." },
      { q: "Can display mailer boxes be printed on the inside as well as the outside?", a: "Yes, and it is one of the main reasons to choose this format. The outside carries the brand and handling information for the journey. The inside back wall and floor become the backdrop once the front tears away, so print them as a display: brand, product name and a short message. Plan both sides on the same dieline." },
      { q: "What size should display mailer boxes be for a stockist's shelf?", a: "Start from shipping. Size the box tightly around the product quantity you send, because extra space costs freight on every box. Then check it fits a typical shelf depth for the shops you supply. If a few stockists have very shallow shelves, it is cheaper to agree a smaller pack for them than to make every box less efficient." },
      { q: "Can display mailer boxes be shipped inside another carton?", a: "They can, and for fragile products or long journeys it is often sensible. E-flute alone is a decent shipper for small packs, but an outer carton protects the printed display surfaces from scuffs, tape and labels. Several display mailers can travel together in one outer to a single stockist, which also keeps them clean." },
      { q: "How easy are display mailer boxes for store staff to open?", a: "They should open without tools in a few seconds. A printed pull tab or a clear tear here mark at the start of the line tells staff where to begin. If the tear line is hard to find, staff use a knife, which can cut product and leave a ragged edge on the display. Test the opening with someone who has never seen the box." },
      { q: "Do display mailer boxes need a header card?", a: "Not always. On a shelf, the raised back wall of the opened box often does the job of a header. On a counter, a fold-up flap that stands above the product helps the unit be seen from further away. Keep any header part of the same piece of board, so nothing needs assembling or can get lost in transit." },
      { q: "Can stockists reuse display mailer boxes after the stock sells?", a: "Some refill them with the next delivery, which works if your reorder pack fits the same opened tray. That is worth planning for if a stockist reorders regularly: the tray stays on the shelf and only the stock is replaced. A tray that has been handled for weeks will show wear, so send a fresh box from time to time." },
      { q: "Can display mailer boxes go through parcel carriers rather than freight?", a: "Yes. They are designed to travel as parcels, which is the point of using a mailer structure rather than a display unit that needs a pallet. Keep the weight per box sensible for one person to lift, and make sure the closure holds without relying on the tear line. Parcel networks are rough on corners, so test before a full rollout." },
    ],
    guide: [
      {
        h: "A box with two separate lives",
        body: [
          "A display mailer spends days as a parcel and then weeks as a small shop display. Each stage puts different demands on the same piece of board. Freight is paid on every box shipped, so the parcel stage wins when the two disagree, but the display stage still has to look deliberate.",
        ],
        table: {
          head: ["Stage", "Where the box is", "What it needs most"],
          rows: [
            ["Packing", "Your warehouse or packing table", "Fast to close, clear product orientation"],
            ["In transit", "Carrier vans, sorting hubs, stacks", "Strong closure, intact tear line, label space"],
            ["Arrival", "Stockist's back room", "Easy to identify, easy to open by hand"],
            ["On display", "Shelf or counter", "Printed interior, product facing forward"],
            ["Restock or disposal", "Back on the shelf or in recycling", "Tray reusable, board easy to flatten"],
          ],
        },
      },
      {
        h: "What makes a good tear line",
        body: [
          "The tear line is the one feature that separates this box from an ordinary mailer, and it is the one most likely to go wrong. It has to stay closed through a rough journey and then open neatly in a stranger's hands.",
          "Check each of these on a sample that has been shipped through a real carrier, not just one opened on a desk.",
        ],
        list: { items: [
          "The line holds through drops and stacking without splitting",
          "A clearly printed start point or pull tab shows where to begin",
          "The edge left behind is clean enough to be part of the display",
          "No product label or printed message crosses the line",
          "The shipping label area sits on the part that is removed",
          "The opened front leaves enough lip to stop products sliding out",
        ] },
        link: { before: "If you do not need the display stage, our ", text: "standard custom mailer boxes in E-flute", href: "/mailer-boxes/", after: " are simpler to make and close the same way." },
      },
      {
        h: "Setting up display mailers for a stockist program",
        body: [
          "Display mailers are usually part of a wholesale program: the same pack goes to many shops, often on repeat. Settling the details once makes every later order easier for your team and theirs.",
        ],
        list: { ordered: true, items: [
          "Fix a standard pack quantity that suits most stockists and their shelf depth.",
          "Size the box tightly around that quantity, with a divider if products can topple.",
          "Design the outside for transit and the inside as the display backdrop.",
          "Ship a plain sample through your usual carrier and open it as a stockist would.",
          "Write a short packing guide so every box leaves your hands the same way.",
          "Plan the reorder pack so it can refill an opened tray already on the shelf.",
        ] },
        link: { before: "Our ", text: "wholesale order guide on forecasting quantities", href: "/resources/wholesale-order-guide/", after: " helps you plan run sizes and reorder timing around a stockist program." },
      },
    ],
  },
}
