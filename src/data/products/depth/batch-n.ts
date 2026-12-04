import type { DepthMap } from './index'

export const depthN: DepthMap = {
  'chocolate-boxes': {
    asks: [
      { q: "How deep should each cavity be in chocolate boxes?", a: "Deep enough that the widest point of the piece sits just below the top of the insert, so the lid never rests on a chocolate. For most filled bonbons that means a cavity a little shallower than the piece is tall, with the shoulder held by the cavity wall. Send three or four finished pieces from different batches, because hand-finished chocolates vary in height more than people expect." },
      { q: "Should the insert in chocolate boxes be paperboard or molded pulp?", a: "Paperboard is the usual answer. It cuts cleanly to squares, rounds and domes, takes print, and keeps the whole pack in one material. Molded pulp absorbs knocks well, but its rough surface can mark tempered chocolate and it rarely looks good as the layer people see on opening. For unusual shapes, ask for a deeper or shaped board cavity before changing material." },
      { q: "Can one size of chocolate boxes hold different assortments?", a: "Yes, if every piece in the range fits the same cavity shape. A grid of round cavities will take domes, rounds and small squares, but a long bar-shaped praline or a heart will not sit flat in it. Many makers keep one outer and run two or three insert grids under it, so the printed box stays the same while the assortment changes." },
      { q: "Do chocolate boxes need a glassine pad on top of the pieces?", a: "A cut glassine or tissue pad laid over the insert stops pieces lifting out of their cavities if the box is turned over, and it gives a small reveal moment on opening. It is worth it for boxes that are posted or carried in a bag. For counter boxes opened at the shop, a well-fitted cavity usually does the job alone." },
      { q: "How do I keep chocolate boxes from smelling of the print or board?", a: "Chocolate picks up odor easily, so ask for low-odor inks and coatings and let printed stock air before packing. Store the flat boxes away from cleaning products, spices and coffee. If your pieces sit in the box for weeks, test a sealed sample with chocolate inside for a fortnight and taste it against a control." },
      { q: "Will chocolate boxes survive warm weather in transit?", a: "The box will, the chocolate may not. Board does nothing to keep chocolate cool. If you ship in warm months, the box goes inside an insulated mailer with cold packs, and the outer dimensions of the chocolate box should be planned around that shipper. A fitted cavity still matters, because softened pieces scuff even faster than firm ones." },
      { q: "What lid style works best for chocolate boxes?", a: "A two-piece lid and base gives the slow lift that people associate with a gift box. A sleeve over a tray is quicker to pack and lets you change the sleeve for different ranges. A hinged lid suits boxes that are opened, shared and closed again over several days. All three work with a fitted insert, so choose by how the box is opened." },
      { q: "Where should the ingredients list go on chocolate boxes?", a: "On the base or a back panel, not on the lid that does the gifting. Many makers put allergen and ingredient details on a printed menu card that sits under the lid, which also tells the recipient which piece is which. If the box is sold at retail, check what your market requires on the outer itself rather than on a loose card." },
      { q: "Can chocolate boxes have a window without spoiling the reveal?", a: "They can, but a window gives away the moment of opening, which is the whole point for many gift boxes. If you want one, keep it small and place it over a single row so the box still has something left to show. A window also lets light reach the chocolate, so it suits fast-selling counter boxes better than long shelf life." },
      { q: "How many chocolates can sit in one layer of chocolate boxes before the box needs two layers?", a: "There is no fixed number, but once a single layer gets wider than a hand can hold flat, the box flexes when lifted from one end and pieces shift. Larger assortments often work better as two layers with a divider card between them, which keeps the footprint giftable. Tell us the piece count and the size of a piece and we will propose both layouts." },
    ],
    guide: [
      {
        h: "Matching the box build to how the chocolates are sold",
        body: [
          "A box of four truffles handed across a counter and a box of thirty-six posted to a corporate client are different jobs, even when the print looks the same. What changes is how long the chocolates sit in the box, how far they travel and who opens it. That decides the lid, the insert material and whether you need a pad or a sealed outer.",
          "Start by naming the channel that sells most of your boxes, then build for that one. A box that is fine on the counter is often the one that comes back scuffed from the post.",
        ],
        table: {
          head: ["How it is sold", "Typical piece count", "Build we would start from"],
          rows: [
            ["Counter sale, opened the same day", "2 to 9 pieces", "Light tray and sleeve, board insert, no pad"],
            ["Boxed gift bought in store", "9 to 16 pieces", "Two-piece lid and base, fitted board insert, menu card"],
            ["Posted to a customer's door", "12 to 24 pieces", "Two-piece box, close insert, glassine pad, inside a mailer"],
            ["Corporate or event order", "4 to 12 pieces", "Sleeve over tray so the sleeve can carry each client's print"],
            ["Wedding or party favors", "1 to 4 pieces", "Small tuck or pillow style with a single cavity card"],
          ],
        },
        link: { before: "If you are choosing between board, pulp and foam cavities, our ", text: "insert guide on cavity tolerance and materials", href: "/resources/packaging-insert-guide/", after: " explains how each one holds a piece in transit." },
      },
      {
        h: "What the insert drawing needs to show",
        body: [
          "The outer box is drawn from the insert, so the insert drawing is where your chocolates get measured. Measure finished pieces, not the mold, because decorations, transfer sheets and hand-piped tops all add height. A few minutes with a caliper here saves a whole run of loose cavities.",
          "Send these details with your request and we can draw the grid and the outer together.",
        ],
        list: {
          items: [
            "Width, length and height of each piece shape, measured on finished chocolates",
            "How many of each shape go in one box, and where you want them placed",
            "Whether pieces sit in paper cups, which add a few millimeters all round",
            "The gap you want between cavities, so fingers can lift a piece out",
            "Whether a menu card or glassine pad sits on top of the insert",
            "If the box is two layers, how the divider card is lifted out",
          ],
        },
      },
      {
        h: "Packing a run of chocolate boxes without marking the pieces",
        body: [
          "Most scuffing happens on the packing bench, not in the van. Warm hands, a slightly tight cavity and pieces pushed in at an angle all leave marks on tempered chocolate. The order you pack in matters as much as the box.",
          "This is the sequence we suggest for a new box, using plain samples before the printed stock arrives.",
        ],
        list: {
          ordered: true,
          items: [
            "Pop open the outer and set the insert inside before any chocolate goes near it",
            "Place pieces with gloved hands or a fork, dropping them straight down into each cavity",
            "Check that no piece stands proud of the insert by laying a flat card across the top",
            "Add the glassine pad and menu card, then close the lid without pressing it down",
            "Turn one finished box upside down and shake it gently to see if any piece moves",
            "Leave a packed sample for a day in your shop conditions and inspect the pieces for marks",
          ],
        },
        link: { before: "Soft-touch, foil and embossing all behave differently on a gift lid, and our ", text: "packaging finishes guide compares each option", href: "/resources/packaging-finishes-guide/", after: " if you are still choosing how the lid should look and feel." },
      },
    ],
  },
  'cone-sleeves': {
    asks: [
      { q: "Which way should the seam face on cone sleeves?", a: "Away from the hand. Most people hold a cone with the fingers wrapped round the front and the thumb at the back, so the seam does best on the side facing the server's hand during the hand-over, then sitting to one side while eaten. Hold a filled sample the way your customers do and mark where the palm lands before you sign off the dieline." },
      { q: "Are cone sleeves supplied glued or flat?", a: "Both are possible. Glued sleeves arrive ready to drop a cone into, which suits a busy stall. Flat sleeves are wrapped and closed on site, take less room in a small trailer and let you wrap a cone that is already filled. If you choose flat, ask for a seal that closes quickly with greasy fingers, because that is how it will be used." },
      { q: "Can cone sleeves hold churros dipped in chocolate sauce?", a: "Yes, but plan for drips. Sauce runs down the churros and pools low in the cone, so the sleeve needs a greaseproof inner face over the whole area the hand covers. A sleeve that stops too high leaves sauce-soaked cone against the customer's fingers. Tell us if you pour sauce into the cone or serve it on the side." },
      { q: "How tall should cone sleeves be compared with the food?", a: "Tall enough to cover the part of the cone people hold, and short enough that the food stands clear above the rim so it can be eaten without biting the board. For fries that usually means the sleeve top sits a little below the food line. Crepes, which fold over the rim, need a shorter sleeve so the folded edge stays visible." },
      { q: "Do cone sleeves work with a stand or rack on the counter?", a: "They do if the sleeve sits firmly on the cone and stays put when the cone drops into a hole. Many stalls use a drilled board or wire rack to hold filled cones in a queue. Send us the hole diameter of your rack and we will check that the sleeved cone seats at a sensible height rather than dropping through or leaning sideways." },
      { q: "What print works on the outside of cone sleeves?", a: "Bold shapes and a short name read best, because the sleeve is curved and partly covered by a hand. Fine type and long slogans wrap out of sight. Keep the main mark on the panel opposite the seam, and leave the overlap area free of ink so the adhesive bonds to board rather than to a printed surface." },
      { q: "Will cone sleeves go soft if the food is very hot?", a: "Hot oil and steam soften untreated board in a few minutes, which is about the time it takes to eat. The greaseproof inner face is what keeps the board stiff enough to hold. If you serve straight from the fryer, test a sleeve with your hottest product and hold it for the full time someone would take to finish it." },
      { q: "Can cone sleeves be used for sweet crepes and savory fries on the same stall?", a: "One sleeve can serve both if the cone sizes are close, which saves on storage. Crepes are wider at the mouth, so check the fit with your crepe fold first. Some stalls run one sleeve shape and two print versions instead, which keeps the menu clear for customers in a queue." },
      { q: "How should I store cone sleeves at an outdoor event?", a: "In their banded bundles, in a sealed tub or crate, off the ground. Damp air at an evening event softens board and weakens the glue before the sleeve is even used. Take out only what you need for the next hour, and keep the open bundle away from the fryer, where steam and grease settle on everything." },
      { q: "Is a cone sleeve the container, or a wrap around a paper cone?", a: "Usually a wrap. The sleeve is a band that goes around a cone and carries the brand, gives grip and adds a greaseproof layer where the hand holds it. The food itself sits in the paper cone underneath, which is what keeps sauce off the customer. Tell us what cone you use now, so the band is cut to its diameter and depth." },
    ],
    guide: [
      {
        h: "What the menu means for the sleeve",
        body: [
          "A sleeve for a scoop of fries and a sleeve for a folded crepe look alike in a photo, but they are loaded differently. Fries push outward on the walls. A crepe sits mostly above the rim. Churros are long and stick out the top, so the sleeve does little more than hold them upright. Each one changes the height, the mouth size and where grease reaches.",
        ],
        table: {
          head: ["Menu item", "Where it loads the sleeve", "What to ask for"],
          rows: [
            ["Fries with a sauce on top", "Oil and sauce collect in the lower third", "Greaseproof face low enough to cover that zone"],
            ["Folded sweet or savory crepe", "Weight sits above the rim, edge folds over", "Wider mouth, shorter sleeve, print below the fold"],
            ["Churros with dipping sauce", "Long sticks lean against one side", "Taller back panel so the sticks stay upright"],
            ["Loaded fries or poutine", "Wet, heavy fill presses the seam", "Seam turned away from the grip, firmer board"],
            ["Fried chicken pieces", "Hot, heavy pieces press on the lower cone", "Firmer board and a mouth sized for the largest piece"],
          ],
        },
      },
      {
        h: "Sleeve checklist before the artwork goes on",
        body: [
          "The artwork is the easy part. These are the points that decide whether the sleeve stays closed through a meal, and every one of them is set on the dieline before a design is placed on it.",
          "Have a filled cone in your hand while you go through the list.",
        ],
        list: {
          items: [
            "Mouth diameter and depth, measured on the cone as you actually fill it",
            "Glued sleeve or flat sleeve closed on site",
            "Seam position relative to the hand that holds it",
            "An ink-free strip on the overlap so the glue keys to board",
            "The cone you wrap: its make, diameter and depth",
            "Rack or stand hole size, if cones wait in a holder",
          ],
        },
        link: { before: "When you lay the logo onto the curved template, the ", text: "dieline and artwork guide for packaging", href: "/resources/dieline-and-artwork-guide/", after: " shows how bleed and safe areas are set on a flat layout." },
      },
      {
        h: "Running sleeves through a busy service",
        body: [
          "A stall can turn out a cone every few seconds at peak, and a sleeve that slows the hand-over costs more than it saves. Set up the station so the sleeve is the quickest step, not the fiddly one.",
        ],
        list: {
          ordered: true,
          items: [
            "Break a bundle into stacks of about a dozen and keep them in a dry tray beside the fryer pass",
            "Open each sleeve with one squeeze before filling, so the mouth is round when the food goes in",
            "Fill to just below the rim, then add sauce in the center rather than along the wall",
            "Hand the cone over seam toward your own palm, so the customer takes the plain side",
            "Check the first cones of each service for grease coming through and soft patches on the seam",
          ],
        },
        link: { before: "If the menu includes loaded dishes that are too wet for a cone, compare them against our ", text: "nacho trays with deep wells", href: "/nacho-trays/", after: " before you settle the menu packaging." },
      },
    ],
  },
  'donut-boxes': {
    asks: [
      { q: "How much headroom do donut boxes need above a frosted or topped donut?", a: "Measure your tallest donut from the base to the highest sprinkle, cream swirl or cereal topping, then add a clear gap so the lid never touches it, even when the box bows slightly in the middle. Raised yeast donuts with piped tops need far more height than a flat glazed ring. Size for the tallest item on your menu, not the average one." },
      { q: "Can donut boxes carry a mix of filled, glazed and topped donuts?", a: "Yes, and most do. The trouble is that a filled donut can leak jam or custard from its piping hole and a glazed one sticks to anything next to it. A simple fold-up divider card or a row of paper cups keeps the varieties apart. Tell us your usual mix and we can suggest a layout that keeps the sticky ones separate." },
      { q: "Is a window useful on donut boxes?", a: "A window shows the selection before anyone opens the lid, which helps at office meetings and on a shop counter. Keep it well clear of the donut tops, because glaze that touches the film is just as messy as glaze that touches board. A window also slightly weakens the lid, so a wide dozen box needs a firmer board to make up for it." },
      { q: "How do donut boxes stay flat when several are stacked for an office order?", a: "The lid has to carry the weight of the boxes above without sagging onto the donuts. A wide dozen box is the hardest case, since the span across the middle is long and unsupported. A slightly heavier lid board, or a box with a raised center fold, keeps the top flat. Ask for a stacking test on samples if you regularly deliver four or more boxes at once." },
      { q: "Do donut boxes need to be grease-resistant inside if the donuts sit on paper?", a: "A sheet of bakery paper helps, but fried dough sheds oil from every side, including where it touches the walls. Oil that reaches untreated board shows as dark spots on the outside within an hour or two. A grease-resistant inner surface on the base and walls is what keeps the box presentable for the customer who carries it into an office." },
      { q: "What closure works best on donut boxes?", a: "A tuck flap at the front is quick and reopens cleanly, which suits boxes that are opened and closed through a morning. A lock tab holds better when the box is carried at an angle or swung from a hand. Avoid closures that need two hands and some force, because staff close dozens of these at peak with sticky fingers." },
      { q: "Can donut boxes have a carry handle?", a: "A punched handle or a fold-up handle on the lid works for half-dozen boxes. On a full dozen the box is wide and swings, which tips donuts toward one end, so customers usually carry those flat on an open hand. If your customers walk any distance, a handle on a smaller box is safer than a handle on a large one." },
      { q: "What should I print on donut boxes for office deliveries?", a: "The lid faces up on a meeting table for hours, so it is the place for the brand, the shop website and an ordering phone line. A small flavor key printed inside the lid helps people choose without picking each donut up. Keep heavy ink coverage off the inside surfaces that touch the food." },
      { q: "How do I stop donut boxes from going soft on a humid morning?", a: "Pack donuts once they have cooled a little, since a hot donut gives off steam that softens the lid from inside. Store flat box stock somewhere dry rather than beside the fryer or proofer. If your bakery is humid all day, ask about a moisture-resistant coating on the board, which helps the lid keep its shape." },
      { q: "Are donut holes or mini donuts packed in the same donut boxes?", a: "They can be, but small rounds roll about in a box made for full-size rings. A smaller box, a divider, or a deeper tray with a paper cup works better. Many shops order a separate small box size for minis and holes so they reach the customer in place rather than piled in one corner." },
    ],
    guide: [
      {
        h: "Box sizes for the way donuts are actually ordered",
        body: [
          "Donut orders tend to come in a few fixed counts, and the box sizes should follow them. Ordering one big box for everything means half-dozen orders slide around in a dozen box, while trying to squeeze a mixed dozen into a tight box crushes the tallest toppings.",
          "Pick two or three sizes that cover most orders and keep stock of each.",
        ],
        table: {
          head: ["Order", "Layout in the box", "Points to watch"],
          rows: [
            ["Single or pair", "One row, small tuck box or bag", "Glaze contact with the lid in a tight box"],
            ["Half dozen", "Two rows of three", "Height for raised and filled donuts"],
            ["Dozen", "Three rows of four, wide and shallow", "Lid sag across the span when stacked"],
            ["Mixed minis or holes", "Smaller tray with cups or a divider", "Rolling and clumping in transit"],
            ["Large office order", "Several dozen boxes stacked flat", "Bottom box lid carrying the weight above"],
          ],
        },
        link: { before: "If you also bake cookies, the stacking and sliding problems are different, and our ", text: "custom cookie boxes for bakery counters", href: "/cookie-boxes/", after: " are built around keeping cookies from chipping in transit." },
      },
      {
        h: "Settle these before you order donut boxes",
        body: [
          "Most donut box problems trace back to a measurement taken on the wrong donut or a board chosen for looks alone. A few decisions up front save the half-inch mistake that the whole run then carries.",
        ],
        list: {
          items: [
            "Height of your tallest topped or filled donut, measured after finishing",
            "Number of donuts per box and how they are arranged",
            "Window or plain lid, and where the window would sit",
            "Grease-resistant inner surface on base and walls",
            "Tuck flap or locking closure, based on how the box is carried",
            "Whether stacked office orders need a firmer lid board",
          ],
        },
      },
      {
        h: "A fair trial before the printed run",
        body: [
          "Donut boxes are cheap to test and costly to get wrong at volume, because every box in a run carries the same height. Use plain samples through one real trading morning.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill a sample box with your tallest and stickiest donuts, not the easy ones",
            "Close it, stack three more boxes on top and leave it for an hour",
            "Open it and check the lid underside for glaze, sprinkles or cream",
            "Carry a box at an angle for a few minutes, as a customer would, and check for sliding",
            "Look at the outside of the base for grease spots after a couple of hours",
            "Adjust height or board, then approve the dieline for print",
          ],
        },
        link: { before: "For what a plain sample tells you compared with a printed prototype, see the ", text: "packaging sampling guide and its sample types", href: "/resources/packaging-sampling-guide/", after: " before you request one." },
      },
    ],
  },
  'french-fry-boxes': {
    asks: [
      { q: "What is the difference between a fry scoop and a fry carton in french fry boxes?", a: "A scoop is open at the top with a taller back panel, filled with a fry scoop tool in one movement and handed straight over. A carton has a closing lid and suits delivery bags, where fries need to stay in place. Scoops keep fries crisper because steam leaves freely. Cartons need vent holes or a loose lid to come close." },
      { q: "How many portion sizes of french fry boxes does a counter need?", a: "Most counters run two or three: a small side, a regular, and a large or sharing size. Each size should look full when filled to your standard portion, because a half-empty box reads as stingy even when the weight is right. Weigh your portions first, then size each box so the fries stand a little above the rim." },
      { q: "Do french fry boxes need a sauce pocket?", a: "Some operators like a fold-out ledge or a small pocket on the side that holds a dip pot, so customers can eat and dip with one hand. It adds a fold and some board, and it only works if the dip pot you use fits it snugly. Send us the pot diameter and we will check whether a pocket is worth adding." },
      { q: "Will french fry boxes keep fries crisp in a delivery bag?", a: "Better than a closed clamshell, but not as well as eating at the counter. Inside a sealed delivery bag the steam has nowhere to go, so vents in the box help only if the bag itself is not airtight. Pack fries last, place them on top of the bag rather than under hot burgers, and leave the lid loosely tucked." },
      { q: "Can french fry boxes stand up on their own on a tray?", a: "A scoop with a flat, square base stands well and can be lined up on the pass while orders are assembled. A tapered scoop with a narrow base tips over when it is filled high. If your staff set boxes down before handing them over, ask for a wider base footprint, even on the smaller sizes." },
      { q: "What board weight do french fry boxes really need?", a: "Fries are light, so heavy board adds cost without helping. A grease-resistant board in the middle of the usual range holds a full portion upright. Go firmer only for a large sharing size that gets picked up by one corner, or for loaded fries with cheese and sauce, which are far heavier and wetter than plain fries." },
      { q: "Should french fry boxes be printed inside as well as outside?", a: "Usually not. Inside print touches hot, oily food and adds ink coverage where you least want it. The outside back panel is the part people see while eating and the part that shows in photos. If you want a pattern inside, keep it to the top edge above the fry line, where food rarely rests." },
      { q: "Are french fry boxes suitable for sweet potato fries and wedges?", a: "Sweet potato fries hold more moisture and go soft faster, so airflow matters even more for them. Wedges are heavier and bulkier, so a wider scoop with a slightly firmer board suits them better than a tall narrow one. If your menu has several fry types, size each box for the one with the most volume per portion." },
      { q: "How do I keep french fry boxes ready at the fryer without grease marking them?", a: "Keep the flat or nested stock on a shelf away from the fryer basket, and only bring out what you need for the next rush. Oil mist settles on anything near a fryer and leaves marks on the print before the box is even filled. A covered dispenser or a lidded tub beside the pass keeps the stock clean." },
      { q: "Do french fry boxes work for loaded fries with toppings?", a: "Plain scoops are built for dry fries. Loaded fries with cheese, gravy or chili put liquid in the bottom, which softens a scoop and runs out of any seam that is not sealed. For those, a tray or a deeper carton with a grease-resistant base is the safer choice, and the open top still lets steam escape." },
    ],
    guide: [
      {
        h: "Scoop, carton or tray for each kind of fry order",
        body: [
          "The right box depends less on the fries and more on where they are eaten. A scoop handed across a counter needs nothing more than an open top and a stable base. The same fries going into a delivery bag need a lid that stays shut and holes that let steam out. Loaded fries are a different product altogether.",
        ],
        table: {
          head: ["Order type", "Box style", "Why it suits"],
          rows: [
            ["Eaten at the counter or table", "Open scoop with tall back panel", "Steam escapes, brand faces the customer"],
            ["Walk-away at a stadium or fair", "Scoop with a flat base and firm sides", "Holds shape when carried and set down"],
            ["Delivery or drive-through bag", "Carton with vents and a tuck lid", "Stays closed but lets moisture out"],
            ["Loaded fries with sauce or cheese", "Shallow tray or deep grease-resistant carton", "Contains liquid and is eaten with a fork"],
            ["Kids meal or small side", "Small scoop sized to the portion", "Looks full without overfilling the bag"],
          ],
        },
        link: { before: "If you want a round, cup-shaped container instead of a scoop, have a look at our ", text: "printed french fry cups for counters", href: "/french-fry-cups/", after: " and compare the two in your fry station." },
      },
      {
        h: "Sizing fry boxes to your portions",
        body: [
          "Fry box sizes are quoted in ounces of fries, but what counts is how your own cut fills the box. A shoestring fry packs much denser than a thick steak fry, so the same weight looks very different in the same scoop.",
          "Weigh three portions of each size on your own line, tip them into a sample box, and look at it from the customer's side of the counter.",
        ],
        list: {
          items: [
            "Portion weight for each size on your menu",
            "Fry cut: shoestring, regular, crinkle, steak or wedge",
            "How far above the rim you want the fries to stand",
            "Base width that will stand on your pass without tipping",
            "Whether the large size is shared and picked up by one corner",
            "Vents or a sauce pocket, if your service needs them",
          ],
        },
      },
      {
        h: "Taking fry boxes from sample to service",
        body: [
          "A fry box is filled hundreds of times a shift, so it has to work in the hand of a busy cook, not just look good in a mock-up. Run the samples through a real service before you approve the print.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill each sample size with your normal scoop and check the fries stand at the right height",
            "Set filled boxes down on the pass and see whether any tip over",
            "Pack one carton into a delivery bag and open it after fifteen minutes to check crispness",
            "Hold a filled scoop for five minutes and look for soft spots or grease at the base",
            "Confirm the logo sits high on the back panel where it shows while eating",
          ],
        },
        link: { before: "Fry boxes often run on short reorder cycles, and the ", text: "comparison of printing methods for packaging", href: "/resources/printing-methods-guide/", after: " explains how run length changes which press route makes sense." },
      },
    ],
  },
  'frozen-food-boxes': {
    asks: [
      { q: "What should frozen food boxes say about cooking instructions?", a: "Put clear instructions on a back or side panel, with microwave and oven methods separated if you offer both, and include the step about removing the box or film before heating if that applies. Keep the type size readable through frost on the panel. Buyers often find their instructions crowded once nutrition panels and barcodes are placed, so lay them out early." },
      { q: "Can frozen food boxes go in the microwave or oven?", a: "That depends on the board, the coating and the inner tray, not on the carton style. Many frozen cartons are only the outer sleeve and the food sits in a separate tray that does the heating. If you want the carton itself to go in an oven or microwave, say so at quote stage, because it changes which board and coatings are suitable." },
      { q: "How do frozen food boxes stack in a chest freezer compared with an upright one?", a: "In a chest freezer, cartons lie flat and are stacked several deep, so the bottom layer carries weight and the top panel is what shoppers see. In an upright door cabinet, cartons stand on edge and face out like a book spine. Ask the retailer which cabinet you are going into, because it decides which panel carries the main design." },
      { q: "Do frozen food boxes need a tear strip or a tuck end?", a: "A tuck end is cheaper and fine for cartons that are opened once. A tear strip or perforated opening helps when hands are cold and the carton is stiff, and it stops people ripping the side panel that carries the cooking instructions. If your product is sold to busy home cooks, an easy opening is worth considering." },
      { q: "How long can printed frozen food boxes sit in storage before filling?", a: "Flat cartons store well in a dry, room-temperature space. Problems start when stock is kept in a damp loading area or next to cold rooms, where it picks up moisture before it ever reaches the line. Keep flat stock wrapped until use and bring it to the packing room temperature before running it." },
      { q: "Should the product be sealed in a bag inside frozen food boxes?", a: "For most foods, yes. The carton presents and protects against crushing, while an inner bag or sealed tray stops freezer burn and keeps the food from touching the board. A carton on its own does not seal out air. Tell us what the inner pack is, because it sets the internal dimensions of the carton." },
      { q: "Will barcodes on frozen food boxes still scan through frost?", a: "Light frost is usually fine, but heavy frost or condensation on a glossy surface can cause misreads at the till. Place the barcode on a panel that is less likely to sit against the freezer wall, print it with strong contrast, and keep it away from folds. Test scans on a carton taken straight out of a freezer." },
      { q: "Can frozen food boxes have a window to show the food?", a: "They can, though frozen food rarely looks its best through a window, since ice crystals and frost cloud the view. A good photograph on the front panel usually sells better. If you do want a window, ask about a film that copes with cold and condensation, and expect the window area to fog when the carton is first taken out." },
      { q: "Do frozen food boxes need a shipper case for distribution?", a: "Yes, nearly always. Retail cartons travel in corrugated shipping cases on pallets in cold chain trucks. Tell us how many cartons go in each case and the case dimensions your distributor uses, so the carton size fits that case without gaps that let cartons shift or crush during handling." },
      { q: "What happens to frozen food boxes if the cold chain breaks?", a: "If a pallet thaws and refreezes, the cartons get wet and then freeze again, which is the worst case for both board and ink. Coated board and cold-tolerant glue give the best chance of the carton still looking presentable. The food safety decision is a separate question for you and your distributor, but the carton should not be the first thing to fail." },
    ],
    guide: [
      {
        h: "Where frozen cartons lose their looks",
        body: [
          "A frozen carton goes through several temperature changes before anyone buys it: from the filling room to the blast freezer, into a truck, onto a back-room trolley, and into the store cabinet. Each move between cold and warm puts moisture on the board. The table shows where that happens and what holds up.",
        ],
        table: {
          head: ["Stage", "What the carton goes through", "What protects it"],
          rows: [
            ["Packing and blast freezing", "Warm carton meets very cold air", "Glue that stays flexible when cold"],
            ["Truck and cold store", "Long periods in stacked cases", "Carton sized to fill the shipping case"],
            ["Restocking from the back room", "Cases sit in warm air for a while", "Moisture-resistant outer coating"],
            ["Freezer cabinet display", "Frost builds on the front panel", "Inks and finish suited to repeated condensation"],
            ["Shopper's basket and car", "Carton sweats on the way home", "Coated board that does not soften quickly"],
          ],
        },
        link: { before: "For how coated board, kraft and barrier films compare under moisture, the ", text: "packaging material guide covers paperboard grades", href: "/resources/packaging-material-guide/", after: " and which failure each one is suited to." },
      },
      {
        h: "What to send for a frozen carton quote",
        body: [
          "A frozen carton is defined as much by the cold chain as by the food. Without these details we would be guessing at the coating and the adhesive, which is exactly where frozen packaging goes wrong.",
        ],
        list: {
          items: [
            "Inner pack type and size: sealed tray, pouch or bag",
            "Whether the carton is heated in a microwave or oven",
            "Chest freezer or upright cabinet display",
            "Cartons per shipping case and the case size",
            "Panels needed for cooking steps, nutrition facts and barcode",
            "How long the product sits in the freezer before sale",
          ],
        },
      },
      {
        h: "Running a freezer test on samples",
        body: [
          "Cold on its own is easy. The test that matters puts the sample through the warm and wet moments it will meet in real distribution.",
          "Use printed prototypes if you can, because the ink is part of what you are testing.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill several cartons with real product and close them as your line would",
            "Freeze them overnight at your normal storage temperature",
            "Take them out for twenty minutes in a warm room, then put them back, and repeat several times",
            "Check the glued seams for cracking and the print for lifting or crazing",
            "Scan the barcode on a carton straight out of the freezer",
          ],
        },
        link: { before: "If you also sell scoop-shop or take-home desserts, our ", text: "ice cream packaging with exterior barrier coating", href: "/ice-cream-packaging/", after: " deals with the faster sweating that happens at the counter." },
      },
    ],
  },
  'hot-dog-boxes': {
    asks: [
      { q: "Should hot dog boxes be open trays or closed clamshells?", a: "An open tray suits stadiums and stalls where the hot dog is eaten within a minute or two. A closed clamshell suits takeaway and delivery, where the box gets carried in a bag and needs to keep toppings inside. Clamshells hold steam, which softens the bun, so they work best for short trips rather than long deliveries." },
      { q: "How long should hot dog boxes be for a footlong?", a: "Measure the longest dressed hot dog, bun included, and add room at each end so the bun is not pushed against the wall. Footlongs vary a lot by bakery, so measure your own buns. A box that is too tight squashes the ends, and one far too long lets the hot dog slide and pile toppings at one end." },
      { q: "Can hot dog boxes hold two hot dogs side by side?", a: "Yes, as a wider box with a center fold or a raised divider that keeps them apart. Without a divider, two dressed hot dogs roll together and toppings mix. A twin box is common for combo deals and family orders. Check the width with two of your fullest builds, since chili and slaw make a hot dog much wider than the bun alone." },
      { q: "Will hot dog boxes hold chili and cheese without leaking?", a: "Only if the base and the lower corners resist grease and liquid. Chili and cheese sauce run to the low end of the box, so that corner needs to stay sealed and firm. A small wall at each end helps contain the run-off. For very wet builds, ask us to look at a deeper tray-style box instead." },
      { q: "Where should the logo go on hot dog boxes?", a: "On the long side panel facing the customer, since the lid of a clamshell is usually open while eating and the base is never seen. That panel is a narrow strip, so short names and bold marks read better than detailed artwork. If the box is closed for delivery, the lid top becomes the second panel worth printing." },
      { q: "Can hot dog boxes include space for fries or chips?", a: "A combo box with a hot dog channel on one side and a pocket for fries or chips on the other is possible, though it makes the box wider and changes how it is held. Keep the fries pocket away from the sauce channel, or the fries soak up whatever runs off. Test it with your full combo before committing." },
      { q: "Do hot dog boxes need to be grease-resistant if the hot dog is wrapped in foil?", a: "A foil or paper wrap keeps most sauce in, and then the box needs less protection. Many vendors still prefer a grease-resistant board, because wraps tear and mustard finds its way out. If you always wrap, tell us, and we can look at a lighter build that still keeps the box clean." },
      { q: "How do vendors store hot dog boxes on a cart?", a: "Flat and in a closed bin, away from the steamer and the grill. Steam softens board, and grease from the griddle settles on open stacks. Keep a small working stack open at the serving side and the rest sealed. A box that folds up in one quick movement matters more on a cart than almost anything else." },
      { q: "Are hot dog boxes different from hot dog trays?", a: "A box has walls on all sides and often a lid, so it can be carried and closed. A tray is open and shallow, made to hold the hot dog for a minute while it is eaten. Trays are quicker to serve from and cheaper, boxes travel better. Many stalls use both, trays for eating on site and boxes for takeaway." },
      { q: "Can hot dog boxes be used for sausages in buns at a barbecue event?", a: "Yes. Grilled sausages are often thicker and greasier than frankfurters, so check the width and give the base good grease resistance. Onions and sauces add height, so make sure a closed box still shuts over a full build. A short trial at an event tells you more than measuring a plain sausage." },
    ],
    guide: [
      {
        h: "Builds that test the box",
        body: [
          "The sausage is rarely the problem. The toppings are. A plain hot dog with mustard barely marks the board, while chili, cheese and slaw put liquid into the box that runs to whichever end is lower. Size and specify the box for the messiest build you sell, not the plain one.",
        ],
        table: {
          head: ["Build", "What goes wrong", "Box detail that helps"],
          rows: [
            ["Plain with mustard and ketchup", "Very little; sauce stays on the bun", "Light grease-resistant board"],
            ["Chili cheese dog", "Sauce pools at the low end", "End walls and a sealed corner"],
            ["Slaw and onion topped", "Toppings spill over the sides", "Taller side walls along the length"],
            ["Footlong or jumbo", "Box bends in the middle when lifted", "Firmer board along the base"],
            ["Twin hot dog combo", "Two builds roll together", "Center divider or raised fold"],
          ],
        },
        link: { before: "If most of your customers eat on the spot and need no lid, our ", text: "open hot dog trays for quick service", href: "/hot-dog-trays/", after: " may be the simpler format for that part of the menu." },
      },
      {
        h: "Measurements to take before quoting",
        body: [
          "Hot dog boxes are long and narrow, so small errors in width or length show up quickly. Measure on a fully dressed hot dog, straight off the line, and send the numbers with a photo of your fullest build.",
        ],
        list: {
          items: [
            "Bun length and width, for each hot dog size you sell",
            "Height of the tallest topped build",
            "Open tray, clamshell or combo box with a side pocket",
            "Whether hot dogs are wrapped before boxing",
            "Single or twin layout",
            "How the box is carried: hand, tray or delivery bag",
          ],
        },
      },
      {
        h: "From a test service to a full order",
        body: [
          "An event or a busy lunch is the best test for a hot dog box. Ask staff for honest feedback on how it folds and closes, because they are the ones who will handle every box.",
        ],
        list: {
          ordered: true,
          items: [
            "Serve your messiest build in a plain sample box for one shift",
            "Tilt a filled box the way a customer walking away would, and watch where sauce goes",
            "Lift it by one end after a few minutes and check the corner for softening",
            "Time how long it takes staff to fold and close the box",
            "Adjust walls, board or length, then place the printed order",
          ],
        },
        link: { before: "Vendors who serve at events through the year should read the ", text: "advice on ordering custom packaging in bulk", href: "/blog/how-to-order-custom-packaging-in-bulk/", after: ", which covers staging deliveries and storing stock between events." },
      },
    ],
  },
  'ice-cream-packaging': {
    asks: [
      { q: "Do I need a lid on ice cream packaging for take-home pints?", a: "Yes. A take-home tub needs a lid that seats firmly so it does not pop off in the freezer when the contents expand slightly or when the tub is knocked. A press-on paper lid works for most shops. If the tub travels far or sits in a retail freezer for weeks, ask about a tighter lid fit or a tamper seal." },
      { q: "Can ice cream packaging be filled with hard ice cream straight from the cabinet?", a: "It can, but scooping hard ice cream presses against the wall, and a thin wall can bend or split at the seam. Soft-serve and freshly churned ice cream fill more easily. If your staff pack pints from a hard-frozen cabinet, choose a slightly firmer wall and check the seam on samples." },
      { q: "How do I stop the lid of ice cream packaging sticking to the product?", a: "Leave a small gap between the fill line and the lid. Ice cream that touches the lid freezes onto it, and it tears when the lid comes off. A sheet of parchment laid on top before closing also helps. Fill the tub to the same line each time; a printed fill mark on the inside helps staff." },
      { q: "What is the best size range of ice cream packaging for a scoop shop?", a: "Most shops sell a single serve cup, a take-home pint and sometimes a larger family size. Four steps by volume is usually plenty: small cup, medium, pint and quart. Too many sizes confuse the counter and tie up storage. Match each size to a price point on your menu and drop sizes that rarely sell." },
      { q: "Will the print on ice cream packaging smudge in the customer's hand?", a: "It will if the ink sits on top of the board with no protection, because the tub is wet within seconds of leaving the cabinet. The print needs to sit beneath a barrier coat. Rub a sample tub with a damp thumb straight out of the freezer to check before you approve the run." },
      { q: "Can ice cream packaging go in a delivery bag?", a: "Yes, for short trips, in an insulated bag. Ice cream starts to soften quickly, and a soft product puts more moisture on the pack. Keep the lid tight and pack the tub upright. For long delivery routes, ask your courier about dry ice or cold packs, and keep the tub away from hot food in the same bag." },
      { q: "How should flavor labels work across ice cream packaging?", a: "Many shops print one generic tub design and add a flavor sticker or a stamped panel. That keeps the printed run efficient while flavors change weekly. If you use stickers, choose a label stock that holds on a cold, damp surface, or ask us to leave a clean panel area where the label will stick properly." },
      { q: "Is ice cream packaging different for gelato or sorbet?", a: "Gelato is denser and usually served softer, so tubs are often smaller and filled closer to the top. Sorbet melts more quickly and leaks sugary liquid if the seam is not sealed. Both need the same outer barrier against condensation. Tell us what you serve most, because it can change the size steps and the lid fit." },
      { q: "Can ice cream packaging show nutrition and allergen information?", a: "Yes, on the side wall or base. Allergens such as nuts and milk matter a lot in ice cream, and many shops add a flavor-specific allergen sticker on top of a generic printed tub. If you sell through grocery stores, check the labeling rules for that channel before finalizing the layout." },
      { q: "What should I ask about ice cream packaging for a retail freezer?", a: "Ask how the tub stacks, how the lid holds in a deep freezer, and whether the outer coating copes with repeated frost. Retail tubs spend longer in the cold and get handled by shoppers who put them back. Stackable lids and a strong rim stop crushed tubs at the bottom of a pile." },
    ],
    guide: [
      {
        h: "Picking the right ice cream pack for each sale",
        body: [
          "A scoop eaten at the counter and a pint taken home for the weekend need different packs, even if they carry the same brand. Use the table to match each sale to a pack style before you think about artwork.",
        ],
        table: {
          head: ["Sale", "Pack", "What matters most"],
          rows: [
            ["Single scoop eaten on site", "Small cup with spoon", "Grip and a coating against drips"],
            ["Take-home pint", "Tub with a press-on lid", "Lid fit and space between fill and lid"],
            ["Family size for a party", "Quart tub or carton", "Wall strength when full and frozen hard"],
            ["Retail freezer range", "Printed tubs with stackable lids", "Frost-resistant outer coat and a strong rim"],
            ["Ice cream sandwiches or bars", "Folding carton or sleeve", "Moisture resistance across a wide flat panel"],
          ],
        },
        link: { before: "For single serves at the counter, our ", text: "ice cream cups with lids", href: "/ice-cream-cups-with-lids/", after: " are made for the small cup sizes most scoop shops sell." },
      },
      {
        h: "The two minutes after the freezer",
        body: [
          "Almost every complaint about ice cream packaging comes from what happens just after purchase. The tub leaves a cold cabinet, meets warm air, and sweats. The customer then carries it in a warm hand, to a car, maybe to a second shop. The pack needs to stay firm and the print readable through all of that.",
          "These points belong on any specification for a pack that leaves the shop.",
        ],
        list: {
          items: [
            "An exterior barrier coat over the printed surface",
            "A rim and lid that hold when the tub is squeezed",
            "Seams that stay sealed when the contents start to soften",
            "A grip area on the wall clear of fine print",
            "A fill line that leaves space below the lid",
          ],
        },
      },
      {
        h: "Testing a new tub before it goes on sale",
        body: [
          "A desk check will not show how a tub behaves when it sweats. Run a simple test at the counter with plain samples and your own product.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill tubs with your hardest and softest flavors to your normal fill line",
            "Put lids on and freeze them overnight in your display cabinet",
            "Take one out and hold it in a warm hand for two minutes",
            "Rub the print with a damp thumb and check the wall for softening",
            "Open a lid after a day to see if ice cream has frozen onto it",
            "Approve the print only once the coating and lid fit have passed",
          ],
        },
        link: { before: "If you are weighing coated paperboard against other substrates, the ", text: "retail packaging materials comparison for growing brands", href: "/blog/retail-packaging-materials-compared-for-growing-brands/", after: " sets out the trade-offs plainly." },
      },
    ],
  },
  'kraft-meal-boxes': {
    asks: [
      { q: "Can kraft meal boxes have more than one compartment?", a: "Yes, with a divider panel folded into the box. Two compartments are common, one for a main and one for a side, and three are possible in a larger box. The divider must reach all the way to the lid, otherwise sauce goes over the top. Tell us what goes in each section so we can size them." },
      { q: "Do kraft meal boxes go in the microwave?", a: "That depends on the coating, the glue and any metal parts such as a wire handle, so do not promise it to customers until you have checked. If reheating in the box is part of your offer, say so at quote stage so the board and coating are chosen with that in mind, then test a sample with your own dishes before printing any reheating advice on the lid." },
      { q: "How do kraft meal boxes hold up in a meal-prep fridge for several days?", a: "Fridge moisture slowly softens untreated board, especially around wet foods. A coated inside surface keeps the box firm for longer. Meal-prep services often pack food in a sealed inner tray and use the kraft box as an outer, which keeps the look and avoids a soft box on day three." },
      { q: "Will kraft meal boxes stay closed in a delivery bag?", a: "A lock tab or tuck closure holds better than a lid that simply rests. Hot food puffs out steam, which can lift a loose lid. Pack the box flat in the bag and do not stack heavy items on top. A label across the closure also works as a tamper seal for delivery." },
      { q: "Can kraft meal boxes hold rice and curry together?", a: "Rice and curry is the classic test for a meal box. Without a full-height divider, the sauce soaks into the rice before it arrives. With one, the two stay apart until the customer mixes them. Make sure the base resists grease too, since curry oil marks untreated kraft quickly." },
      { q: "What print looks best on kraft meal boxes?", a: "One or two dark colors usually look best on brown kraft, because light colors and fine photographs lose contrast on the brown surface. A simple logo on the lid and a short line on the side are enough. If you want bright color, ask about a white kraft board or a printed label instead." },
      { q: "Are kraft meal boxes vented for hot food?", a: "Small vents in the lid let steam out and stop fried food going soft, while keeping heat in for longer than an open box. A meal with sauce needs fewer vents than one with crispy sides. Tell us what is in the box and we can suggest where vents should go, or leave them off for wet dishes." },
      { q: "How deep should kraft meal boxes be?", a: "Deep enough that the food does not touch the lid, but not so deep that a small portion looks lost. Plated meals with stacked toppings need more depth than flat dishes. Measure your fullest portion, and remember that customers judge the meal partly by how full the box looks when opened." },
      { q: "Can kraft meal boxes include a cutlery slot or napkin pocket?", a: "A small slot or pocket on the lid can hold a fork and napkin, which helps delivery orders. It adds a fold to the dieline and a little more board. It also has to stay clean, so keep it on the outside of the lid, away from steam and sauce." },
      { q: "Do kraft meal boxes stack well for catering?", a: "Flat lids stack well as long as the box is not overfilled. For catering where boxes sit in piles before serving, a firmer board or a lid with a slight rim helps the bottom boxes keep their shape. Ask for a stacking test if you deliver large group orders." },
    ],
    guide: [
      {
        h: "Laying out compartments for different meals",
        body: [
          "The compartments in a meal box should follow the meal, not a standard layout. A rice dish needs one large section and one small one for sauce. A meal-prep box often needs three sections for protein, grain and vegetables. Getting the layout right is what keeps each part tasting the way it left the kitchen.",
        ],
        table: {
          head: ["Meal", "Compartment layout", "Divider note"],
          rows: [
            ["Rice with curry or stew", "Two sections, larger for rice", "Full-height divider so sauce stays out of the rice"],
            ["Meal-prep protein, grain and veg", "Three sections in a wider box", "Dividers at lid height on every side"],
            ["Burger with salad side", "Two sections, burger side deeper", "Divider keeps dressing away from the bun"],
            ["Pasta with garlic bread", "One main section and a narrow strip", "Bread kept dry on a raised strip"],
            ["Single plated dish", "No divider", "Depth and vents matter more than layout"],
          ],
        },
        link: { before: "If your menu leans toward cold dishes and dressed greens, our ", text: "custom salad boxes for cold meals", href: "/salad-boxes/", after: " are designed around those instead of hot mains." },
      },
      {
        h: "Specifying the box for your kitchen",
        body: [
          "Meal boxes go wrong when the kitchen and the person ordering the packaging are not in the same room. Bring the chef or the packing team into this list, since they know which dishes are wet and how they are packed at speed.",
        ],
        list: {
          items: [
            "Wet and dry parts of each dish on the menu",
            "Number of compartments and their sizes",
            "Coated or uncoated kraft inside, based on grease and moisture",
            "Vents for crispy food, or none for saucy food",
            "Closure that holds through delivery",
            "Whether the box is reheated by the customer",
          ],
        },
      },
      {
        h: "Running a packing trial with your menu",
        body: [
          "Test the box with your actual dishes during a busy service, not a quiet afternoon. A box that works with careful hands can fail when the line is moving fast.",
        ],
        list: {
          ordered: true,
          items: [
            "Pack your wettest and your most crispy dish in sample boxes",
            "Leave them closed for the time of an average delivery",
            "Open them and check that sauce stayed in its section",
            "Look at the base and corners for grease or soft spots",
            "Check the closure stayed shut when the box was carried in a bag",
            "Make changes, then approve the dieline for print",
          ],
        },
        link: { before: "If you plan to print an eco claim on the lid, the ", text: "sustainable packaging guide on defensible claims", href: "/resources/sustainable-packaging-guide/", after: " explains what each claim means and what evidence it needs." },
      },
    ],
  },
  'macaron-boxes': {
    asks: [
      { q: "Should macarons lie flat or stand on edge in macaron boxes?", a: "Standing on edge in a row is the classic look and fits more macarons in a narrow box, with each shell supported by its neighbors through the insert walls. Lying flat in a grid shows the tops and suits decorated macarons. Edge-standing needs a precise channel width, while a flat grid needs precise round cavities. Choose by how your macarons are decorated." },
      { q: "How do I measure macarons for macaron boxes?", a: "Measure the diameter and height of finished macarons from several batches, since shell size varies with humidity and piping. Use the larger figures for the cavity, but no larger than that. Send us a few real macarons if you can, because a picture of one perfect shell does not show the spread across a day's bake." },
      { q: "Can macaron boxes have a clear lid?", a: "Yes. A clear lid or a window shows the colors, which is a big part of why people buy macarons. The lid has to sit above the shells without pressing them, and the window film should not flex down onto them when the box is handled." },
      { q: "Are macaron boxes for a single macaron worth ordering?", a: "Single or two-piece boxes are popular as wedding and event favors and as add-ons at the till. They need the same snug cavity as a larger box, because one loose macaron in a small box rattles and cracks. They are quick to fill and easy to brand for an event with a small printed sleeve." },
      { q: "How long can macarons stay in macaron boxes?", a: "That depends on the recipe and storage, not the box. Most bakers keep filled macarons chilled and sell them within a few days. The box should keep out fridge odors and not soften in fridge humidity, so a coated board and a well-closing lid help. Tell us if boxes are chilled after packing." },
      { q: "What colors work best on macaron boxes?", a: "Pale pastels and white grounds suit macarons and let the shells stand out. They also show any variation in ink density, so offset printing gives a more even result than digital on larger runs. A strong accent color for the brand name keeps the box from looking washed out on a shelf." },
      { q: "Can macaron boxes be posted to customers?", a: "Yes, provided the macarons cannot touch each other or the walls and the box sits inside a protective outer mailer with padding. Pack them chilled and send them on a quick service. The outer box takes the knocks, the insert stops the shells moving, and both need to be right." },
      { q: "Do macaron boxes need a ribbon or seal?", a: "A ribbon or a printed seal makes the box feel like a gift, and a seal across the lid also shows whether it has been opened. Neither should press the lid down onto the shells. If you add a ribbon, leave a little lid clearance so tying the bow does not squeeze the box." },
      { q: "Can one design of macaron boxes come in several piece counts?", a: "Yes. Many patisseries print one design and run it in two or three sizes: a few pieces, a half dozen and a dozen. Each size needs its own insert because the cavity count changes, but the print artwork can be adapted to each dieline so the range looks like one family." },
      { q: "What is the best insert material for macaron boxes?", a: "A paperboard insert with precisely cut channels or round cavities does the job and keeps the pack paper-based. Whatever the material, the fit matters more than anything else: a well-fitted board insert protects better than a loose insert of any other kind. Send real shells from a few batches so the cavity is cut to them, not to a recipe size." },
    ],
    guide: [
      {
        h: "Row, grid or tower",
        body: [
          "Macaron boxes come in a handful of layouts, and each one changes how the shells are held. The layout also changes how the box is opened and how many macarons fit in a footprint. Pick the one that suits both your macarons and how people receive them.",
        ],
        table: {
          head: ["Layout", "How the shells sit", "Best for"],
          rows: [
            ["Single row on edge", "Shells stand upright in a long channel", "Gift rows of six and counter sales"],
            ["Flat grid", "Each macaron in its own round cavity", "Decorated tops and boxes of a dozen"],
            ["Two-layer gift box", "Two flat grids with a divider card between", "Larger gift orders in a giftable footprint"],
            ["Single favor box", "One or two shells in a tiny cavity", "Weddings and add-on sales"],
          ],
        },
        link: { before: "Chocolate makers who sell alongside macarons often pair them with ", text: "fitted truffle boxes for soft centers", href: "/truffle-boxes/", after: ", which share the same need for a close cavity." },
      },
      {
        h: "Getting the cavity tolerance right",
        body: [
          "This is the part of a macaron box that decides everything else. Too tight and shells crack as they are pushed in. Too loose and they crack in transit. The window between the two is small, so the numbers you send need to be good ones.",
          "Bring these to the specification.",
        ],
        list: {
          items: [
            "Diameter and height of finished macarons from several batches",
            "Whether shells stand on edge or lie flat",
            "Number of macarons per box for each size",
            "Insert material: clear tray or paperboard",
            "Lid clearance over the tallest shell",
            "Whether boxes are chilled or posted after filling",
          ],
        },
        link: { before: "For general rules on measuring a product and allowing clearance, the ", text: "custom packaging size guide on measuring", href: "/resources/custom-packaging-size-guide/", after: " is a useful companion to the list above." },
      },
      {
        h: "Packing macarons without cracking them",
        body: [
          "Even a perfect insert can crack shells if the packing is rushed. Make sure the team packing macarons knows the order of steps, especially on busy days with gift orders.",
        ],
        list: {
          ordered: true,
          items: [
            "Chill the macarons so the filling is firm before packing",
            "Set the insert in the box before placing any macarons",
            "Lower each macaron straight down into its cavity, never sliding it",
            "Check that no shell sits higher than the insert edge",
            "Close the lid gently and add the seal or ribbon without squeezing",
            "Keep packed boxes chilled until they leave the shop",
          ],
        },
      },
    ],
  },
  'noodle-boxes': {
    asks: [
      { q: "Do noodle boxes come with a wire handle or a paper fold?", a: "Both exist. The folded pail with a wire handle is the classic takeout look and closes with interlocking flaps. A fully paper box without metal is safer if customers will reheat in a microwave. Tell us which you want, and whether reheating is likely, because metal handles must never go into a microwave." },
      { q: "How full should noodle boxes be filled?", a: "Leave room at the top so the flaps close without pressing into the food and the customer has space to stir with chopsticks. A box filled to the brim spills when the first bite is taken. Size the box so your normal portion sits a little below the fold line." },
      { q: "Will noodle boxes leak with soupy noodles?", a: "A folded pail is not a soup bowl. Noodles in sauce are fine with a lined board and sealed folds, but broth-heavy dishes like ramen need a sealed bowl with a lid. If your menu includes both, use noodle boxes for stir-fried and saucy dishes and a separate soup container for broth." },
      { q: "Can noodle boxes be eaten from with chopsticks without collapsing?", a: "That is the real test. Chopsticks push against the upper wall, which has been warmed and steamed. A heavier lined board keeps the walls rigid. Test a sample by eating a full portion from it, not just by filling it, and see whether the rim stays round." },
      { q: "What sizes of noodle boxes do most restaurants stock?", a: "Most stock two or three: a small for sides like fried rice, a medium for a standard noodle dish, and a large for sharing. The common volume steps are 16, 26 and 32 oz. Fewer sizes keeps storage simple and speeds up the line." },
      { q: "Can noodle boxes be printed all round?", a: "Yes, the flat blank is printed before it is folded, so all four sides can carry artwork. The upper part of the wall is what people see while eating, so put the brand there, above the fill line. Avoid fine detail on the folds, where the board creases." },
      { q: "Do noodle boxes stack in a delivery bag?", a: "A closed pail stacks reasonably, but the tapered shape leaves gaps that let boxes tip. Pack them upright side by side, with a flat tray or a box between layers. Avoid laying them on their side, because sauce reaches the folds and leaks out." },
      { q: "Are noodle boxes good for things other than noodles?", a: "Yes. Fried rice, popcorn chicken, dumplings, salads and desserts all fit in a pail. Dry foods are easier than saucy ones. If you plan to use one box across a mixed menu, size it for the wettest item and check the lining copes with it." },
      { q: "How do noodle boxes keep food hot during delivery?", a: "A closed pail keeps food warm for a short trip, but it is not insulated. Pack noodles last, close the flaps fully and keep the box upright in an insulated bag. Crispy items placed in the same pail will soften from the steam, so keep them separate." },
      { q: "What lining do noodle boxes use?", a: "A poly lining on the inside face keeps oil and moisture from soaking into the board. It is what lets the box stay rigid while hot food sits in it. If you want a lining-free option for environmental reasons, ask us what alternatives exist and test them with your hottest dish." },
    ],
    guide: [
      {
        h: "Choosing a noodle box for each dish",
        body: [
          "Not every noodle dish suits the same container. The folded pail is ideal for stir-fried and saucy noodles, but broth and very oily dishes need something else. Matching the container to the dish keeps both the food and the customer happy.",
        ],
        table: {
          head: ["Dish", "Container", "Reason"],
          rows: [
            ["Stir-fried noodles", "Lined folded pail", "Holds shape and steam escapes slowly"],
            ["Noodles in thick sauce", "Lined pail with sealed folds", "Sauce stays in, walls stay firm"],
            ["Ramen or soup noodles", "Sealed bowl with a lid", "Broth needs a leak-proof container"],
            ["Cold noodle salad", "Pail or salad box", "No heat, so a lighter board works"],
            ["Fried rice side", "Small pail", "Dry food, easy to eat with a spoon"],
          ],
        },
        link: { before: "For rice dishes and saucier mains on the same menu, our ", text: "Chinese takeout boxes with lined folds", href: "/chinese-takeout-boxes/", after: " keep the rest of the takeout order in a matching format." },
      },
      {
        h: "What a noodle box must do while it is being eaten from",
        body: [
          "A noodle box spends its working life as a bowl. That means the wall rigidity at the rim, the lining, and the handle all matter during the meal, not just during delivery. Most buyers only think about the base seal.",
          "Think about the last few bites. By then the box has held hot, saucy noodles for ten or fifteen minutes, chopsticks have been pushing against the same spot on the wall, and the customer is tilting it toward their mouth. That is when a light board folds in and sauce runs over the rim onto a desk or a car seat. Specify for that moment, not for the moment the box leaves the pass.",
        ],
        list: {
          items: [
            "Wall rigidity at the rim when warm and damp",
            "Lining on the full inside face, not just the base",
            "Folds sealed tight enough for sauce",
            "Handle type: wire or paper, depending on reheating",
            "Brand placed above the fill line",
          ],
        },
      },
      {
        h: "Trialing noodle boxes in a real service",
        body: [
          "Run samples through a dinner service and ask a few staff to eat a full portion from them. It is the quickest way to see whether the walls hold up.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill sample boxes with your saucy and your oiliest noodles",
            "Close the flaps and leave them for the time of a normal delivery",
            "Open them and eat a full portion with chopsticks",
            "Check the rim for softening and the folds for leaks",
            "Settle on board weight and lining, then approve print",
          ],
        },
        link: { before: "To compare pail folds with tuck-end and other carton constructions, the ", text: "box style guide covering carton constructions", href: "/resources/box-style-guide/", after: " lays out how tuck-end, lock-bottom and mailer cartons open and close." },
      },
    ],
  },
  'pastry-boxes': {
    asks: [
      { q: "How do I stop butter marks showing on pastry boxes?", a: "Use a grease-resistant board or line the box with greaseproof paper. Laminated pastries like croissants release butter from every layer, and it soaks into untreated board quickly. A liner keeps the natural kraft look outside while catching the butter inside. Either way, test with your butteriest item before you commit." },
      { q: "Where should the window go on pastry boxes?", a: "Over where the pastries actually sit, not in the center of the lid by default. A window centered on an empty part of the box looks odd. Plan the window around your usual selection, and keep it off the edges where the lid flexes when opened." },
      { q: "Can pastry boxes go from the counter straight to a hotel buffet?", a: "Yes, if the box is designed to open into a display. Some boxes have a lid that folds back and stays out of the way, turning the box into a tray. Buffet use means the box sits open for hours, so grease resistance and a firm base are important." },
      { q: "What size of pastry boxes suits a single croissant?", a: "A small box sized to one croissant with a little room at each end, so the tips are not crushed. A paper bag is often enough for one item, but a box protects a delicate pastry better and looks more giftable. Measure your largest croissant, since sizes vary between batches." },
      { q: "Can pastry boxes hold a mix of pastries and cakes?", a: "They can, but cakes need more height and pastries need more grease resistance. A mixed box should be sized for the tallest item and lined for the butteriest. A divider card helps keep cream-topped items away from flaky ones." },
      { q: "Do pastry boxes need vents?", a: "Warm pastries give off steam, which softens crisp layers. Small vents or a slightly loose lid let steam out. If pastries are packed cool, vents are less important. Many bakeries pack warm in the morning rush, so a few vent holes are a sensible default." },
      { q: "How should pastry boxes be carried by customers?", a: "Flat, ideally with a handle that keeps the box level. Pastries slide and flake if the box tips. A wide box with a handle in the center of the lid carries well, while a box gripped by one corner tips pastries to one end." },
      { q: "Can pastry boxes be printed on kraft without losing color?", a: "Kraft takes dark colors well but dulls bright ones. For strong colors, use a white board or print on a white base layer. Many bakeries choose one or two dark ink colors on kraft for a natural look." },
      { q: "Can pastry boxes be used for wholesale deliveries to cafes?", a: "Yes, larger boxes are often used to carry a tray of pastries to cafes each morning. These need a firm base, a good grease barrier, and a lid that stacks. Ask about returnable trays as well if deliveries are daily, since a box may not be the cheapest long-term option." },
      { q: "Should pastry boxes have a paper doily or liner sheet?", a: "A liner sheet on the base catches crumbs and butter and makes the box look tidier when opened. It is a cheap addition that saves the box from looking stained. A greaseproof sheet works better than a decorative doily for that job." },
    ],
    guide: [
      {
        h: "One bakery, four different pastry boxes",
        body: [
          "Pastry boxes do several jobs in the same bakery, and a single size rarely covers them. A croissant to go is carried for ten minutes. A box of six for an office sits on a desk all morning. A buffet box is open for hours under hotel lights, and a wholesale box travels across town at dawn with others stacked on top. Each job pushes the box in a different place.",
          "Most bakeries end up with two or three sizes. Decide which of these jobs you actually do before you choose them.",
        ],
        table: {
          head: ["Job", "Box style", "The feature that matters"],
          rows: [
            ["Single pastry to go", "Small tuck box sized to one croissant", "Length, so the croissant tips are not crushed"],
            ["Box of six for an office", "Medium box with a window over the pastries", "Window placed where the pastries sit, not mid-lid"],
            ["Hotel breakfast display", "Box with a lid that folds back flat", "Firm base and grease barrier for hours of display"],
            ["Morning wholesale to cafes", "Large box with a stacking lid", "Lid that carries the boxes above it"],
          ],
        },
        link: { before: "For layered cakes and anything taller than a croissant, our ", text: "custom cake boxes for bakeries", href: "/cake-boxes/", after: " give the extra height that a shallow pastry box is not built for." },
      },
      {
        h: "Keeping a kraft pastry box looking clean",
        body: [
          "Bakeries like brown kraft because it looks honest and handmade. Then the first tray of croissants goes in warm, and by mid-morning the base and corners show dark, see-through patches where butter has soaked through. Customers read that as a dirty box, even though nothing is wrong with the pastry.",
          "There are two ways out. Coat the board so butter cannot get in, or keep an uncoated kraft outer and put a greaseproof liner between the pastry and the board. The liner route keeps the matte, natural surface you chose kraft for. The coated route is quicker to pack because there is one less piece to handle.",
        ],
        list: {
          items: [
            "Coated board or a separate greaseproof liner, decided before artwork",
            "A loose greaseproof sheet on the base to catch crumbs and flakes",
            "Dark inks if printing straight onto brown kraft, since pale colors fade into it",
            "A few vent holes if pastries are boxed within minutes of leaving the oven",
            "Window cut over the pastries themselves, with film that does not fog easily",
          ],
        },
      },
      {
        h: "How to roll out a new pastry box",
        body: [
          "Run the trial on a busy morning with real pastries straight from the oven. A quiet afternoon with cold croissants will tell you the box fits, but not whether it stays clean, which is the thing customers notice.",
          "Keep one box from the trial on the counter all day as a reference. It shows staff and you exactly how the box should look by closing time.",
        ],
        list: {
          ordered: true,
          items: [
            "Pack sample boxes with your butteriest pastries while they are still warm",
            "Leave one on the counter for an hour and another under display lights",
            "Check the outside of the base and corners for butter patches, and the window for fogging",
            "Carry a box by its handle or on a flat hand and see whether pastries slide or flake",
            "Change board, liner or vents if needed, then approve the dieline for print",
          ],
        },
        link: { before: "Before the logo goes on, ", text: "preparing artwork for custom packaging", href: "/blog/how-to-prepare-artwork-for-custom-packaging/", after: " covers which panels a customer actually sees, which matters on a box with a window cut out of the lid." },
      },
    ],
  },
  'pie-boxes': {
    asks: [
      { q: "Can a pie go into pie boxes while it is still hot from the oven?", a: "It can, but expect steam. A hot pie releases a lot of moisture, which softens the lid and base and can make the top crust soggy. Let it cool for a while if you can, or choose a box with vents. If you sell pies warm, a firmer base matters even more, because damp board loses stiffness." },
      { q: "Do pie boxes need a window?", a: "A window shows off a lattice or decorated top, which helps sales at a farm shop or market. It also weakens the lid slightly, so keep it moderate in size. Since the crust must not touch anything, the window film needs enough clearance above the top crust to stay off it when the box is carried." },
      { q: "How do pie boxes support a heavy fruit or custard filling?", a: "With a heavier base board or a double-thickness base panel. A filled pie is dense, and it presses down on a small area in the middle of the base. When the box is lifted by the edges, a weak base sags, and the crust cracks. Tell us the weight of your heaviest pie." },
      { q: "Should pies sit in their tins inside pie boxes?", a: "Many bakeries sell pies in a foil or paper tin, which spreads the weight and protects the crust. The box should then be sized to the tin rim, not the pie. If pies go in without a tin, a cardboard circle under the pie does a similar job and makes lifting easier." },
      { q: "What height should pie boxes be for a deep-dish pie?", a: "Measure the highest point of the crust or topping, including meringue peaks, and add room above it. Deep-dish and meringue pies need noticeably taller boxes than flat fruit pies. The common range is 3 to 4 in tall, but a meringue can need more." },
      { q: "Can pie boxes stack in a delivery van?", a: "Yes, if the lid is strong enough to carry the boxes above without touching the pie. A tall pie leaves less space for the lid to flex. For deliveries to cafes or shops, stack only a few high and use a tray or crate to keep them flat." },
      { q: "What print suits pie boxes?", a: "Most pie boxes carry one or two colors on kraft, because the structure matters more than decoration and the look suits a bakery or farm shop. A logo and a flavor sticker are often enough. If you want full color, white board takes it better." },
      { q: "Can pie boxes carry savory pies and quiches?", a: "Yes, but savory pies and quiches are often heavier and greasier than sweet ones. A grease-resistant inner surface and a firm base are important. Quiches especially can release moisture, so leave a gap between the top and the lid." },
      { q: "How do customers carry pie boxes home safely?", a: "Flat, with both hands under the base, or in a bag wide enough to keep the box level. A handle on top is risky for heavy pies, since it lets the box swing and tilt. Some bakeries add a printed note on the lid telling customers to keep it flat." },
      { q: "Do pie boxes come in round shapes?", a: "Most are square, because square boxes fold from a single blank, stack well and fit standard bags. Round boxes exist but cost more and fit less neatly into delivery crates. A square box with a round tin inside is the usual answer." },
    ],
    guide: [
      {
        h: "Matching the base to the filling",
        body: [
          "A light apple pie and a heavy custard pie can share a diameter and still need different boxes. What changes is the weight pressing on the middle of the base, and how the top behaves. A lattice must not be touched, meringue peaks are tall and fragile, and a quiche sheds grease that a sweet pie does not.",
          "Use your heaviest and your tallest pie to set the box, then check the lightest one does not slide around in it.",
        ],
        table: {
          head: ["Pie", "What it does to the box", "Build to ask for"],
          rows: [
            ["Fruit pie with a lattice top", "Moderate weight, fragile surface", "Standard base, generous lid clearance"],
            ["Custard or sweet potato pie", "Dense filling, sags a weak base", "Heavier board or a double base panel"],
            ["Meringue pie", "Tall, soft peaks", "Taller walls, any window kept well above the peaks"],
            ["Quiche or savory pie", "Heavy and greasy", "Grease-resistant inside face and firm walls"],
            ["Mini pies or hand tarts", "Light pieces that slide", "A divider card or insert so they stay apart"],
          ],
        },
        link: { before: "For larger orders that leave the bakery several pies at a time, our ", text: "custom catering boxes for group orders", href: "/catering-boxes/", after: " are built for wide, heavy loads carried by the ends." },
      },
      {
        h: "What to check on a pie box specification",
        body: [
          "A pie box looks like a cake box from the outside, which is why it is so often ordered like one. The footprint may be the same, but the weight per square inch is much higher, and the base is where that shows. Weigh your heaviest pie in its tin before you request a quote.",
          "These are the numbers and choices that decide the build.",
        ],
        list: {
          items: [
            "Pie diameter, measured across the tin rim if pies are sold in tins",
            "Tallest point of the crust, meringue or topping",
            "Weight of the heaviest pie you sell",
            "Single or double base, or a cardboard circle under the pie",
            "Window, vents or a plain lid",
            "Grease-resistant inside face for quiches and savory pies",
          ],
        },
      },
      {
        h: "Testing a pie box with a full pie",
        body: [
          "The way a pie box fails is very specific: the customer lifts it by the edges, the base bows, and the crust cracks across the middle. You can reproduce that on your own counter in a couple of minutes, which is far cheaper than finding out from a customer.",
        ],
        list: {
          ordered: true,
          items: [
            "Put your heaviest pie, still warm if that is how you sell it, in a plain sample box",
            "Lift the box by two opposite edges, the way people pick one up off a counter, and watch the base",
            "Carry it around for a few minutes, set it down, open it and check the crust for cracks",
            "Stack a second filled box on top and see whether the lower lid touches the crust",
            "Step up the base board if anything sagged, then approve the build for print",
          ],
        },
        link: { before: "If your pie sales rise and fall through the year, the ", text: "wholesale order guide on forecasting quantity", href: "/resources/wholesale-order-guide/", after: " explains how to stage deliveries and store flat stock between busy periods." },
      },
    ],
  },
}
