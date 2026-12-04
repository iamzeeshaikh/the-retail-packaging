import type { DepthMap } from './index'

export const depthX: DepthMap = {
  'mushroom-mylar-bags': {
    asks: [
      { q: "How big should mushroom mylar bags be for whole dried caps compared with sliced?", a: "Whole caps need far more room than slices of the same weight, because they trap air between them and will not pack down. Sliced or flaked product settles into a denser layer. If you sell both, do not order one bag for each weight and hope. Fill a sample pouch with each cut, note the height it reaches, and size the bags from those fills rather than from the gram number on the label." },
      { q: "Should mushroom mylar bags have a clear window?", a: "A window shows the cut and color, which buyers of dried mushrooms do care about, but it lets light in and the clear section usually carries a lower barrier than the metallized panels. For a fast-selling line in a shaded aisle that trade can be acceptable. For slow sellers, or shelves under bright lighting, keep the bag opaque and print a good photograph of the product instead." },
      { q: "Do mushroom mylar bags need a desiccant sachet inside?", a: "Many dried mushroom packers add one, because the product pulls moisture from the air every time the bag is opened. The sachet is a separate item you source and drop in at filling; we size the bag so it fits without pushing product into the seal area. Tell us the sachet dimensions with your fill details and we leave room for it in the height." },
      { q: "Will dried mushroom pieces puncture mushroom mylar bags?", a: "Most dried mushrooms are light and brittle rather than sharp, so punctures are uncommon. The exceptions are woody stems and hard, thick slices that can poke at a corner when a bag is dropped in a carton. If your product includes stems, ask for a slightly heavier film or trim them before packing. Crushed fragments in the zip track are the more common nuisance." },
      { q: "Where does the variety and origin information go on mushroom mylar bags?", a: "Put it on the front, not hidden on the back. In this category buyers compare by species, where it was grown and how it was dried, often before they look at the brand. A clear band naming the variety, a line on origin and a short preparation note will do more for the sale than a large logo. The back panel then carries weight, storage and soaking or cooking directions." },
      { q: "How do I stop dust and fragments from fouling the zip on mushroom mylar bags?", a: "Dried mushroom sheds fine crumbs, and those settle in the zip track and stop it closing fully. Filling through a funnel that reaches below the zip helps a lot, and so does a short shake on the bench before sealing so loose dust drops to the bottom. Some packers wipe the track before the top heat seal. A zip that will not close is a moisture leak." },
      { q: "Can one size of mushroom mylar bags cover several species?", a: "Only if their bulk is similar. A light, fluffy species and a dense sliced one at the same weight need very different bags, and one shared size leaves either a near-empty pouch or one too full to seal cleanly. Group your range by how much room each takes per gram, then choose two or three bag sizes that each cover one group." },
      { q: "Should mushroom mylar bags be gusseted or flat?", a: "A bottom gusset lets the bag stand and gives bulky dried product room to sit without bulging the face. Flat pouches suit small fills, samples and products that hang on a peg. For anything over a small retail fill we would choose the gusset, because whole dried mushrooms in a flat pouch push the front panel into a pillow shape that distorts the print." },
      { q: "What do mushroom mylar bags need to say about storage after opening?", a: "Tell the customer to press the zip fully closed and keep the bag somewhere cool and dry, away from the stove and the kettle. That one line matters more here than on most dry goods, because the product reabsorbs moisture quickly once opened. Keep it short and put it near the zip, where the customer is looking when they close it." },
      { q: "Is a kraft-look outer suitable for mushroom mylar bags?", a: "Yes, as long as the barrier layer stays underneath. A kraft paper outer laminated over a metallized or foil film gives the natural look many specialty food brands want while keeping moisture out. Kraft alone, or kraft with only a thin plastic liner, will not hold a hygroscopic product dry for long, so check the full layer structure on the quote rather than judging by the outside." },
    ],
    guide: [
      {
        h: "Sizing by bulk, not by the number on the label",
        body: [
          "Dried mushrooms are about as light as dry food gets, and how much room they take depends on the cut. Two products with the same net weight can need bags of quite different heights. The table shows how the main forms behave so you can group your range before asking for sizes.",
          "Whatever the form, leave clear space above the fill for the zip and the top seal. Crumbs in that zone are what stop a clean seal.",
        ],
        table: {
          head: ["Product form", "How it packs", "Bag choice to start from"],
          rows: [
            ["Whole dried caps", "Loose, lots of trapped air, does not settle", "Tall gusseted bag with generous headroom"],
            ["Sliced pieces", "Settles into layers, moderate bulk", "Medium stand-up bag sized from a test fill"],
            ["Flakes and crumble", "Dense once shaken down", "Smaller bag, funnel filling to keep the zip clean"],
            ["Ground powder", "Very dense, dusty", "Small bag with a wide seal zone and a tear notch"],
            ["Mixed medley packs", "Uneven, larger pieces dominate", "Size from the bulkiest component in the mix"],
          ],
        },
        link: { before: "For measuring a fill and allowing headroom, our ", text: "custom packaging size guide on clearance", href: "/resources/custom-packaging-size-guide/", after: " walks through the same method for every format." },
      },
      {
        h: "What the front panel should carry",
        body: [
          "Shoppers in specialty and health food aisles read mushroom packs closely. They want the variety, where it came from and how to prepare it, and they make that decision in a few seconds at the shelf. Plan the face around that information first and fit the brand around it.",
        ],
        list: {
          items: [
            "Common name of the variety in large type, with the botanical name smaller beneath if you use it",
            "Growing region or country of origin",
            "How it was dried, for example air dried or freeze dried, if that is part of your pitch",
            "Net weight in grams and ounces",
            "A short soaking or cooking note, or a pointer to the back panel",
            "A storage line placed near the zip about closing it fully after use",
          ],
        },
      },
      {
        h: "Filling and sealing a hygroscopic product",
        body: [
          "Because dried mushrooms pull water from the air, the time between opening your bulk stock and sealing the retail bag matters. A run packed on a humid afternoon in an open room can soften before it ever reaches a shelf. These steps keep that window short.",
        ],
        list: {
          ordered: true,
          items: [
            "Pack in the driest part of the day and keep bulk stock closed between batches.",
            "Weigh into the bag through a funnel that reaches below the zip line.",
            "Tap the bag on the bench so loose crumbs settle away from the top.",
            "Add a desiccant sachet if you use one, then press the zip closed along its full length.",
            "Heat seal above the zip and check the seal by pressing the bag gently to feel for any leak.",
            "Store finished bags in closed cartons until they go out to retail.",
          ],
        },
        link: { before: "If customers will open the bag many times, compare these with our ", text: "resealable mylar bags with tear notches", href: "/resealable-mylar-bags/", after: ", which focus on zip placement and access room." },
      },
    ],
  },
  'mylar-bag': {
    asks: [
      { q: "How can I test the heat seal on a mylar bag at my own bench?", a: "Seal a few empty bags, then squeeze each one firmly with the zip closed or the top sealed and listen and feel for air escaping. A second check is a peel test: pull the seal apart by hand once it has cooled. A good seal tears the film or peels with even resistance along its whole width. A seal that lifts cleanly in one spot was under heated there." },
      { q: "Why does my mylar bag seal look fine but the bag goes soft inside?", a: "A seal can look flat and neat while a narrow channel runs through it, often where a wrinkle or a crumb sat in the jaws. Air and moisture then creep in slowly over weeks. Check the seal against light for any line that crosses it, keep the seal zone clean during filling, and make sure the film lies flat with no folds when the jaws close." },
      { q: "Does a thicker mylar bag give a better barrier?", a: "Not by itself. The barrier comes from the metal layer, and a thin metallized film and a thick one block oxygen and light in much the same way. Extra thickness buys stiffness, puncture resistance and a more premium feel in the hand. Pick the gauge for how roughly the bag is handled and what is inside it, not as a way to buy more shelf life." },
      { q: "What settings should I use to heat seal a mylar bag?", a: "There is no single answer, because temperature, dwell time and pressure depend on the film and its sealing layer. Ask for the sealing range on the material you order, start in the middle of it and adjust from a few test seals. Too cool leaves a weak seal that peels apart; too hot thins the film at the seal edge and can make it brittle." },
      { q: "Can colors on a mylar bag look like they do on paper?", a: "Only where there is a white ink underneath them. Printed straight onto metallized film, colors take on a metallic sheen and darker tones look muddy. A white underbase behind the artwork makes them read the way they would on a white sheet. You can also leave areas without the white so the metal shows through on purpose, which is a cheap way to get a foil-like accent." },
      { q: "Is a mylar bag the right choice for a product that is used up in a day or two?", a: "Usually not. The reason to pay for a metal barrier is to stop oxygen and light reaching the product over weeks or months. Fresh items that are sold and eaten quickly gain little from it, and a printed paper bag or a clear film pouch will often do the job and show the product better. Save the mylar for things that sit in storage or on a shelf." },
      { q: "Which closure options suit a mylar bag?", a: "The basic version is heat sealed at the top and torn open once. A press-to-close zip adds reclosing for products used over several sittings, a hang hole lets the bag sit on a peg hook, and a one-way valve suits fresh roasted coffee that releases gas. Each addition changes the dieline, so decide on them before artwork starts rather than after the proof." },
      { q: "Does a mylar bag block light completely?", a: "A metallized or foil structure blocks most visible light, which is one of the main reasons buyers choose it over clear film. The weak points are any clear window you add and any area where the metal layer has been scratched or creased. If light is your main concern, keep the bag fully opaque and avoid a window altogether." },
      { q: "Can I seal a mylar bag with a household iron or hair straightener?", a: "People do for small home batches, and it can work, but the heat is uneven and the pressure depends on your hand. For anything you are selling, use an impulse or band sealer with a temperature setting so every seal is made the same way. A consistent seal matters more than a perfect film, because the seal is where nearly all leaks start." },
      { q: "Do scuffs and creases damage the barrier of a mylar bag?", a: "Surface scuffs usually mark only the print, because the metal layer sits inside the laminate rather than on the outside. Sharp creases are a different matter. Folding a bag hard along the same line again and again can crack the thin metal coating at that fold. Pack filled bags so they are not crushed flat or folded over in the carton, and the barrier stays where it should be." },
    ],
    guide: [
      {
        h: "The seal is the real specification",
        body: [
          "Most buyers compare mylar films layer by layer and never look at how the bag will be closed. Yet a well built film with a weak heat seal will leak, slowly and without anyone noticing, while a modest film sealed properly holds. If you seal your own bags after filling, that step deserves as much attention as the material choice.",
          "The table lists the faults we see most often when a barrier bag fails, and how to spot each one before stock goes out.",
        ],
        table: {
          head: ["Seal fault", "What causes it", "How you spot it"],
          rows: [
            ["Weak peel", "Jaw temperature or dwell time too low", "Seal pulls apart cleanly when cooled"],
            ["Channel leak", "Wrinkle or fold in the film under the jaws", "Thin line crossing the seal against light"],
            ["Contaminated seal", "Product dust or oil in the seal zone", "Patchy, cloudy area in the seal band"],
            ["Burned edge", "Too much heat or pressure", "Film thinned or brittle at the seal edge"],
            ["Short seal", "Bag not fully inside the jaws", "Unsealed gap at one side"],
          ],
        },
      },
      {
        h: "Printing on a metallized surface",
        body: [
          "Metallized film is not a white sheet, so artwork needs to be prepared with that in mind. The metal layer shows through every ink unless something opaque sits underneath it, and that choice changes how the whole bag looks.",
          "Decide which areas should read as clean color and which should show the metal, then mark that on your file. Prepress can then build the white layer to match.",
        ],
        list: {
          items: [
            "Put a white underbase behind photos, skin tones and brand colors",
            "Leave the white out where you want a metallic accent",
            "Keep barcodes on white so scanners read them reliably",
            "Avoid very fine reversed text over the metal",
            "Clear all copy from the seal bands, which do not take print",
          ],
        },
        link: { before: "Our ", text: "printing methods guide for flexible packaging", href: "/resources/printing-methods-guide/", after: " explains how gravure, flexo and digital each handle film." },
      },
      {
        h: "Setting up your sealing routine",
        body: [
          "A short trial run before the first real batch saves a lot of trouble. Use bags from your actual order, since a different film will need different settings.",
        ],
        list: {
          ordered: true,
          items: [
            "Ask for the recommended sealing range for the film you ordered.",
            "Seal five empty bags at the middle of that range and let them cool.",
            "Peel and squeeze test each one, then adjust heat or dwell time.",
            "Fill a few bags with real product and repeat the test.",
            "Write down the settings that worked and keep them by the sealer.",
          ],
        },
        link: { before: "If your product needs the highest barrier and is rarely handled, ", text: "mylar foil bags with an aluminum layer", href: "/mylar-foil-bags/", after: " are the step up from metallized film." },
      },
    ],
  },
  'mylar-foil-bags': {
    asks: [
      { q: "What are pinholes in mylar foil bags and why do they appear?", a: "A true foil layer is a very thin sheet of aluminum, and metal does not like being bent back and forth. Each time the bag folds sharply at the same line, the foil work hardens and eventually tiny holes open along that crease. They are usually too small to see, but they let oxygen and moisture through, which defeats the reason you chose foil in the first place." },
      { q: "How should mylar foil bags be packed into shipping cartons?", a: "Lay them so they do not fold. Filled foil bags that are bent to squeeze into a carton, or stacked so the top edge creases over, start building pinholes at those folds before they reach the customer. Size the carton to the filled bag, stand them upright or flat in rows, and use a divider if they shift. Shipping is often harder on foil than the shelf." },
      { q: "Are mylar foil bags suitable for products the customer opens daily?", a: "Usually a metallized film bag is the better pick there. Daily opening means the top of the bag gets folded, rolled and squeezed over and over, which is exactly what cracks foil. Mylar foil bags make most sense where the pack is sealed, stored and opened once, or opened only a few times, so the barrier is not worn away by handling." },
      { q: "Can mylar foil bags hold medicines or supplements?", a: "Foil laminates are a common choice for tablets, capsules and powders that are sensitive to moisture and light. What we supply is the bag; whether a particular laminate meets the rules for your product is something to confirm with your own compliance contact. Ask for the material data on the inner sealing layer, and send it to them before you finalize the order." },
      { q: "How do mylar foil bags look compared with metallized bags?", a: "Both have a metallic look from the outside, so the difference is subtle on a shelf. Foil laminate feels stiffer and crinkles more audibly when handled. Metallized film is softer and more flexible. If the bag will sit on display and rarely move, the stiffer feel of foil can come across as more premium; if it is passed around, the softer film often holds up better." },
      { q: "Do mylar foil bags block light better than metallized film?", a: "Yes. A continuous aluminum foil is fully opaque, while a metallized layer is a thin vapor coating that can let a trace of light through. For most dry goods that difference is small, but for very light sensitive products the foil is the safer choice, provided the bag is not flexed enough to crack it." },
      { q: "Why are mylar foil bags often ordered in small sizes?", a: "Products that justify the strongest barrier tend to be high value per gram and sold in small quantities: specialty powders, single dose packs, long life sachets. Small bags also flex less in use than large ones, which suits foil. Larger foil bags work, but they are more often folded or rolled down and need gentler handling to keep their barrier intact." },
      { q: "How do I print brand colors accurately on mylar foil bags?", a: "The print sits on the outer polyester layer above the foil, so a white underbase is needed wherever colors should match your brand guide. Without it the foil tints every ink with gray metal. Ask for a printed sample, since even with a white base the colors can look slightly different from a paper proof, and approve against the sample rather than your screen." },
      { q: "Can mylar foil bags go in the freezer?", a: "Foil laminates tolerate cold storage, and the barrier helps protect frozen goods from drying at the surface. Film gets stiffer when cold, though, so a frozen foil bag is more prone to cracking if it is bent or dropped. Tell customers to handle frozen bags gently and to let them warm before folding the top over." },
      { q: "Can I add a zip to mylar foil bags without losing the barrier?", a: "Yes, the zip is sealed into the same layers and the foil runs right up to it. The point to watch is that a zip invites repeated opening, and repeated opening invites flexing near the top of the bag. If you add one, leave enough headroom that customers do not need to roll the top tightly to close it." },
    ],
    guide: [
      {
        h: "Foil or metallized: which wins for your use",
        body: [
          "Foil has the higher barrier on paper and the lower tolerance for bending in practice. Which one actually protects your product better depends on how much handling the bag sees between filling and the last use. The table compares common situations.",
        ],
        table: {
          head: ["Situation", "Better choice", "Reason"],
          rows: [
            ["Sealed once, opened once after long storage", "Foil laminate", "Barrier is never worn down by flexing"],
            ["Opened and rolled closed every day", "Metallized film", "Flexes without cracking at the fold"],
            ["Very light sensitive powders", "Foil laminate", "Continuous metal is fully opaque"],
            ["Bags shipped loose in mixed cartons", "Metallized film, or foil with careful packing", "Foil cracks where it is crushed and bent"],
            ["Small single dose sachets", "Foil laminate", "Little flexing at this size"],
          ],
        },
        link: { before: "For the flexible alternative, see the ", text: "standard metallized mylar bag specification", href: "/mylar-bag/", after: ", which covers sealing and print on metallized film." },
      },
      {
        h: "How the layers divide the work",
        body: [
          "A foil bag is three jobs stacked into one sheet. The outer polyester carries the print and resists scuffing, the aluminum foil in the middle is the barrier, and the inner polyethylene is what melts to form the seal. Knowing which layer does what helps you read a quote and ask the right questions.",
        ],
        list: {
          items: [
            "Outer polyester: print surface, scuff and scratch resistance",
            "White ink layer: needed under any color that should match a brand guide",
            "Aluminum foil: oxygen, moisture and light barrier",
            "Inner polyethylene: seal layer and food or product contact surface",
            "Optional zip, tear notch or hang hole, sealed into the same structure",
          ],
        },
        link: { before: "For a wider comparison of films and boards, the ", text: "packaging material guide on barrier films", href: "/resources/packaging-material-guide/", after: " sets foil against other common structures." },
      },
      {
        h: "Handling foil bags from filling to shelf",
        body: [
          "Most foil failures are handling failures. These steps reduce the bending a bag goes through before the customer opens it.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill on a flat surface and avoid folding the top over to make room in the sealer.",
            "Seal, then let the bag cool flat before stacking.",
            "Pack upright or flat in rows in a carton sized to the filled bag.",
            "Keep frozen or chilled bags from being bent until they warm.",
            "Spot check a few bags after transit by holding them to a bright light at the fold lines.",
          ],
        },
      },
    ],
  },
  'mylar-food-bags': {
    asks: [
      { q: "Which foods sell well in printed mylar food bags?", a: "Dry products a household works through over a week or more: rice, lentils, oats, granola, flour, trail mix, ground spices, drink powders and dried fruit. They share two needs, keeping moisture out between uses and reclosing easily. Wet, oily or fresh foods have different requirements, and anything that needs chilling is better in a format designed for the fridge." },
      { q: "What has to appear on the back of mylar food bags sold in the US?", a: "Retail food labels generally need the product name, net quantity, ingredient list, allergen statement, a nutrition panel and the name and address of the business responsible. Exact rules depend on the product and where it is sold, so check them with a food labeling advisor. Lay out that panel at legible type sizes first, then design the front around whatever space remains." },
      { q: "Should mylar food bags have a tear notch as well as a zip?", a: "Yes for retail. The tear notch sits above the zip so the customer opens a sealed top strip on the first use, which shows the pack has not been opened before. After that the zip does the reclosing. Without the notch, customers end up cutting the bag with scissors, often below the zip, which removes the closure you paid for." },
      { q: "How do I pick net weights for mylar food bags?", a: "Start from how the food is bought in a normal shop. Most retail dry food sits between a few ounces for spices and powders and about two pounds for staples like rice and oats. Pick weights a customer recognizes and can compare easily, then size each bag from a test fill. Odd weights make comparison harder and can look like a quiet downsize." },
      { q: "Can mylar food bags take a scoop for flour or protein powder?", a: "They can if the bag is wide enough and the zip sits well above the fill. A narrow bag with a zip close to the powder makes scooping messy and dusts the zip, which then stops sealing. Measure your scoop, add room either side, and leave clear headroom so the scoop goes in and comes out without dragging powder over the track." },
      { q: "Do mylar food bags need a window so customers can see the food?", a: "It depends how much the look of the food sells it. Granola, mixed nuts and colorful pasta benefit from being seen. Flour, powders and rice look much the same from brand to brand, so a window adds little and reduces the barrier area. For those, a clear photograph and a strong product name on the front work better than a view of the contents." },
      { q: "Is a gusseted base worth it on mylar food bags?", a: "For most retail food, yes. A bottom gusset lets the bag stand on a shelf facing the shopper and makes it easier to scoop from at home, because the opening stays wide. Flat bags are cheaper on film and suit small sachets or peg display, but a flat bag of rice slumps over and is awkward to pour from once it is half empty." },
      { q: "Can mylar food bags carry recipes or serving suggestions?", a: "There is room for a short one on larger bags, usually on a side gusset or the lower back panel once the required labeling is placed. Keep it brief, a few lines and a serving size, and make sure it does not push mandatory information into small type. Longer recipes are better on your website with a short web address on the bag." },
      { q: "What inner layer do mylar food bags need for direct food contact?", a: "The inner layer is the one that touches the food and forms the seal, normally a polyethylene film. It needs to be suitable for food contact with the type of food you pack, which is something to confirm with the material documentation on your order. Ask for it at quote stage, especially for oily or acidic products, which interact with films differently from dry grains." },
      { q: "How should a customer close mylar food bags after use?", a: "Print a short instruction near the zip: press along the whole track until it is closed, then store the bag upright in a cool, dry cupboard. A zip left half closed at one end lets humidity in and undoes the barrier. That one printed line is cheap and protects the product your customer has already paid for." },
    ],
    guide: [
      {
        h: "Matching the bag to how the food gets used",
        body: [
          "The barrier film only protects food while the bag is sealed. Once a customer opens it, the closure decides how long the rest stays fresh. That is why the way a food is used at home should drive the closure choice as much as the barrier does.",
          "Here is how common pantry foods line up.",
        ],
        table: {
          head: ["Food", "How it is used at home", "Closure and format"],
          rows: [
            ["Rice, lentils, oats", "Poured a portion at a time over weeks", "Stand-up bag, zip, tear notch"],
            ["Flour and baking mixes", "Scooped, often dusty", "Wide bag with zip set well above the fill"],
            ["Ground spices", "Small pinches over months", "Small stand-up or flat bag with zip"],
            ["Snack and trail mixes", "Eaten in several sittings", "Stand-up bag, zip, optional window"],
            ["Single use drink powders", "Opened and used at once", "Flat sachet, heat seal only"],
          ],
        },
        link: { before: "For bulk food that is sealed away and opened much later, ", text: "mylar food storage bags for keeping", href: "/mylar-food-storage-bag/", after: " bulk staples are the heavier, plainer option." },
      },
      {
        h: "Back panel before front panel",
        body: [
          "Food labeling takes up more space than most people expect, and it has to be readable. Design the front first and you end up squeezing ingredients and nutrition into tiny type. Reverse the order and the front still has plenty of room for the brand.",
        ],
        list: {
          items: [
            "Nutrition panel at its full required size",
            "Ingredient list and allergen statement in clear type",
            "Net weight in both grams and ounces",
            "Business name and address",
            "Barcode on a flat area away from the gusset and seals",
            "Best before or lot code area left clear for printing or a sticker",
          ],
        },
        link: { before: "Our ", text: "retail shelf requirements for packaged products", href: "/blog/retail-ready-packaging-requirements-for-store-shelves/", after: " article covers what store buyers check before they list a new line." },
      },
      {
        h: "Getting a new food bag ready for retail",
        body: [
          "Run through these steps for each product in your range before you sign off the proof.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill a sample bag with the real food at your chosen net weight.",
            "Check the headroom between the fill line and the zip with your hand or scoop.",
            "Place the back panel copy on the dieline and check type sizes.",
            "Fit the front design into the space that remains.",
            "Confirm the inner layer documentation with your food compliance contact.",
            "Approve the proof, then test seal a few filled bags before the full run arrives.",
          ],
        },
      },
    ],
  },
  'mylar-food-storage-bag': {
    asks: [
      { q: "How do I choose an oxygen absorber size for a mylar food storage bag?", a: "Absorbers are rated by how much oxygen they can take up, and the right rating depends on the bag volume and how much air is left around the food. Dense foods like rice leave little air; pasta and beans leave much more. Follow the absorber supplier's chart for your bag size and food type, and round up rather than down." },
      { q: "Why did my mylar food storage bag not pull tight after sealing?", a: "A bag of dense food like rice may only draw in slightly once the absorber works, so a loose look is not always a fault. If the bag feels exactly as it did when sealed after a few days, check the seal for a channel leak and confirm the absorber was fresh. Absorbers start working when exposed to air, so one left open on the bench may be spent." },
      { q: "What does a write-on panel on a mylar food storage bag need?", a: "Space for the contents, the date packed, the quantity and the absorber used, with lines wide enough for a marker. Print it in a matte area, because permanent markers smear on gloss film. Many households also add a line for the date a bag is opened. That information is what you need years later, far more than a logo." },
      { q: "Should a mylar food storage bag go inside a bucket?", a: "For long term storage, yes, most people do. The bag is the barrier against oxygen and moisture; the bucket protects the bag from punctures, light and rodents. Size the bag so it fills the bucket with enough excess film at the top to seal and fold over neatly. Tell us the inside dimensions of your bucket and we cut the bag to suit it." },
      { q: "Why is a mylar food storage bag thicker than a retail bag?", a: "These bags are filled heavy, lifted, dropped into buckets and moved around a basement for years. A thicker film, 5 mil and up, stands up to that handling and resists punctures from hard grains and pasta corners. The barrier itself comes from the metal layer, so the extra thickness is about surviving the handling rather than about blocking more oxygen." },
      { q: "Which foods suit a mylar food storage bag and which do not?", a: "Dry, low moisture, low fat foods work best: white rice, dried beans, wheat, oats, pasta, sugar and salt. Foods with a lot of oil or moisture, such as brown rice, nuts, whole grain flours and many dehydrated meals, do not keep as long in any sealed bag. For guidance on a specific food, check with a recognized food preservation source before relying on it." },
      { q: "Can I reuse a mylar food storage bag after opening it?", a: "If you cut it open just below the top seal, you can often reseal it lower down once or twice, as long as there is enough height left to fit in the sealer. Wash and dry it fully first if the food was dusty or oily. Order bags with a bit of extra height if you know you will open and reseal them." },
      { q: "What is the best way to seal a large mylar food storage bag?", a: "For home storage, a clothes iron or a wide impulse sealer both work for bags this size. Press out as much air as you can, lay the top flat over a board with no wrinkles, and seal across the full width. Leave a short gap, drop in the absorber, then close the gap quickly. Check the seal once it has cooled by running your fingers along it." },
      { q: "Is a mylar food storage bag better than a vacuum sealed plastic bag?", a: "For long storage, generally yes. Ordinary clear vacuum bags let oxygen pass through slowly, so the vacuum fades and food sees light. A metallized storage bag blocks both, and the absorber removes the oxygen left inside. Vacuum sealing is still useful for shorter storage or in combination, and we make mylar vacuum seal bags for that purpose." },
      { q: "Should a mylar food storage bag be printed at all?", a: "Plain or lightly printed is common for home storage. A brand selling storage kits will usually print a logo, the bag size and a write-on panel, and keep the rest of the bag clean. Heavy coverage adds cost without helping anyone who will open the bag years from now. Spend the print budget on clear storage instructions instead." },
    ],
    guide: [
      {
        h: "Sizes that fit the containers people already own",
        body: [
          "Long term storage bags are usually packed into buckets, bins or shelves, and the container decides the bag size more than the food does. Order bags cut to the container and the whole system packs together without wasted space.",
        ],
        table: {
          head: ["Container", "Bag to specify", "Note"],
          rows: [
            ["5 gallon bucket", "Bag sized to the bucket inside with excess for sealing", "Most common home storage setup"],
            ["2 to 3 gallon bucket", "Shorter bag, same principle", "Easier to lift and rotate"],
            ["Shelf or bin, no bucket", "1 gallon bags filled flat", "Thicker film is worth it without a bucket"],
            ["Grab-and-go kits", "Quart size bags in a tote", "One meal or one food per bag"],
          ],
        },
        link: { before: "For bulk fills that need more volume than standard sizes, look at ", text: "large mylar bags for bulk storage", href: "/large-mylar-bag/", after: " cut to your own dimensions." },
      },
      {
        h: "A packing checklist for each bag",
        body: [
          "Get all of this ready before you open the absorber pack, because they start working as soon as they meet air.",
        ],
        list: {
          items: [
            "Bags labeled in advance on the write-on panel",
            "Food weighed or measured into each bag",
            "Absorbers sized for each bag and the food type",
            "A sealer heated and tested on a scrap piece",
            "A small airtight jar to hold any absorbers you do not use",
            "Buckets or bins ready to receive the sealed bags",
          ],
        },
      },
      {
        h: "Packing a storage bag, step by step",
        body: [
          "This order keeps absorbers fresh and seals clean.",
        ],
        list: {
          ordered: true,
          items: [
            "Stand the bag inside its bucket and fill it, leaving plenty of film at the top.",
            "Wipe the inside of the top edge clean of dust.",
            "Seal most of the width, leaving a short opening.",
            "Drop in the absorber and press out the remaining air.",
            "Seal the opening and check the full seal once it has cooled.",
            "Fold the top over, close the bucket and record the date.",
          ],
        },
        link: { before: "If you remove air mechanically rather than with absorbers, ", text: "mylar vacuum seal bags with heavier film", href: "/mylar-vacuum-seal-bags/", after: " are built for that process." },
      },
    ],
  },
  'mylar-vacuum-seal-bags': {
    asks: [
      { q: "How do I stop sharp food edges from piercing mylar vacuum seal bags?", a: "Vacuum pulls the film tight against every corner of the contents, so bones, pasta ends, crisp crackers and dry hard pieces press straight into it. Wrap sharp items in a sheet of paper first, fold over bone tips, or pre-freeze soft items so they hold shape. A heavier film with a puncture resistant layer helps a lot, but padding the sharpest edges still matters." },
      { q: "Do mylar vacuum seal bags work in a standard home vacuum sealer?", a: "Many do, but check the type of sealer first. Most home units use an external suction channel and need textured or embossed bag film to draw air out. A smooth mylar bag can seal but may not evacuate fully in that kind of machine. Chamber sealers work with smooth bags. Tell us the sealer model with your request so the bag structure can be checked against it." },
      { q: "Why does print look stretched on mylar vacuum seal bags?", a: "Once air is pulled out, the film wraps tight over the contents and every bump distorts the artwork above it. Logos bend and small text becomes hard to read. Keep key information to one flat area of the bag, usually the top band above the product, or print a simple design and add a flat label with the details." },
      { q: "How much extra length do mylar vacuum seal bags need?", a: "Enough for the seal and for the sealer to grip the bag during evacuation, plus an allowance for the bag shrinking around the contents. A bag sized exactly to the product will not reach the sealer once air is drawn. Measure the product including its height, add room at the open end, and send both figures with your request." },
      { q: "Can mylar vacuum seal bags be frozen?", a: "Yes, and many buyers use them for freezer storage because the barrier stops freezer burn from oxygen and moisture loss. Film gets stiffer when cold, so handle frozen bags carefully and avoid bending them sharply at the corners. If you plan to freeze, tell us at quote stage so we can suggest a film structure suited to cold handling." },
      { q: "Should food be cold before sealing it in mylar vacuum seal bags?", a: "Cool it first. Warm food releases steam under vacuum, and that moisture can be pulled into the seal area, which weakens the seal. Liquids and sauces are often frozen in a tray first, then vacuum packed as a solid block. Dry goods can be packed at room temperature, but keep fine powders out of the seal zone." },
      { q: "Are mylar vacuum seal bags better than clear vacuum bags?", a: "They are better for long storage, because the metal layer blocks oxygen, moisture and light far better than plain clear film. The downside is you cannot see the contents, so labeling becomes essential. For short freezer storage of food you use within weeks, clear bags are cheaper and do the job; for long storage, mylar is worth it." },
      { q: "Can I add a window to mylar vacuum seal bags?", a: "We can, but think about whether it helps. Under vacuum, the clear panel presses against the food and does show it clearly, which some sellers like. It also lowers the barrier on that area and adds a weak point where the film changes. For storage bags we usually suggest a fully opaque bag with a clear printed or written label." },
      { q: "What gauge do mylar vacuum seal bags need for jerky or bones?", a: "Heavier than for smooth foods. Jerky has hard, dried edges and bones have points that the vacuum presses into the film. A thicker structure with a puncture resistant layer takes those loads. Send us a sample or a description of the hardest, sharpest item you pack so we can match the gauge to it rather than guess." },
      { q: "How should I store sealed mylar vacuum seal bags?", a: "Flat and stacked on a shelf or in a freezer basket, with nothing sharp pressing on them. Do not stand heavy items on top, and keep them out of contact with rough freezer walls. Check a few bags each month at first: a bag that has loosened has a leak and should be used or repacked." },
    ],
    guide: [
      {
        h: "Contents that test the film",
        body: [
          "Vacuum sealing is harder on film than any other closure, because the bag is pulled tight against the product. How hard depends on what you are packing. Use the table to judge what kind of bag your contents need.",
        ],
        table: {
          head: ["Contents", "Risk under vacuum", "What helps"],
          rows: [
            ["Smooth blocks, cheese, frozen portions", "Low", "Standard gauge is usually enough"],
            ["Jerky and dried meat", "Medium to high, hard edges", "Heavier gauge, puncture layer"],
            ["Bone-in cuts", "High, sharp points", "Pad bone ends, heaviest gauge"],
            ["Dry pasta and crackers", "High, sharp corners", "Pad or pack in an inner bag first"],
            ["Powders and flour", "Low puncture, high seal contamination", "Keep the seal zone clean, wide seal"],
          ],
        },
      },
      {
        h: "Specifying the bag",
        body: [
          "Most vacuum bag problems come from information left out at the start. Give us these details and the bag will be built for your process.",
        ],
        list: {
          items: [
            "Sealer type: external suction or chamber, and the model if known",
            "The sharpest or hardest item you pack",
            "Whether bags will be frozen, chilled or kept at room temperature",
            "Product dimensions, including height",
            "Where the label or flat print area should sit",
            "Whether you need a tear notch for opening",
          ],
        },
        link: { before: "For sealed storage without a vacuum machine, the ", text: "mylar food storage bag with oxygen absorbers", href: "/mylar-food-storage-bag/", after: " is the simpler route." },
      },
      {
        h: "Testing before a full order",
        body: [
          "A trial with real product shows puncture and seal problems before they cost you a batch.",
        ],
        list: {
          ordered: true,
          items: [
            "Order a plain sample of the bag in your chosen size.",
            "Pack your sharpest product and run it through your sealer.",
            "Leave the sealed bag for a few days and check that it is still tight.",
            "Freeze one if you plan to freeze, then handle it as a customer would.",
            "Adjust the gauge or size and approve the printed proof.",
          ],
        },
        link: { before: "Our ", text: "guide to plain and printed samples", href: "/resources/packaging-sampling-guide/", after: " explains what each kind of sample can tell you." },
      },
    ],
  },
  'personalised-mylar-bags': {
    asks: [
      { q: "Can personalized mylar bags change the design across one order?", a: "Often, yes, and it is worth confirming when you ask for a quote. Digital print uses no plates, so several designs or names can usually run within one order as long as they share the same bag size and structure. Each design still needs its own artwork file and its own proof approval. Tell us how many versions you want and the quantity of each when you ask for a quote." },
      { q: "Who usually orders personalized mylar bags?", a: "Small producers testing a product, makers releasing limited batches, businesses packing gifts or samples for a client, and event organizers who want a name or date on a small run. What they share is a short quantity where each run is different, which is where digital printing on film makes sense and plate based printing does not." },
      { q: "Why are personalized mylar bags quoted differently from a bulk run?", a: "Every order carries setup work that happens once: preparing the files, setting up the film and approving color. On a large run that work is spread thin; on a few hundred bags it is a bigger part of each one. Compare quotes at the quantity you actually need rather than against a bulk figure seen elsewhere." },
      { q: "How do colors on personalized mylar bags compare with a paper proof?", a: "Digital print on film has a wider color tolerance than offset print on board, and the metallized surface affects how inks read unless there is white beneath them. Ask for a printed sample before committing if a color has to match exactly, such as a brand color your client is particular about. Approve against that sample rather than a screen." },
      { q: "Can personalized mylar bags include a client's logo for a corporate gift?", a: "Yes, provided you have permission to use the logo and a good quality vector file of it. Put the client logo and any message on the front panel and keep your own branding small on the back if you want it there at all. Check spelling of names and titles twice, because a short run gives little room to absorb a mistake." },
      { q: "Do personalized mylar bags still have a full barrier?", a: "They can, but the print route and the barrier structure have to be chosen together. Not every barrier laminate takes digital print, so the most extreme barrier options may not be available on a short personalized run. For most snacks, sweets, tea and dry gifts the digitally printable structures give ample protection. Tell us the product and we will confirm what works." },
      { q: "What should I personalize on personalized mylar bags: the bag or a label?", a: "Print directly on the bag when the design is the gift or the product, such as a branded batch release. Use a plain or lightly printed bag with a personalized label when every bag needs a different name, because changing a label is easier than producing many bag designs. Mixing both is common: printed brand bag, personalized sticker." },
      { q: "Can I order personalized mylar bags in more than one size?", a: "Yes, but each size is its own setup, so on a short run you get more for your budget by picking one size that fits all your contents. If your products differ a lot in volume, two sizes is a sensible compromise. Send the largest and smallest items and we will suggest whether one size covers both." },
      { q: "How should names and dates be laid out on personalized mylar bags?", a: "Give them their own clear area with plenty of space around them, away from the zip and the seals. Use a clean typeface at a size that reads from arm's length. If you have many variations, set them all up in one file with the same position so that each version looks consistent and nothing drifts toward a seal." },
      { q: "Are personalized mylar bags a good way to test a new product before a large order?", a: "They are one of the best. A short digital run lets you put a real printed pack in front of customers, see how it sells and adjust the design before investing in a big run. Once the design is settled and volumes are known, you can move to a larger order with the same bag size." },
    ],
    guide: [
      {
        h: "When a short personalized run makes sense",
        body: [
          "Personalized bags earn their place where each run is different and quantities are small. The table shows the common reasons people order them and what to plan for in each case.",
        ],
        table: {
          head: ["Reason", "Typical setup", "Plan for"],
          rows: [
            ["Limited batch release", "One design, short run, batch name or number", "A proof for each batch"],
            ["Client branded gifts", "Client logo, message, one size", "Logo permission and a vector file"],
            ["Event favors", "Names or dates, small quantity", "Consistent text position in every version"],
            ["Product testing", "Draft design on a real bag", "Feedback before a larger order"],
            ["Small producer launch", "Single size across a small range", "Labels for flavor or variety changes"],
          ],
        },
        link: { before: "The article on ", text: "digital versus offset printing for packaging", href: "/blog/digital-printing-vs-offset-printing-for-packaging/", after: " explains why short runs suit digital print." },
      },
      {
        h: "What to send with your request",
        body: [
          "Short runs move quickly, so having the details ready keeps the proof stage to a single round.",
        ],
        list: {
          items: [
            "Number of designs and quantity of each",
            "Bag size, or the product it holds",
            "Artwork for each version in vector or high resolution format",
            "Any colors that must match closely",
            "Closure options: zip, tear notch, hang hole",
            "Whether you want a printed sample before the run",
          ],
        },
      },
      {
        h: "From idea to a box of bags",
        body: [
          "This sequence keeps a personalized order simple, even with several versions.",
        ],
        list: {
          ordered: true,
          items: [
            "Pick one bag size that fits your contents.",
            "Build every design on the same dieline with text in the same place.",
            "Send files and quantities for a quote.",
            "Check each proof carefully for names, dates and spelling.",
            "Approve, and production follows in 3 to 5 business days.",
          ],
        },
        link: { before: "For a sense of what drives a short run quote, our ", text: "guide to packaging cost factors", href: "/resources/packaging-cost-factors/", after: " breaks down setup, material and finishing." },
      },
    ],
  },
  'resealable-mylar-bags': {
    asks: [
      { q: "Where should the zip sit on resealable mylar bags?", a: "High enough above the fill that a hand or a scoop goes in without spilling, and low enough below the tear notch that opening the bag does not cut through it. Sit the bag on the bench filled, measure from the top of the product, and leave a clear gap. Trimming that gap to save film makes the bag awkward exactly where it should be easy." },
      { q: "How do resealable mylar bags show they have not been opened?", a: "The tear notch sits above the zip. The top of the bag is heat sealed, so the first opening means tearing that strip off. A customer can see straight away whether the strip is still there. After the first use the zip does the reclosing. Tell customers to tear at the notch, not cut lower down." },
      { q: "Why will the zip on my resealable mylar bags not close?", a: "Usually product has got into the track: crumbs, powder, sugar or coffee grounds. A small amount stops the two halves meeting along their full length. Fill through a funnel that reaches below the zip, tap the bag before sealing, and print a short note for customers to brush the track clear. Sticky or oily products need a wider track." },
      { q: "Can resealable mylar bags hold pet food?", a: "Yes, they are common for treats and smaller bags of dry food. Pet owners open the bag daily, so a strong zip and good headroom matter. For larger bags, a wider zip that a hand can work easily, and a gusset that keeps the bag standing as it empties, make daily use easier. Avoid oily treats near the zip track if you can." },
      { q: "Do resealable mylar bags suit coffee?", a: "They do, and a zip is a common feature on retail coffee bags. Freshly roasted beans release gas, so you will also want a one-way valve so the sealed bag does not puff up. The zip keeps the beans fresh between brews once opened. Leave room for the valve on the front panel layout, since artwork has to work around it." },
      { q: "How does the zip affect the artwork on resealable mylar bags?", a: "The zip band creases the film across the bag, and the tear strip removes a band of artwork on first opening. Text or logos running through either will break. Keep important copy below the zip line and treat the tear strip as space for a simple pattern or color, nothing you need the customer to read." },
      { q: "Are there different zip types for resealable mylar bags?", a: "Yes. Standard press-to-close zips suit most products. Wider tracks are easier for children, older customers or people with gloved hands. If your product needs a child resistant closure, ask at quote stage whether one is available in your size. Any change of zip changes the bag build, so settle it before artwork starts." },
      { q: "Do resealable mylar bags lose barrier through the zip?", a: "A closed zip is not as tight as a heat seal, so some air exchange happens once the bag is in use. That is why the heat seal above the zip matters: it keeps the product fully sealed until first opening. After that the zip slows moisture and air rather than stopping them completely, which is fine for products used within weeks." },
      { q: "How much product should resealable mylar bags hold?", a: "Enough for a customer to use over days or weeks, not months. A huge bag that sits open for a long time will go stale however good the zip is. Look at how quickly a typical customer works through your product, and size the bag so they finish it while it is still fresh." },
      { q: "Can resealable mylar bags be refilled by customers?", a: "Some brands sell refills in simpler bags and invite customers to keep their printed resealable bag. That works if the zip track is sturdy and the bag stays clean. Tell customers to empty and wipe the bag before refilling, and do not promise the original barrier performance on reuse." },
    ],
    guide: [
      {
        h: "How products behave in a resealable bag",
        body: [
          "The zip is only useful if it keeps working through the life of the pack. Some products are kind to it, others clog it. Use the table to plan the zip and fill for your product.",
        ],
        table: {
          head: ["Product", "How it treats the zip", "What to specify"],
          rows: [
            ["Whole bean coffee", "Light oil, little dust", "Standard zip, one-way valve"],
            ["Ground coffee", "Fine grounds in the track", "Funnel filling, wider headroom"],
            ["Dry pet treats", "Crumbs and some oil", "Sturdy zip, gusset base"],
            ["Candy and gummies", "Sugar can stick", "Wider track, keep fill well below zip"],
            ["Nuts and trail mix", "Salt and oil", "Standard zip, tear notch"],
          ],
        },
        link: { before: "For a bag that also faces forward on a shelf, ", text: "stand up mylar bags with gussets", href: "/stand-up-mylar-bags/", after: " add a base that keeps it upright." },
      },
      {
        h: "Layout points around the zip",
        body: [
          "The zip and tear strip take space from the artwork. Plan for them from the start, not after the proof comes back.",
        ],
        list: {
          items: [
            "Mark the zip band on the dieline and keep text out of it",
            "Treat the tear strip as disposable space",
            "Place opening instructions next to the tear notch",
            "Keep the barcode well below the zip",
            "Allow for a valve if the product needs one",
          ],
        },
        link: { before: "Our ", text: "dieline and artwork setup guide", href: "/resources/dieline-and-artwork-guide/", after: " shows how bleed and safety areas work on a template." },
      },
      {
        h: "Setting the headroom",
        body: [
          "Getting the gap between fill and zip right is the single most useful check on a resealable bag. Do it with real product.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill a sample bag to your target weight.",
            "Measure from the top of the product to the zip.",
            "Try reaching in by hand or with your scoop.",
            "Adjust the bag height if it is tight.",
            "Confirm the final height on the dieline before artwork starts.",
          ],
        },
      },
    ],
  },
  'small-mylar-bags': {
    asks: [
      { q: "How much space should I leave above the fill in small mylar bags?", a: "More than feels natural. On a 2 by 3 inch bag the seal band takes a large share of the height, and any product that drifts into it stops the seal from closing cleanly. Fill a sample, tap it down, and check there is a clear strip of film above the product that is wider than the sealer jaws. If not, go up a size." },
      { q: "What are small mylar bags most often used for?", a: "Samples, single servings, trial sizes of tea, spices, coffee and supplements, small jewelry or hardware parts, seeds, and small high value goods. They are also used as inner bags inside a gift box or subscription pack. In every case the quantity is small enough that a larger bag would look half empty and waste film." },
      { q: "How do I fill small mylar bags without spilling into the seal?", a: "Use a narrow funnel or a scoop sized to the bag opening. Open the bag fully with a fingertip first, since small bags tend to stick shut. Fill over a tray so spills are easy to collect, and wipe the inside of the top edge before sealing. Going slowly on the first few hundred is quicker than resealing failed bags." },
      { q: "Can small mylar bags carry all the required labeling?", a: "Space is tight. A single brand mark, the product name and the required details usually fill the whole face. If your product needs ingredients, directions and warnings, consider a back label, a fold-out card in an outer pack, or a slightly larger bag. Do not shrink text below a readable size to make it fit." },
      { q: "Do small mylar bags need a zip?", a: "For single use sachets and samples, no. A heat seal and a tear notch are enough, and leaving the zip off saves space and keeps the seal zone clean. Add a zip when the customer will use the contents over several sittings, such as a small pouch of tea or a trial pack of coffee, and allow extra height for it." },
      { q: "Are small mylar bags good for mailing samples?", a: "They work well. They are light, flat and protect the contents from moisture and light in the post. Put them in a padded envelope or a small box rather than a plain envelope, since sorting machines can crush or snag a loose pouch. A hang hole is not needed for mailing, so leave it off and use the space for text." },
      { q: "What gauge do small mylar bags need?", a: "A standard laminate is fine for most uses. At this size the bag carries very little weight, so handling loads are small. The exception is sharp or hard contents such as screws, seeds with spines or jewelry with points. For those, ask for a heavier film or put the item in a small inner bag first." },
      { q: "Can I write on small mylar bags by hand?", a: "On a matte area, yes, with a fine permanent marker. Gloss film smears. If you plan to write batch numbers, dates or flavors by hand, ask for a printed matte panel or a white box on the design. A small sticker is another option and lets you print details on a desktop printer." },
      { q: "Should small mylar bags be clear on one side?", a: "A clear back is popular for samples and small parts because customers like to see what they are getting. The clear side lets light in, so it suits products that are not light sensitive or that are used soon. For tea, coffee, spices and supplements that sit for weeks, a fully opaque bag protects better." },
      { q: "How do small mylar bags compare with flat pouches?", a: "They overlap a lot. Small mylar bags are usually chosen for the metal barrier on a small fill, while flat pouches cover a wider range of films including clear and kraft. If your small product is not sensitive to oxygen or light, a simpler flat pouch may be enough. If it is, stay with mylar." },
    ],
    guide: [
      {
        h: "Planning for the tiny face",
        body: [
          "There is very little printable area on a small bag, and the seal bands take some of it. Most small bag designs that fail do so because they try to fit a full size design. Work out what must be there first and let everything else go.",
        ],
        list: {
          items: [
            "One brand mark at a size that reads at arm's length",
            "Product name or flavor in plain type",
            "Net weight",
            "Any required warnings or details",
            "A tear notch indicator if the bag is sealed",
            "Space for a batch sticker if you use one",
          ],
        },
      },
      {
        h: "Which small size fits which use",
        body: [
          "Small bags come in a narrow band of sizes, so picking the right one is mostly about the product and how it is handled. Every run is custom sized, but these starting points help.",
        ],
        table: {
          head: ["Use", "Starting size", "Notes"],
          rows: [
            ["Single serve samples", "About 2 by 3 inches", "Heat seal and notch, no zip"],
            ["Tea or coffee trial packs", "About 3 by 4 inches", "Zip if used over several cups"],
            ["Small parts and jewelry", "About 3 by 4 inches", "Heavier film for sharp items"],
            ["Supplement sample packs", "About 3 by 5 inches", "Opaque for light protection"],
            ["Inner bags in gift boxes", "About 4 by 6 inches", "Match to the box insert"],
          ],
        },
        link: { before: "For one specific small fill, see our ", text: "3.5 gram mylar bags", href: "/3-5-mylar-bags/", after: ", which are sized around that common retail weight." },
      },
      {
        h: "Filling a small run by hand",
        body: [
          "Many small bag buyers fill by hand. This sequence keeps the seal zone clean.",
        ],
        list: {
          ordered: true,
          items: [
            "Open each bag fully before filling.",
            "Fill with a funnel or scoop sized to the opening.",
            "Tap down and wipe the top edge.",
            "Seal across the full width.",
            "Check each seal before packing.",
          ],
        },
      },
    ],
  },
  'stand-up-pouches': {
    asks: [
      { q: "How deep should the base gusset be on stand up pouches?", a: "Deep enough to keep the pouch standing when it is nearly empty, not just when it is full. A common mistake is setting it for the full pouch and finding the pouch slumps halfway through the selling life. Tell us the fill volume and height, and the gusset is sized for the whole range of fill." },
      { q: "What is the difference between a K-seal and a doyen base on stand up pouches?", a: "Both are ways of sealing the base gusset. A doyen base seals in a U shape and suits lighter fills. A K-seal adds angled seals at the corners, which supports heavier fills and keeps the base flatter. The choice affects how well the pouch stands and how the base looks." },
      { q: "Why does artwork look different on filled stand up pouches?", a: "The bottom gusset spreads out when filled, pulling the lower part of the front panel into a curve. Text and logos near the base distort. Keep important content in the upper two thirds of the face, and use the lower part for color, pattern or a simple image." },
      { q: "Can stand up pouches stand next to rigid boxes on a shelf?", a: "Yes, if they are built to. A well specified pouch stands face on beside boxes and jars. A poorly specified one leans or slumps, which looks bad next to rigid packaging. The base gusset and the fill height decide it, so send real fill details rather than relying on a default." },
      { q: "How tall should stand up pouches be compared with their width?", a: "Most retail fills sit between about 100 grams and 1 kilogram, and the shape matters as much as the volume. A tall, narrow pouch gives the brand more face but tips over more easily as it empties. A shorter, wider pouch is steadier but takes more shelf width. Tell us how much shelf space you have and we will balance the height, width and gusset against it." },
      { q: "Should stand up pouches have a window?", a: "A window works well for products that sell on looks, such as granola, nuts or pasta. It reduces the barrier area, so it suits products that are not very sensitive to oxygen or light. Place it in the upper part of the face so it shows the product, not air at the top of a settled fill." },
      { q: "Do stand up pouches need a hang hole?", a: "Only if they will hang on peg hooks. A hang hole adds height at the top, takes space from the design and is not needed for shelf display. Some retailers ask for both options, so ask your buyer how they will merchandise the product before deciding." },
      { q: "Are stand up pouches suitable for wet or liquid products?", a: "Liquids and sauces need a different specification from dry goods: a stronger seal, a sealing layer suited to the product and often a fitment for pouring. Tell us the product, its temperature at filling and how it will be dispensed, and we will say whether a pouch is a sensible format for it. Most stand up pouches carry dry goods, and the advice here is written mainly for them." },
      { q: "How do stand up pouches behave in shipping cartons?", a: "Packed upright and snug, they ship well. Packed loose, they shift and the base can crush. Size the carton to hold the pouches upright in rows, and use a divider for heavier fills. Avoid stacking cartons so heavily that the bottom row is squashed." },
      { q: "When is a flat pouch a better choice than stand up pouches?", a: "When the product does not need to stand on a shelf: samples, single servings, mailers and products that hang on a peg. A flat pouch uses less film and is simpler to fill. If the product needs to face forward on a shelf, stand up pouches are worth the extra material." },
    ],
    guide: [
      {
        h: "Base types and what they suit",
        body: [
          "The base construction is what lets a pouch stand. Pick it for the fill weight and how the pouch will be used.",
          "The two common bases are the doyen, sealed in a rounded U across the bottom, and the K-seal, which adds angled seals at each corner. Both can stand well; the difference shows up with heavier fills and in how the pouch behaves as it empties. A shopper rarely notices the base. They notice a row of pouches leaning into each other.",
        ],
        table: {
          head: ["Base", "Suits", "Watch"],
          rows: [
            ["Doyen (U-shaped seal)", "Lighter fills such as snacks, loose tea and dried fruit", "Can slump once the pouch is less than half full"],
            ["K-seal", "Heavier fills such as rice, grains and dry pet food", "Corners are stiffer, so the base sits flatter"],
            ["Doyen with a deeper gusset", "Light but bulky fills such as puffed snacks", "Extra film on the base, worth it for stability"],
            ["K-seal on a tall, narrow pouch", "Products that need a lot of face height for the brand", "Tall pouches tip easily, so test at low fill"],
          ],
        },
        link: { before: "If standing is not needed, compare with ", text: "flat pouches for samples and sachets", href: "/flat-pouches/", after: " which use less film and suit products that hang or ship flat." },
      },
      {
        h: "Artwork checklist for a standing pouch",
        body: [
          "A pouch on a shelf is viewed face on, slightly from above. Plan the design for how it looks filled, not flat.",
          "A flat proof hides the curve the base puts into the lower face. Ask for a filled sample, or at least fold a printout into roughly the filled shape, and look at it from shelf height before you approve.",
        ],
        list: {
          items: [
            "Key content in the upper two thirds of the face",
            "No small text near the base gusset",
            "Barcode on a flat area, usually the back",
            "Zip band and tear strip kept clear of text",
            "Window placed to show product, not air",
          ],
        },
        link: { before: "Our ", text: "packaging design checklist before release", href: "/resources/packaging-design-checklist/", after: " covers hierarchy, barcodes and regulated panels." },
      },
      {
        h: "Specifying a pouch that stays upright",
        body: [
          "Follow these steps so the pouch stands through its whole shelf life. The test at a quarter full is the one most buyers skip, and it is the one that shows whether a shelf of half sold stock will still look tidy.",
        ],
        list: {
          ordered: true,
          items: [
            "Measure the fill volume and the height you want.",
            "Choose the base type for the fill weight.",
            "Size the gusset for the pouch when nearly empty.",
            "Test with a sample filled to full, half and a quarter.",
            "Approve the dieline and artwork.",
          ],
        },
      },
    ],
  },
  '3-oz-paper-cups': {
    asks: [
      { q: "Is a 3 oz paper cup the right size for a double espresso?", a: "Yes, with a little room to spare. A double shot fills well under the brim, which leaves space for crema and keeps the cup from spilling when it is passed across the counter. A single shot looks small in it, which some bars like because it reads as a proper espresso cup. Pour into one before ordering and see how the shot sits." },
      { q: "Can 3 oz paper cups be used for takeaway espresso?", a: "We would not plan on it. Lids made for this rim size are hard to find, and an open espresso carried down the street spills. If customers often leave with espresso, offer a 4 ounce cup with a fitted lid for takeaway and keep 3 oz paper cups for drinking at the bar or table. That split avoids the most common complaint with this size." },
      { q: "Are 3 oz paper cups good for in-store food and drink sampling?", a: "They are one of the most common sample sizes. They hold a sip of juice, soup, cold brew or a small spoonful of something, they are light to carry on a tray, and they cost little in board. Most samples are drunk standing next to the stand, so no lid is needed. Put a tray and a bin close by so empties do not end up on shelves." },
      { q: "How many 3 oz paper cups fit on a sampling tray?", a: "It depends on the tray and the rim diameter of your cup, which we set when we size it. Lay a few sample cups on your tray before ordering, leaving a gap between rims so staff can pick them up without knocking the next one. If you use the same tray every time, give us its inside size and we will keep that in mind when sizing the cup." },
      { q: "What can be printed on 3 oz paper cups?", a: "Very little, and that is fine. The printable band is small and much of it is covered by fingers. A logo, a short name or a simple repeating pattern is all that reads at this size. Detailed artwork, small text and web addresses get lost. If you need to explain the product, do it on a card at the tasting stand rather than on the cup." },
      { q: "Do 3 oz paper cups need a double wall for hot espresso?", a: "No. Espresso is drunk in a few sips, so a single-wall cup with a hot lining is enough. The cup does not stay in the hand long enough to get uncomfortable. A double wall adds cost and bulk for no real gain at this size. Save insulated cups for drinks customers hold for several minutes." },
      { q: "Can 3 oz paper cups hold cold drinks and samples?", a: "Yes. The lining that holds hot coffee also holds cold juice, water or a small taste of a cold drink for the short time a sample lasts. Condensation is not an issue at this volume because the cup is emptied almost immediately. For cold drinks that sit for a long time, a cup designed for cold service is a better pick." },
      { q: "How should 3 oz paper cups be stored behind an espresso bar?", a: "Keep a sleeve or two by the machine and the rest in their carton in a dry spot. Stack them rim down on a clean shelf, away from steam wands and drip trays, because damp board softens and stains the print. Small cups tip easily, so a short cup dispenser or a tray with a lip keeps the stack tidy." },
      { q: "Do 3 oz paper cups work for tasting flights?", a: "They are well suited. A row of three or four small cups on a board lets customers compare coffees, teas or juices side by side. Print a number or letter on each cup design, or put a small label under each position on the board, so customers can tell the samples apart. Keep the cup design simple so the drink is the focus." },
      { q: "How do 3 oz paper cups compare with ceramic espresso cups?", a: "Ceramic keeps espresso hotter and feels more premium, but needs washing and replacing. Paper cups suit busy counters, events and pop-ups where washing is not practical. Some bars use ceramic in-house and paper for events or very busy periods, with the same logo on both so the brand stays consistent." },
    ],
    guide: [
      {
        h: "Where a 3 oz cup earns its place",
        body: [
          "A 3 ounce cup is a stay-in-place size. It suits drinks that are finished in seconds at the counter or the tasting table. Once a drink has to travel, a bigger cup with a fitted lid is the practical choice.",
          "The table shows where it works and where it does not.",
        ],
        table: {
          head: ["Use", "Good fit?", "Why"],
          rows: [
            ["Espresso at the bar", "Yes", "Drunk in place, no lid needed"],
            ["Sampling in a store", "Yes", "Light, cheap, finished at the stand"],
            ["Tasting flights", "Yes", "Several small cups compare side by side"],
            ["Takeaway espresso", "No", "Lids for this size are hard to find"],
            ["Small drinks for children", "Sometimes", "Fine seated, spills if carried"],
          ],
        },
        link: { before: "If customers want a small drink to carry, ", text: "6 oz paper cups for cortados", href: "/6-oz-paper-cups/", after: " are the next size up and easier to fit with a lid." },
      },
      {
        h: "Keeping the design readable",
        body: [
          "There is not much room on a cup this size, and hands cover part of it. Simple designs work best.",
        ],
        list: {
          items: [
            "One logo, large enough to read across a counter",
            "One or two colors",
            "No small text or web addresses",
            "A repeating pattern if you want full coverage",
            "Flight numbers or letters if the cups are used for tastings",
          ],
        },
        link: { before: "Our article on ", text: "preparing artwork for custom packaging", href: "/blog/how-to-prepare-artwork-for-custom-packaging/", after: " covers file setup for small print areas." },
      },
      {
        h: "Setting up a sampling station",
        body: [
          "A good sampling setup keeps cups moving and the area tidy.",
        ],
        list: {
          ordered: true,
          items: [
            "Choose a tray that holds the cups without crowding.",
            "Pour samples in small batches so they stay at the right temperature.",
            "Place a bin for used cups next to the stand.",
            "Keep spare cups in their sleeve out of the way.",
            "Refill the tray as it empties, not all at once.",
          ],
        },
      },
    ],
  },
  '6-oz-paper-cups': {
    asks: [
      { q: "What drinks are 6 oz paper cups best suited for?", a: "Cortados, small flat whites, macchiatos with extra milk, small teas, hot chocolate for children and small filter coffees. It is the size for a customer who wants a proper drink but not a full cup. It also works for kids' portions of juice or milk. If you are serving a standard coffee, 8 ounces or more is what customers expect." },
      { q: "How should 6 oz paper cups appear on a café menu?", a: "Cafés that use this size well treat the 6 ounce as its own drink at its own price, not a quiet downsize of the 8 ounce. Customers notice when a smaller cup costs the same. Name it on the menu, such as cortado or small, so the size is a choice." },
      { q: "Do 6 oz paper cups need a double wall?", a: "If the drink is carried, a double wall makes it more comfortable to hold. If it is drunk at the counter or a table, single wall with a hot lining is enough. Many cafés use single wall for in-house service and double wall for takeaway, or add a sleeve to single wall cups when needed." },
      { q: "Do lids fit 6 oz paper cups?", a: "Lids for this size exist, but they are matched to the rim diameter rather than the volume, so check fit with the exact cup you order. Ask for a plain sample and test it with your lid supplier's lids before ordering a full printed run. A lid that does not seat fully will leak." },
      { q: "Can 6 oz paper cups be used for cold drinks?", a: "For short periods, yes. A hot lined cup holds cold drinks while they are being drunk. For iced drinks that sit for a long time, condensation softens the outside of the cup, so a cold drink cup is a better pick if iced drinks are a big part of your menu." },
      { q: "Are 6 oz paper cups a good choice for events and catering?", a: "Yes. At events, many people want a small coffee or tea rather than a full cup, and a smaller cup cuts waste from half finished drinks. They are also lighter to carry in bulk. Pair them with a sleeve or a double wall build if guests will be walking around with hot drinks." },
      { q: "What artwork works on 6 oz paper cups?", a: "A modest printable band means simple designs read best. A logo, a short line of text and one or two colors work well. Detailed illustrations get lost, and fine text is hard to read. Keep the logo away from the area a customer's hand covers when holding the cup." },
      { q: "How are 6 oz paper cups different from 3 oz cups?", a: "A 3 ounce cup is for espresso and samples drunk on the spot. A 6 ounce cup holds a small milk drink or tea, often carried. The bigger size also gives a bit more room for print and a better chance of finding a lid. Many cafés stock both." },
      { q: "Should children's drinks go in 6 oz paper cups?", a: "They suit children well: a smaller volume of hot chocolate or milk that cools quickly and is easier for small hands. Use a double wall or sleeve for anything hot, and check the drink temperature before serving. A fun design for children's cups is an option if you offer them as a menu item." },
      { q: "How many sizes should a café stock alongside 6 oz paper cups?", a: "Most cafés manage with three sizes: a small cup for espresso or cortado, a standard cup and a large cup. The 6 ounce often fills the small slot. Fewer sizes means simpler storage and ordering, so only add the 6 ounce if it is a distinct drink on your menu." },
    ],
    guide: [
      {
        h: "Making a small cup a deliberate choice",
        body: [
          "A 6 ounce cup works when customers see it as a distinct drink, not a smaller version of the usual. Menu names and pricing do most of that work. The cup itself should look like part of a range.",
          "Where it goes wrong is when the small cup replaces the regular one to trim costs. Regulars spot the difference on the first visit, and a cup meant to add choice ends up reading as short measure. Start from the drinks below and let the cup follow.",
        ],
        table: {
          head: ["Drink", "Why 6 oz suits it", "Build"],
          rows: [
            ["Cortado", "Classic small milk drink", "Single wall in house, double wall to go"],
            ["Small tea", "A cup rather than a mug", "Single wall with sleeve if carried"],
            ["Children's hot chocolate", "Smaller portion, cools faster", "Double wall for small hands"],
            ["Small filter coffee", "For customers who want less", "Single or double wall"],
          ],
        },
        link: { before: "For takeaway drinks, ", text: "custom double wall paper cups", href: "/custom-double-wall-paper-cups/", after: " add insulation without a separate sleeve." },
      },
      {
        h: "Specifying the cup",
        body: [
          "Get these details right before ordering a printed run. The lid is the one most often left until last, and a printed run of cups that no lid in your stock fits is an expensive lesson.",
        ],
        list: {
          items: [
            "Single or double wall, depending on how the drink is served",
            "Lid fit confirmed with a sample",
            "Simple artwork sized for the printable band",
            "Logo placed away from the grip area",
            "Matching design across your cup sizes",
          ],
        },
      },
      {
        h: "Adding a 6 oz size to your menu",
        body: [
          "Bring in the new size so customers see it as a choice.",
        ],
        list: {
          ordered: true,
          items: [
            "Decide which drinks it will serve.",
            "Give it a menu name and its own price.",
            "Test lid fit and wall type with samples.",
            "Match the design to your other cup sizes.",
            "Order a printed run and train staff on the new size.",
          ],
        },
        link: { before: "For espresso and samples, compare with ", text: "3 oz paper cups for espresso", href: "/3-oz-paper-cups/", after: ", which are made to be used at the counter." },
      },
    ],
  },
}
