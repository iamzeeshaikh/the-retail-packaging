import type { DepthMap } from './index'

export const depthD: DepthMap = {
  'cardboard-snack-boxes': {
    asks: [
      { q: "Which snacks are cardboard snack boxes a poor choice for?", a: "Anything wet, sauced or served straight from a fryer at full heat. A snack box is open at the top and built for dry handling, so a loaded nacho portion or chili fries will soften the walls before the customer finds a seat. A tray with a coated base suits those better. Nuts, pretzels, popcorn, kettle chips and candy bites are the natural fill." },
      { q: "How full should a cardboard snack box be at the counter?", a: "Fill to just below the top edge, not heaped above it. Snacks piled over the rim spill the moment the box is gripped, and staff end up topping off by eye, which lets portion size drift over a long event. Send us the weight or volume you serve and we will size the box so a level fill still looks generous." },
      { q: "Do cardboard snack boxes need a lid for events?", a: "Usually not when the snack is eaten straight away, because a lid gets thrown out on the walk back to the seat. If boxes are filled before the gates open and wait behind the counter, a tuck lid keeps dust and stray hands out. Tell us how long filled boxes sit and we will say whether a closure earns its place." },
      { q: "Can cardboard snack boxes be filled ahead and stacked behind a stand?", a: "Only if the box closes flat. An open-top snack box cannot carry another box on its rim without crushing it, so pre-filled stacking needs a closing top that takes the weight and a base footprint that sits square on the box below. If you plan to pre-fill, say so at the start, since it changes the style rather than just the board." },
      { q: "Will oily snacks mark the inside of cardboard snack boxes?", a: "Roasted nuts and kettle chips carry surface oil that shows on uncoated board after a few hours. For a quick sale it rarely matters. If boxes are filled in advance or sold sealed on a shelf, ask for a grease-resistant interior, and tell us whether the snack touches the board or sits in a bag, because that decides which stocks are suitable." },
      { q: "What should I ask a supplier about food contact for cardboard snack boxes?", a: "Ask which board and coating will touch the snack, and ask for written documents covering that exact stock and ink system. Loose snacks in direct contact are a different case from a box holding a sealed bag, so describe the contact plainly. Keep the paperwork on file, since venue operators and inspectors sometimes ask to see it." },
      { q: "How do cardboard snack boxes compare with paper snack bags?", a: "A box stands up on a seat arm or a counter and keeps its shape when half empty, while a bag folds over and gets crushed in a pocket. Bags pack flatter and weigh less in freight. In a seated venue the box behaves better; at a walk-up counter where people eat on the move, a bag is often enough." },
      { q: "Can one cardboard snack box design cover several flavors?", a: "Yes. A common approach is one shared print with a clear panel left blank, then a small flavor sticker or stamp applied at filling. That keeps you on one run of boxes instead of five small ones, and you are not left holding printed stock for the flavor that sold slowly." },
      { q: "How do cardboard snack boxes cope at outdoor events?", a: "Cold is not the problem; rain and wet counters are. A box set down in a puddle of spilled drink wicks water at the base and the corners go soft. For open-air venues, ask about a moisture-resistant outer coating, and keep flat stock in its cases off the ground so it is dry when you fold it up." },
      { q: "What size cardboard snack box suits a sharing portion?", a: "Sharing boxes work best wide and low, near the 7 × 5 × 3 in end of the range, so two people can reach in without digging. A tall narrow box makes the second person tip it. Tell us the snack as well as the weight, because puffed corn needs far more room than the same weight of nuts." },
    ],
    guide: [
      {
        h: "Matching the snack box to the venue",
        body: [
          "The same snack box can fail in one venue and work perfectly in the next, because handling changes more than the contents do. Start from where the box is eaten and how it gets there, then choose the build.",
        ],
        table: {
          head: ['Venue', 'How the box is handled', 'What to specify'],
          rows: [
            ['Cinema seat', 'Held on a lap or balanced on an armrest for a whole film', 'Flat stable base and an edge strong enough to lift from one side'],
            ['Stadium concourse', 'Carried with a drink through crowds and up steps', 'Doubled top edge, a footprint that fits one hand, outside coating for spills'],
            ['Fair or festival stand', 'Filled fast in batches and eaten standing outdoors', 'Moisture-resistant outer and a quick pop-open style'],
            ['Retail shelf or vending', 'Sold closed, picked up and turned over by shoppers', 'Closing top, panel space for ingredients and allergens, barcode area'],
            ['Office or corporate event', 'Pre-portioned and laid out on a table', 'Tuck lid against dust and the logo on the lid panel'],
          ],
        },
        link: { before: "If you are still choosing the board itself, our ", text: "packaging material guide compares paperboard grades", href: '/resources/packaging-material-guide/', after: " in plain terms." },
      },
      {
        h: "What to put in a snack box brief",
        body: [
          "A brief that covers these points gets a specification back that fits the first time. Leave them out and the box tends to be chosen from a picture, which is how the weak-rimmed designs get through.",
        ],
        list: {
          items: [
            'The snack and its portion weight, with a photo of a served portion if you have one',
            'Whether the snack goes in loose or inside a sealed bag',
            'How long filled boxes wait before they are handed over',
            'Indoor or outdoor service, and whether counters get wet',
            'How many flavors or portion sizes will share one design',
            'Storage space for flat stock at the venue',
          ],
        },
        link: { before: "Many stands sell both, and ", text: "custom popcorn boxes sized by volume", href: '/popcorn-boxes/', after: " sit well beside snack boxes on the same counter." },
      },
      {
        h: "Setting up snack box service at a stand",
        body: [
          "Most snack box trouble shows up on the first busy shift, not when someone checks a sample at a desk. A short routine heads it off.",
        ],
        list: {
          ordered: true,
          items: [
            'Agree the portion first, then have a plain sample made so staff can see the fill line on a real box.',
            'Check that flavor or size markings can be read from the server side of the counter, not just the customer side.',
            'Sign off the proof, then allow 3 to 5 business days of production and 5 to 7 business days in transit.',
            'Keep flat boxes in their cases, off the floor, and open one case at a time.',
            'Fold up a working batch before service starts rather than mid-rush, and stand them base down so the edge keeps its shape.',
          ],
        },
      },
    ],
  },

  'catering-boxes': {
    asks: [
      { q: "How much load can a catering box carry?", a: "That depends on the span and the base far more than the walls. Weigh a full order the way your kitchen actually packs it, including hot trays and dressing pots, and send that figure with the footprint. We grade the base to your load rather than quoting a generic rating, since a sandwich platter and a pasta tray of the same size weigh very differently." },
      { q: "Should catering boxes have carry handles?", a: "Handles help when one person carries a box at arm's length, but a cut-out weakens the end wall that is already taking the strain. For heavy platters, carrying from underneath is safer. If you want handles, give us the loaded weight so the panel around the cut-out can be reinforced instead of just punched." },
      { q: "Can hot and cold food share one catering box?", a: "It is better to keep them apart. Steam from a hot tray softens the base and wilts the salad sitting beside it. If one order has both, pack the hot food in its own vented box and the cold items separately. A divider and a coated base slow the problem down, but they do not stop condensation." },
      { q: "Do catering boxes need vents for hot food?", a: "For hot trays on anything longer than a short drive, yes. Trapped steam drips back onto the food and soaks the base. Small vents high on the side walls let moisture out without losing much heat. Leave vents off cold sandwich platters, where they only dry the bread out faster." },
      { q: "Will catering boxes stack safely in a delivery van?", a: "They will if the lid is flat and the box sits square, but the bottom box carries the whole stack, so its walls need specifying for that. Tell us how high drivers stack and what each box weighs. A box that is fine on its own can buckle as the third in a pile on a warm afternoon." },
      { q: "What should I ask about food contact for catering boxes?", a: "First, whether food sits directly on the board or on a platter or liner inside it. Sandwiches laid straight on the base need a stock and coating the supplier can document for direct contact, and greasy wraps need grease resistance as well. If everything goes on a separate platter, the box is outer packaging and the options widen. Get the answer in writing." },
      { q: "Is a catering box better than a catering tray with a separate lid?", a: "A tray with a loose lid is quicker to load and lets food go on the table without a box around it. A one-piece catering box with a hinged lid keeps the lid attached in the van, so it cannot slide off on a corner. If drivers rather than your own staff deliver, the attached lid usually saves more trouble than the tray saves time." },
      { q: "How do I keep sandwiches from sliding around in a catering box?", a: "Fill the footprint or fold in a divider so the rows hold each other up. Sliding happens when a half-empty box is tipped on the way up a staircase. If order sizes vary a lot, two box sizes work better than one big box packed loosely, and they are simpler than a custom insert." },
      { q: "Can catering boxes be branded for corporate clients?", a: "Yes. The lid is what everyone sees when the box lands on a meeting table, so the logo and a reorder line belong there. Many caterers also leave a blank panel for a printed label with the client name and order details, which lets one print run serve every account without new artwork." },
      { q: "How should flat catering boxes be stored in a commercial kitchen?", a: "Flat, in their cases, off the floor and away from dish machines, steam tables and walk-in doors. Large panels warp when one side picks up moisture, and a warped base will not fold square. Keep only the next service's worth folded up and the rest sealed in the case." },
    ],
    guide: [
      {
        h: "Catering box choices by type of order",
        body: [
          "Before settling on a size, look back over a month of orders. The type of food matters more than the headcount, because a hot tray and a sandwich platter for the same number of guests want different boxes.",
        ],
        table: {
          head: ['Order type', 'What goes inside', 'What the box needs'],
          rows: [
            ['Sandwich and wrap platter', 'Rows of cut sandwiches, sometimes on a platter', 'Shallow depth, flat lid for stacking, no vents'],
            ['Hot entrée tray', 'A foil or paper tray of hot food', 'Vents high on the walls, coated base, kept apart from cold items'],
            ['Breakfast spread', 'Pastries, fruit cups and small pots', 'Fold-in divider so items stay in their own areas'],
            ['Multi-order event drop', 'Several orders for one venue, unloaded by a driver', 'Flat stackable lid, reinforced base, label panel for the client name'],
          ],
        },
        link: { before: "The ", text: "box style guide covers lid constructions", href: '/resources/box-style-guide/', after: " if you are deciding between a hinged lid and a separate one." },
      },
      {
        h: "Testing a catering box before you commit",
        body: [
          "A plain sample costs far less than a run that bows in the van. Run these checks with your own food, at full weight, rather than with an empty box on a desk.",
        ],
        list: {
          items: [
            'Load the sample with a real order at its heaviest',
            'Lift it by the ends, the way drivers do, and watch the middle of the base',
            'Carry it up a flight of stairs and see whether anything shifted',
            'Leave a hot tray inside for the length of your longest delivery, then check the base',
            'Stack three loaded boxes for an hour and look at the bottom one',
            'Open it on a table and judge the food the way the client will see it',
          ],
        },
      },
      {
        h: "Ordering catering boxes for a busy kitchen",
        body: [
          "Kitchens run out of boxes at the worst moment, and they rarely have room for a big delivery of flat stock. A little planning keeps both problems away.",
        ],
        list: {
          ordered: true,
          items: [
            'Pick one or two footprints that cover most orders rather than a size for every menu item.',
            'Send the loaded weight and the hottest item for each footprint so the base and coating can be specified.',
            'Approve the dieline and proof, keeping a blank lid panel if you plan to add client labels.',
            'Plan around 3 to 5 business days of production after approval, then 5 to 7 business days in transit.',
            'Reorder before you open the last case, since a kitchen cannot borrow boxes mid-service.',
          ],
        },
        link: { before: "Caterers with steady event work will find ", text: "wholesale ordering, staging and storage advice", href: '/resources/wholesale-order-guide/', after: " useful when planning stock across a busy few months." },
      },
    ],
  },

  'coffee-boxes': {
    asks: [
      { q: "How do I size a coffee box around a filled bag?", a: "Measure a filled, sealed bag rather than a flat empty one. A valved bag can puff slightly in the days after roasting, and a carton cut tight to a flat bag will not close over it. Send a filled bag or its filled dimensions, along with the style: flat bottom, side gusset or stand-up pouch." },
      { q: "Do coffee boxes need a hole for the bag's degassing valve?", a: "No. The valve releases gas into the space around the bag, and a folding carton is not airtight, so the gas leaves through the closure and seams. A hole in the carton only adds a weak point and lets dust in. Keep the valve on the bag and the carton plain." },
      { q: "Can one coffee box design work across several origins?", a: "Yes, and most roasters do exactly that. Print the brand design on the carton and add a small label for origin, roast level and roast date. A new single origin then needs a label, not a print run, and you are never left with boxes for a coffee you have stopped buying." },
      { q: "Where should the roast date go on a coffee box?", a: "On a panel you can mark after packing, such as a bordered blank area on a side panel or a set spot for a label, because the date changes every batch. Never print it. Specialty buyers look for the date first, so give it a clear frame rather than letting a sticker land wherever it fits." },
      { q: "Are coffee boxes suitable for pods or capsules?", a: "Yes, with a different build from a bag carton. Capsules need to sit in counted rows without rattling, usually in a sealed inner pack or individually sealed. Send the capsule format and the count per box, and we will size the carton or add a tray so the rows stay square." },
      { q: "Can a coffee box be shipped on its own for a subscription?", a: "Usually not. A retail carton is built for a shelf and for print, so in a subscription it normally travels inside a mailer or shipping box. If you want the coffee box to be the shipper, it needs a corrugated build and a closure that stays shut, which changes how it prints and how it looks." },
      { q: "Will coffee oils stain a coffee box?", a: "Not while the coffee stays in a sealed bag. Oil only reaches the carton when grounds or drip bags sit loose inside, or a bag leaks. If you pack sample sachets or drip bags straight into the box, tell us, because the board then touches the product and needs a grease-resistant inside and a stock suited to direct contact." },
      { q: "Which finish suits a coffee box sold on a café shelf?", a: "Matte lamination with a spot gloss or foil logo reads well under café lighting and keeps fingerprints down. Full gloss shows smudges after a handful of customers. Uncoated kraft suits a craft roaster's look, but small type is harder to read on it, so keep tasting notes at a decent size." },
      { q: "Can a coffee box hold a bag and a brewing accessory as a gift set?", a: "Yes, with an insert that keeps the pieces apart. A loose scoop, filter pack or small dripper dents the bag and rattles. Send the dimensions of each item and we will lay them out side by side or stacked, keeping the bag face visible when the lid comes off." },
      { q: "Should a coffee box be a tuck end carton or a tray and sleeve?", a: "A tuck end carton is quickest to pack and right for everyday retail bags. A tray and sleeve feels more like a gift and suits limited releases, but it is a second part to handle. If staff are boxing hundreds of bags a week, the tuck end saves real time at the packing bench." },
    ],
    guide: [
      {
        h: "Coffee box builds for different ways of selling",
        body: [
          "Most roasters sell through more than one channel, and one carton rarely suits all of them. Work out which channel carries most of your volume and build the box for that first.",
        ],
        table: {
          head: ['Sales channel', 'What goes inside', 'Box approach'],
          rows: [
            ['Café retail shelf', 'One sealed bag, often a 250 g size', 'Tuck end carton, matte finish, a set spot for the roast date'],
            ['Grocery or specialty store', 'Bags or capsules, stacked several deep', 'Square footprint that stacks, barcode panel, origin readable from the aisle'],
            ['Subscription', 'One or two bags each month', 'Retail carton inside a mailer, or a corrugated box that is the mailer'],
            ['Gift set or limited release', 'Bag plus a mug, scoop or filters', 'Tray and sleeve or lidded box with an insert for each item'],
          ],
        },
        link: { before: "The inner pack matters as much as the carton, so look at ", text: "printed mylar coffee bags for roasted beans", href: '/mylar-coffee-bags/', after: " when you plan the two together." },
      },
      {
        h: "What to send with a coffee box request",
        body: [
          "These answers let us size the carton around the bag and plan the print around the details that change from batch to batch.",
        ],
        list: {
          items: [
            'A filled, sealed bag, or its filled height, width and gusset depth',
            'The bag style: flat bottom, side gusset or stand-up pouch',
            'How many origins or roasts will share one design',
            'Where roast date, origin and tasting notes will be marked',
            'Your brand color as a Pantone reference, not a screen value',
            'Whether the box goes on a shelf, into a mailer, or both',
          ],
        },
        link: { before: "For the details that change every batch, ", text: "custom printed product labels", href: '/custom-labels/', after: " keep one carton design working across the whole range." },
      },
      {
        h: "Rolling out coffee boxes across a range",
        body: [
          "A range stays consistent when the carton is planned once rather than coffee by coffee.",
        ],
        list: {
          ordered: true,
          items: [
            'Choose the bag sizes you will box, usually one or two, and size a carton to each.',
            'Design one master layout with the origin, roast and date areas left as blank panels.',
            'Pack a filled bag into a plain sample and check the closure again after the bag has sat for a day.',
            'Check your brand color on the printed proof, then allow 3 to 5 business days of production and 5 to 7 business days in transit.',
            'Base each reorder on your best seller, since cartons tied to a short-lived origin are the ones left in storage.',
          ],
        },
      },
    ],
  },

  'cookie-boxes': {
    asks: [
      { q: "How do I stop cookies sticking together in a cookie box?", a: "Soft or iced cookies stick when they are boxed warm or pressed face to face. Let them cool fully, then lay a sheet of glassine or parchment between layers. A box that holds a single layer avoids the problem altogether, which is why decorated cookies usually go flat rather than in stacks." },
      { q: "Should iced cookies go in a cookie box with a window?", a: "A window sells decorated cookies, but the film has to sit clear of the icing. Royal icing scuffs against film the moment the box tilts. Allow enough depth for clearance, and place the window over the cookies rather than the gaps between them, so the first look is decoration rather than bare board." },
      { q: "How should mixed flavors be packed in one cookie box?", a: "Use a divider or wrap each flavor separately. Strong flavors like ginger or mint can carry over to milder cookies when they share the air in a closed box, and buttery cookies pick it up most. Individual sleeves or a wrapped stack per flavor keep each one tasting as it should." },
      { q: "Do cookie boxes keep cookies fresh for several days?", a: "The carton is not airtight, so freshness comes from what is inside it. For counter sales eaten the same day, the box alone is fine. For gifts or anything kept longer, seal the cookies in a bag or film first and let the box do the protecting and presenting. Tell us how long cookies wait before eating and we will suggest an inner wrap." },
      { q: "Does a cookie box base need a coating if cookies sit in paper cups?", a: "Less so, because the cup takes the butter first. When cookies sit straight on the board, a grease-resistant coating on the inside base stops see-through spots appearing after a day. Ask whether that coated stock is suitable for direct contact, since loose cookies do touch it." },
      { q: "How do I box large bakery cookies compared with small ones?", a: "Palm-sized cookies and bigger are best boxed in a single layer with a little room around each, so they lift out by the edge without breaking. Small cookies can stand in rows or stack with a divider between columns. Mixing both in one box usually ends with the small ones sliding underneath the big ones." },
      { q: "Can cookie boxes be used for mail order?", a: "A cookie box on its own will not survive a parcel network. Ship it inside a mailer or corrugated outer with some fill, and pack the cookies so they cannot shift inside the inner box. The cookie box then arrives clean, and that is the part the recipient actually opens." },
      { q: "What shape of cookie box works for a stack of cookies?", a: "A tall narrow carton suits cookies stacked in a column and lets the customer slide them out one at a time. The inside width should be just over the cookie diameter so the stack cannot lean. Send the diameter and stack height from a real batch, since cookies spread differently from one bake to the next." },
      { q: "Can cookie boxes carry an ingredients and allergen panel?", a: "Yes, and if packaged cookies go into retail you should plan it from the start. Reserve a side or base panel for ingredients, allergens and your business details, and check your local labeling rules for what must appear. Putting it on a label instead lets you change a recipe without reprinting boxes." },
      { q: "Should a cookie box open from the top or the end?", a: "Top opening suits most cookies. Lifting a lid shows the whole layout and lets someone take one cookie without tipping out the rest. End-opening cartons suit stacked columns or cookies sold like a packet, where the customer slides the contents out." },
    ],
    guide: [
      {
        h: "Picking a cookie box for how you sell",
        body: [
          "Cookie boxes look much the same from the outside, but the inside decides how well they work. Match the box to the way the cookies leave your hands.",
        ],
        table: {
          head: ['Selling situation', 'Cookie type', 'Box choice'],
          rows: [
            ['Bakery counter, eaten same day', 'Mixed flavors, plain or chunky', 'Lidded box with a divider, no inner wrap needed'],
            ['Decorated cookie orders', 'Royal-iced, flat and fragile', 'Single-layer box with clearance above the icing'],
            ['Corporate or gift orders', 'Assortment, often wrapped one by one', 'Lidded box with insert slots and the printed lid as the main face'],
            ['Mail order', 'Any, sealed in a bag first', 'Cookie box packed inside a protective shipping outer'],
            ['Grocery or café shelf', 'Stacked and packaged', 'End-opening carton with an ingredients panel and barcode'],
          ],
        },
        link: { before: "If your cookie boxes are mostly bought as presents, browse our ", text: "custom gift boxes and presentation styles", href: '/custom-gift-boxes/', after: " for lid and closure ideas." },
      },
      {
        h: "Cookie box spec sheet",
        body: [
          "Fill in these lines before asking for a quote and the first sample should land close.",
        ],
        list: {
          items: [
            'Cookie diameter and thickness, measured on your largest bake',
            'Number of cookies, and whether they lie flat, stand on edge or stack',
            'Plain, iced or chocolate-dipped',
            'Inner wrap: none, glassine sheets, single bags or a sealed liner',
            'Window or no window, and where it sits over the cookies',
            'Ingredients and allergens printed on the box or on a label',
            'How the box travels: carried home, delivered locally or shipped',
          ],
        },
      },
      {
        h: "Getting a cookie box right on the first run",
        body: [
          "Cookies are forgiving to bake and unforgiving to box. A short trial avoids a run that fits the cookies you planned rather than the ones you actually bake.",
        ],
        list: {
          ordered: true,
          items: [
            'Bake a normal batch and measure the biggest cookies, not the average.',
            'Ask for a plain sample and fill it with real cookies, including the largest one.',
            "Tilt the closed box to the angle of a customer's hand and listen for movement.",
            'If anything slides, add a divider or shrink the footprint instead of padding with tissue.',
            'Approve the proof and allow 3 to 5 business days of production plus 5 to 7 business days in transit.',
          ],
        },
        link: { before: "Our ", text: "packaging sampling guide explains plain samples", href: '/resources/packaging-sampling-guide/', after: " and how to test one properly before you order." },
      },
    ],
  },

  'cupcake-boxes': {
    asks: [
      { q: "Will one cupcake box insert fit both standard and mini cupcakes?", a: "No, and forcing one into the other is where damage starts. Minis rattle in a standard cavity, and a standard case will not drop into a mini hole. If you sell both, order separate inserts. The outer box can often stay the same with a different insert inside, which keeps your printed stock simple." },
      { q: "What if my cupcakes use baking cups with a flared rim?", a: "Measure across the base of the case and across the top of the rim, and send both. A cavity cut to the base lets a flared tulip case sit loose and tip; one cut to the rim will not let it drop in at all. We size the hole to grip the case partway up its wall." },
      { q: "Does a cupcake box need air holes?", a: "Not for cupcakes that have cooled. Boxing them warm traps steam, which makes tops sticky and softens the board around the cavities. Cool them first. If they really must go out warm, small vents high on the walls help, but cooling before boxing is the better fix." },
      { q: "Can cupcake boxes be made for a single cupcake?", a: "Yes. A single cupcake box is a small one-hole carton, popular for party favors and counter add-ons. Because the box is so small, a tall swirl is more likely to touch the lid, so check the height against your tallest piping style before you order." },
      { q: "What color should the inside of a cupcake box be?", a: "White interiors make icing colors look true and show any smudge, which helps with quality checks before a box goes out. Kraft interiors look rustic but can make pastel icing look dull. If your cupcakes are brightly decorated, keep the inside white even if the outside is printed in earthy tones." },
      { q: "How should customers carry cupcake boxes?", a: "Flat and from underneath, though most carry them by one edge or under an arm. A small 'carry flat' line on the lid sounds fussy but helps. Larger 12-hole boxes benefit from a sturdier base, because the span flexes when lifted from one side and the cupcakes in the middle lift first." },
      { q: "Do cupcake boxes work for delivery app orders?", a: "They can, as long as the cupcakes cannot lift out of the cavities. Drivers brake, turn and stack bags, so a cavity that grips the case firmly matters more than the lid design. A seal sticker across the lid also shows the box was not opened along the way." },
      { q: "Can the insert in a cupcake box be printed?", a: "Yes. A printed insert in a brand color or pattern shows when the lid opens and around any empty holes. Keep print back from the cavity edges for a crisp cut. It adds a step, so it pays off more on gift sets than on everyday counter boxes." },
      { q: "How do I keep cupcakes looking fresh in the box overnight?", a: "A cupcake box is not airtight, so overnight the cake edge dries and the frosting crusts slightly. For next-day collection, keep boxed cupcakes somewhere cool and away from the ovens, and choose a lid without gaps. If cupcakes go into a fridge, let condensation clear before they are handed over." },
      { q: "What should I ask about food contact for cupcake boxes?", a: "Ask whether the insert touches the cake or only the paper case, and whether icing could touch the lid or window film if clearance is tight. Then ask the supplier to confirm in writing which stocks and coatings suit direct contact. Mention it if any cupcakes go in without a case." },
    ],
    guide: [
      {
        h: "Cupcake box layouts by occasion",
        body: [
          "Cavity count decides the box size, but the occasion decides how the box is treated once it leaves the counter. Plan for the rough handling, not the careful one.",
        ],
        table: {
          head: ['Occasion', 'Typical layout', 'What to watch'],
          rows: [
            ['Party favor or add-on', 'One-hole box', 'A tall swirl hitting a low lid'],
            ['Gift for a friend', '4-hole box', 'Carried by one edge, so the case grip matters most'],
            ['Office order or party', '12-hole box', 'Base flex across the larger span when lifted from one side'],
            ['Mixed mini and standard set', 'Separate inserts or two boxes', 'Minis rattling in standard holes'],
          ],
        },
        link: { before: "When you seal lids for delivery, ", text: "custom bakery stickers for your boxes", href: '/bakery-stickers/', after: " work as a tamper check and a brand mark at the same time." },
      },
      {
        h: "Measuring cupcakes for a box",
        body: [
          "Measure from real cupcakes on the decorating bench, not from the recipe card. These figures are what we size the insert and lid from.",
        ],
        list: {
          items: [
            'Case diameter at the base and at the top rim',
            'Cake height to the top edge of the case',
            'Total height to the tip of your tallest piping style',
            'Toppers, picks or decorations that add height',
            'Number per box, and whether sizes are mixed',
            'Whether cupcakes are boxed warm or fully cooled',
          ],
        },
        link: { before: "Once the artwork is ready, check it against our ", text: "packaging file requirements for print-ready artwork", href: '/resources/packaging-file-requirements/', after: " before sending it over." },
      },
      {
        h: "Setting up a new cupcake box",
        body: [
          "A few steps in the right order save reprinting a run because the lid sat a quarter inch too low.",
        ],
        list: {
          ordered: true,
          items: [
            'Decide which counts you sell most, usually 4 and 6, and start with those.',
            'Send measurements for the largest decorated cupcake you make.',
            'Fill a plain sample with real cupcakes, close it and walk it out to a car.',
            'Adjust cavity size or lid height before the artwork is final, so the dieline only changes once.',
            'Approve the proof, then allow 3 to 5 business days of production and 5 to 7 business days in transit.',
          ],
        },
      },
    ],
  },

  'food-trays': {
    asks: [
      { q: "How do I choose wall height for a food tray with sauce?", a: "Look at the runniest thing on the plate. Dry items like fries or pretzels sit fine in a shallow tray, while anything sauced or loaded with toppings needs a taller wall so liquid cannot reach the rim when the tray tilts during a hand-off. Send a photo of a served portion and we will suggest a height." },
      { q: "Are food trays better with glued corners or locking corners?", a: "Locking corners fold up from a flat blank without glue, so trays ship and store flat and staff form them as needed. Pre-formed trays arrive ready and nest, which is faster at a busy counter but takes more storage space. Pick based on the room you have and how fast service runs." },
      { q: "Can food trays go in a microwave or warming oven?", a: "Do not assume so. Coatings and inks are chosen for serving, not for reheating, and a tray that is fine under a heat lamp may not be fine in an oven. Tell us if trays will be reheated or held under heat, so the board and coating can be chosen for that use." },
      { q: "Should I choose kraft or white food trays?", a: "Kraft hides grease marks and suits a casual or natural look. White board makes food colors stand out and shows print sharply, but it also shows every drip, which matters at a busy counter. Both still need a coating on the base for hot, wet food." },
      { q: "Can food trays be printed on the inside?", a: "Yes, but inside print sits under the food, so ask whether that ink and coating suit direct contact. Many vendors print the outside walls and keep the base plain. A branded or checkered base looks great in customer photos, so it can be worth it once the contact question is answered." },
      { q: "How should food trays be stocked at a busy counter?", a: "Within reach of whoever is plating, formed and nested if they arrive flat. Forming trays mid-rush slows the whole line. Keep a short stack at the pass and the rest in the case, away from fryers and steam, because trays parked near moisture soften before they ever hold food." },
      { q: "Can food trays hold a main and a side together?", a: "Yes, with a divided tray or a larger footprint. A fold-up divider keeps a sauce cup or side away from the main item. For a combo, one two-section tray is easier to carry than two separate trays, and the customer has a hand free for a drink." },
      { q: "Are food trays suitable for takeaway?", a: "They suit short trips: counter to table, or across a food hall. In a bag or a car an open tray spills, so a lidded box or clamshell is the better choice for takeaway. Some venues put a tray inside a paper bag for a short walk, which works when the food is dry." },
      { q: "What should I ask about food contact for food trays?", a: "Ask which surface touches the food, whether that board and coating suit direct contact with hot and greasy food, and whether the supplier can provide written documents for it. Hot, wet food is a harder case than a dry snack, so describe temperatures and how oily the food is." },
      { q: "Do food trays work for cold items and desserts?", a: "Yes, though the build can change. Cold food is less likely to soften the base, but condensation from chilled items can still dampen it, and syrup or melting ice cream needs a coated base and a taller wall. For a dry cold item, a lighter board is often enough." },
    ],
    guide: [
      {
        h: "Food tray specifications by menu item",
        body: [
          "Sizing a tray to the menu item, rather than picking one tray for everything, is the quickest way to stop sagging bases and sauce over the rim.",
        ],
        table: {
          head: ['Menu item', 'Footprint and wall', 'Base treatment'],
          rows: [
            ['Fries or onion rings', 'Small footprint, low wall', 'Grease-resistant coating for a dry load'],
            ['Loaded nachos or chili fries', 'Medium footprint, taller wall', 'Moisture and grease resistance on the base'],
            ['Hot dog with toppings', 'Long narrow tray with raised sides', 'Coated base for sauce runoff'],
            ['Fried chicken with sides', 'Large footprint with a divider', 'Grease-resistant coating on a heavier board'],
            ['Funnel cake or dessert', 'Wide, shallow tray', 'Coating for syrup and powdered sugar'],
          ],
        },
        link: { before: "To compare every tray format we make, see our ", text: "full range of custom food trays", href: '/custom-food-trays/', after: " in one place." },
      },
      {
        h: "Food tray order checklist",
        body: [
          "These answers decide the board, coating and style. Most of them come from your menu and your kitchen layout, not from a catalog.",
        ],
        list: {
          items: [
            'The hottest and wettest item the tray will carry',
            'Portion size, or a photo of a served portion',
            'Flat with locking corners, or pre-formed and nested',
            'Inside print, outside print or plain',
            'Kraft or white board',
            'Storage space near the counter',
            'How long trays sit under heat lamps before pickup',
          ],
        },
        link: { before: "If you are weighing E-flute for heavier portions, the ", text: "material guide explains corrugated flute choices", href: '/resources/packaging-material-guide/', after: " and how they compare with solid board." },
      },
      {
        h: "Rolling out new food trays at a venue",
        body: [
          "New trays fail in the first rush if nobody has tried them with real food. Build the test into the rollout.",
        ],
        list: {
          ordered: true,
          items: [
            'Start with the wettest and heaviest menu items and size trays to those first.',
            'Test a plain sample with a real portion, held for the longest time it waits before eating.',
            'Pick it up from one side, as a customer would, and check for sag.',
            'Approve the dieline and proof, then allow 3 to 5 business days of production and 5 to 7 business days in transit.',
            'Show staff how to form and stack the trays before the first service.',
          ],
        },
      },
    ],
  },

  'kraft-lunch-boxes': {
    asks: [
      { q: "Where should the divider sit in a kraft lunch box?", a: "Beside the sandwich, not across the middle. Most lunch boxes hold a sandwich flat on one side with a smaller side and fruit on the other, so the divider usually sits about two thirds of the way along. Send your typical contents and we will place it so the sandwich fits without being pressed against the wall." },
      { q: "Can kraft lunch boxes have a carry handle?", a: "Yes. A fold-up handle is common for conference lunches and school trips, where people carry the box from a registration table to a seat. A handle box carries less weight than one held from underneath, so it suits a cold lunch rather than a heavy hot meal." },
      { q: "Will a kraft lunch box stay presentable after hours in a fridge or cooler?", a: "Kraft picks up moisture in a cold, humid fridge, and the base can soften where condensation collects. An internal coating keeps that away from the board. When boxes move from fridge to a warm room, expect some condensation on the outside, which an internal coating does not prevent." },
      { q: "Can I add name labels to kraft lunch boxes for conference orders?", a: "Yes, and it is the usual way to handle dietary orders. Leave a clear panel on the lid for a printed or handwritten label with the person's name and any note such as vegetarian or gluten-free. Uncoated kraft takes labels and markers well; a heavily coated outside can make some adhesives lift." },
      { q: "Is kraft or white board better for lunch boxes?", a: "Kraft looks natural and hides small marks, which helps when a lunch is handled a lot. White board gives brighter print and shows a logo more crisply. Many caterers pick kraft for the look and keep printing to one or two colors, since full color on brown board looks muddy." },
      { q: "Can a drink go inside a kraft lunch box?", a: "Not loose with the food. A can or bottle tips over and wets the sandwich. Handing drinks out separately is simplest. If you want everything in one pack, ask about a box with a separate compartment for the bottle so it stays upright and apart from the food." },
      { q: "Do kraft lunch boxes work for hot meals?", a: "They are designed around cold food. A hot meal releases steam that softens kraft and makes the inside soggy. If you also serve hot lunches, use a box built for hot food, with a coated base and vents, and keep the kraft lunch box for sandwiches, salads and fruit." },
      { q: "How should packed kraft lunch boxes be stacked at an event?", a: "Flat, lid up and only a few high. Packed lunches are light, but a soft sandwich at the bottom of a tall stack gets pressed. Handle styles should go out in a single layer or a short stack, since the handle stops the box above from sitting square." },
      { q: "Can kraft lunch boxes have a printed menu inside the lid?", a: "Yes. Inside print shows the moment the lid opens and is a good spot for the menu, an allergen note or a thank-you from the host company. It adds a print pass. Keep it clear of the areas food touches unless the inside is coated and suitable for contact." },
      { q: "What should I ask about food contact for kraft lunch boxes?", a: "Ask whether the sandwich will touch the board or sit in a wrap, and whether the internal coating suits direct contact with moist and oily food. Ask for written documents on the exact board and coating. Recycled and virgin kraft can differ on this point, so say which one you are choosing." },
    ],
    guide: [
      {
        h: "Where kraft lunch boxes fit",
        body: [
          "A kraft lunch box is usually packed in a kitchen and eaten somewhere else hours later. Where it ends up decides the details.",
        ],
        table: {
          head: ['Situation', 'What is packed', 'Box choice'],
          rows: [
            ['Conference lunch', 'Sandwich, side, fruit and a dessert', 'Divided box with a panel for a name label'],
            ['Grab-and-go fridge', 'One sandwich and a side, sealed', 'Coated inside, clear product sticker on the lid'],
            ['Field trip or outdoor event', 'Packed meal carried a distance', 'Handle box, cold items only'],
            ['Client hospitality', 'Meal plus a printed card', 'Printed inside lid and a branded outer'],
          ],
        },
        link: { before: "If the natural look is part of your environmental story, read about ", text: "sustainable retail packaging options for US businesses", href: '/blog/sustainable-retail-packaging-options-for-us-businesses/', after: " before printing any claim on the box." },
      },
      {
        h: "Kraft lunch box details to settle",
        body: [
          "Settle these before artwork starts, since the divider and handle both change the dieline.",
        ],
        list: {
          items: [
            'The largest sandwich or wrap you pack, measured flat',
            'Sides and their containers, with sizes',
            'Divider position, and whether it lifts out',
            'Handle or flat lid',
            'Inside coating, and whether food touches the board',
            'One or two print colors, and where the logo sits',
            'Space for a name or dietary label',
          ],
        },
      },
      {
        h: "Ordering kraft lunch boxes for events",
        body: [
          "Event catering swings from quiet weeks to huge days. Order against the steady weeks and plan the big days separately.",
        ],
        list: {
          ordered: true,
          items: [
            'Note your largest event and your usual weekly volume, and base the standing order on the weekly figure.',
            'Pack a plain sample with a real lunch and leave it in the fridge for a few hours.',
            'Check the base and divider when it comes out, and adjust the coating or layout if needed.',
            'Approve the proof, then allow 3 to 5 business days of production and 5 to 7 business days in transit.',
            'Store spare stock flat and dry, since kraft absorbs moisture and warps in a damp storeroom.',
          ],
        },
        link: { before: "For planning quantities across a busy calendar, the ", text: "wholesale order guide covers forecasting", href: '/resources/wholesale-order-guide/', after: " and keeping stock in good condition." },
      },
    ],
  },

  'popcorn-boxes': {
    asks: [
      { q: "Should popcorn boxes be tapered or straight-sided?", a: "Tapered tubs nest inside each other for storage and look fuller at the top, which is why cinemas like them. Straight-sided boxes with a flat base stand steadier on a counter and give flatter panels to print on. Go tapered if storage is tight, straight if the box needs to stand on its own." },
      { q: "Can popcorn boxes take melted butter topping?", a: "Butter topping soaks into uncoated board at the base and lower walls, especially where it pools. If you offer it, ask for a grease-resistant interior and check that the coated stock suits direct contact with hot, fatty food. Plain or kettle corn is much easier on the board." },
      { q: "Are popcorn boxes right for gourmet popcorn sold in shops?", a: "Open-top boxes are for eating right away. Flavored popcorn on a shelf goes stale fast once air reaches it, so it is normally sealed in a bag first, with a box as the display. For shop sales, use a sealed bag inside a closed carton, or a sealed bag on its own." },
      { q: "Can popcorn boxes be used for refills?", a: "Yes. A refill box gets handed back and filled again, so a doubled rim and a slightly heavier board stop it going soft after the second fill. Print a clear size mark so staff can see at a glance what was bought." },
      { q: "How many popcorn box sizes should a small venue offer?", a: "Two or three are usually enough. More sizes slow the queue and blur the value. Space the steps so the larger size looks clearly bigger in the hand, and check each one filled, because an under-filled large box disappoints more than a full small one." },
      { q: "How should popcorn boxes be stored at a busy stand?", a: "Flat in their cases, or nested if they are tapered, and well away from the popper. Steam and oil haze from the machine settle on stored boxes and soften them over a long event. Keep a short stack formed beside the machine and the rest packed and covered." },
      { q: "Can popcorn boxes be printed with classic stripes?", a: "Yes. Stripes are simple to print, but they have to line up at the glued seam and the corners, so we set the pattern on the dieline to run continuously. Wide stripes are more forgiving than fine ones, especially on a short run." },
      { q: "Do popcorn boxes suit kids' parties and favors?", a: "Yes. Smaller sizes work well for parties, where the box is carried around rather than set on a seat. A tuck top keeps popcorn in between the kitchen and the table. A name panel or sticker area lets one print run cover many different parties." },
      { q: "How do popcorn boxes compare with popcorn bags?", a: "Boxes stand up, keep their shape and give a bigger print area. Bags are lighter, pack flatter and are quick to hand over. In a cinema or seated venue, boxes suit better; at a fair where people walk and eat, bags are often fine and take less storage space." },
      { q: "Can popcorn boxes have a lid?", a: "Yes. A lid or tuck top helps when popcorn is filled ahead of an event or carried home. At a cinema counter most people throw the lid away, so it adds material without much use. Tell us whether boxes are filled to order or ahead of time." },
    ],
    guide: [
      {
        h: "Popcorn box choices by venue",
        body: [
          "Popcorn weighs almost nothing, so the venue and the way people carry the box decide the build far more than the contents do.",
        ],
        table: {
          head: ['Venue', 'How it is eaten', 'Box build'],
          rows: [
            ['Cinema', 'Seated, often shared over a whole film', 'Tapered tub with a doubled rim in two or three size steps'],
            ['Fair or carnival', 'Walking, with one hand free', 'Smaller straight box with a tuck top, or a bag'],
            ['Stadium', 'Carried with a drink up steep steps', 'Doubled rim, firm base, outside coating for spills'],
            ["Kids' party", 'Handed out and carried around', 'Small box with a tuck top and a name panel'],
            ['Shop shelf', 'Sold sealed for later', 'Sealed bag inside, box as the display carton'],
          ],
        },
        link: { before: "For walking crowds, ", text: "flat bottom popcorn bags in kraft", href: '/flat-bottom-popcorn-bags/', after: " can be the lighter choice alongside your boxes." },
      },
      {
        h: "Popcorn box brief",
        body: [
          "Six answers are enough to specify a popcorn box properly. Most buyers only send the first one, and then the rim, the coating and the storage plan all get guessed. A guessed coating is the one that shows up later as a soft, butter-dark base halfway through a busy screening.",
        ],
        list: {
          items: [
            'The volume of each size, by the fill you actually serve',
            'Tapered tub or straight box',
            'Butter topping, or plain only',
            'Filled to order or ahead of time',
            'Storage space near the popper',
            'Pattern or logo, and how many sizes share the design',
          ],
        },
      },
      {
        h: "Setting up popcorn boxes for a new venue",
        body: [
          "Size steps and fill habits matter as much as the print. Settle them with real popcorn before artwork is final.",
        ],
        list: {
          ordered: true,
          items: [
            'Fill a sample of each size with your real serving scoop and photograph them side by side.',
            'Adjust the size steps until each one looks clearly bigger than the last.',
            'Choose the print route with your yearly volume in mind, not just the first order.',
            'Approve the proof, then allow 3 to 5 business days of production and 5 to 7 business days in transit.',
            'Show staff the fill line so portion and value look the same on every box.',
          ],
        },
        link: { before: "Our comparison of ", text: "digital printing vs offset printing for packaging", href: '/blog/digital-printing-vs-offset-printing-for-packaging/', after: " explains where each route makes sense." },
      },
    ],
  },

  'event-tickets': {
    asks: [
      { q: "Can event tickets cover several ticket types or seating sections in one run?", a: "Yes, as long as each version is set up before printing. Common approaches are a color band per section, a printed tier name, or a separate number range for each type. Tell us how many of each you need and which ranges they get, so the door team can tell a tier at a glance." },
      { q: "What should be printed on the back of event tickets?", a: "Terms of entry, the re-entry and refund policy, the venue address and any age limit are the usual items. Keep the text readable, because staff and guests do read it when there is a dispute at the door. The back is also a sensible place for a sponsor mark or a small venue map." },
      { q: "Can event tickets carry a barcode or QR code?", a: "Tell us at quoting. A single code printed on every ticket is simple; a unique code per ticket matched to the sequential number is variable data and is set up differently, and we will confirm what is possible for your run. Either way, test scan a printed proof with your own door scanners." },
      { q: "Do event tickets need to come in books?", a: "Books suit cash sales at a gate or a table, where a seller tears tickets out in order and the stubs stay bound for counting afterward. Loose tickets suit advance sales, mail-outs and will-call. Tell us how tickets are sold and we will suggest the format." },
      { q: "Which paper finish is best for event tickets?", a: "Uncoated or matte board takes a pen signature, a stamp or a hole punch well and does not show fingerprints. Gloss looks sharp but smudges if staff write on it. If tickets will be stamped or signed at the door, try your stamp ink on a sample before choosing." },
      { q: "Can event tickets double as keepsakes?", a: "Yes, and for concerts, anniversaries and one-off shows people do keep them. A heavier stock, a foil detail or a full-color image on one side makes a ticket worth saving. Keep the stub for your count, so the keepsake half still goes home with the guest." },
      { q: "How do I keep event tickets secure before the event?", a: "Lock printed stock away and record which number ranges went to which seller. At small events, trouble more often comes from unaccounted tickets than from forgery. When unsold tickets come back, count them against the ranges you issued so you know exactly which numbers are live." },
      { q: "Can event tickets have a hologram or other security feature?", a: "For most events, foil blocking and UV-visible marks are the practical choices, and both are much harder to copy than any printed design. Tell us how much security you need and we will say what fits the run. Brief the door staff on what to look for, or the feature does nothing." },
      { q: "How should event ticket artwork handle the numbering area?", a: "Leave a clear, plain panel for the number on both the body and the stub, away from busy images. A number printed over a photo is hard to read under door lighting. We mark the numbering position on the template so your designer can build around it." },
      { q: "Can event tickets be used for raffles or drink vouchers?", a: "Yes. The same perforated stub and matching number suit raffle draws, drink tokens and meal vouchers. For a raffle, the stub goes in the draw and the buyer keeps the body, so put the name and phone fields on the stub, not the half people take home." },
    ],
    guide: [
      {
        h: "Ticket formats for different events",
        body: [
          "How tickets are sold and checked matters more than how they look. Start from the door, then design.",
        ],
        table: {
          head: ['Event', 'How tickets are sold and checked', 'Format that suits'],
          rows: [
            ['Community fair or fundraiser', 'Cash sales at the gate, checked by volunteers', 'Numbered books with stubs kept for counting'],
            ['Concert or theater show', 'Advance sales, checked at the door', 'Loose tickets with section color bands and a keepsake design'],
            ['Conference or gala dinner', 'Sent with invitations, checked against a list', 'Heavier stock with a foil detail and the table number'],
            ['Raffle or prize draw', 'Sold by several people, drawn at the end', 'Numbered books with contact fields on the stub'],
            ['Drink or meal vouchers', 'Handed out at entry, redeemed at a bar', 'Small perforated strips, one color per voucher type'],
          ],
        },
        link: { before: "If you are comparing digital and offset for a large run, our page on ", text: "custom packaging print routes", href: '/custom-printing/', after: " sets out where each one fits." },
      },
      {
        h: "Event ticket specification checklist",
        body: [
          "Everything on this list has to be fixed before the run, because numbering and perforation cannot be added afterward.",
        ],
        list: {
          items: [
            'Ticket size and stub size',
            'Number range, start value, and whether the stub repeats it',
            'Number of ticket types or sections, and how each is marked',
            'Books, loose tickets or a continuous strip',
            'Security feature, if any: foil, UV mark or none',
            'Content for the back: terms, map, sponsor',
            'Stock and finish for writing, stamping or punching',
          ],
        },
        link: { before: "Before artwork goes to print, check our ", text: "file requirements for fonts and resolution", href: '/resources/packaging-file-requirements/', after: ", which apply to tickets just as they do to boxes." },
      },
      {
        h: "Getting event tickets ready for the door",
        body: [
          "Tickets are the one item where a mistake cannot be fixed with a sticker. Work through these steps in order.",
        ],
        list: {
          ordered: true,
          items: [
            'Settle the number ranges and ticket types before design starts.',
            'Design around the numbering position on our template, then send artwork.',
            'Check the proof for the first and last number in every range.',
            'Allow 3 to 5 business days of production after approval and 5 to 7 business days in transit, plus a margin before the event.',
            'Count tickets on arrival against the ranges, and show the door team what a genuine ticket looks like.',
          ],
        },
      },
    ],
  },

  'light-bulb-boxes': {
    asks: [
      { q: "Do LED bulbs need the same protection in a light bulb box as glass bulbs?", a: "Less, but more than people expect. Many LED bulbs have a plastic or coated dome that resists cracking, yet the joint between dome and base and the electronics inside can still fail after a hard drop. Filament-style LEDs with clear glass are as fragile as old incandescents. Tell us the bulb type and we will grade the partition to it." },
      { q: "Can light bulb boxes have a window to show the bulb?", a: "Yes. A PET window lets shoppers see the shape and filament style, which helps sell decorative bulbs. The window panel is weaker than solid board, so keep it away from the corners and make sure the partition holds the glass off the film." },
      { q: "How should a multipack light bulb box be divided?", a: "Each bulb needs its own cell, held at the base and the neck, with board between bulbs so they cannot knock together. In a multipack where bulbs touch, one knock breaks two. Twos and fours usually sit in a row or a square; sixes often go in two rows of three." },
      { q: "Should light bulb boxes have a hang tab?", a: "If the store uses peg hooks, yes. The tab has to carry the box with the bulb inside without tearing at the hole. Ask the retailer whether they peg or shelve. Some want both, which is solved with a tab that folds flat for shelf display." },
      { q: "What size light bulb box do I need for globe or candle bulbs?", a: "Measure the widest point of the glass and the full length including the base, then leave room for the partition. A globe bulb needs a much wider box than a standard lamp of the same length, and a candle bulb needs a narrow, tall cell. Send one of each bulb, since one box size rarely fits a range." },
      { q: "What should go on a light bulb box besides the Lighting Facts panel?", a: "Shoppers look for base type, wattage equivalent, color temperature, whether it dims and how many bulbs are inside, and retailers will want a barcode. Check with your compliance adviser on any marks your bulb carries, and reserve panel space for them before design starts." },
      { q: "Do light bulb boxes need to show if they have been opened?", a: "It helps. Shoppers sometimes open boxes on the shelf to look, or swap bulbs between boxes. A glued end flap, a tear strip or a small seal sticker shows when a box has been opened, and retailers that take returns tend to prefer it." },
      { q: "Can a retail light bulb box be shipped straight to a customer?", a: "A single retail carton can travel inside a mailer, but sent on its own through a parcel network it needs an E flute build. If you sell online and in stores, a retail box with a good partition inside a simple shipper usually works better than one box trying to do both jobs." },
      { q: "Can light bulb boxes be made without plastic?", a: "Yes. Board partitions and paperboard fitments hold bulbs without foam or plastic trays, and a window can be dropped or replaced by a die-cut opening. If you want to print a plastic-free claim, check every part, including window film and glue, before it goes on the box." },
      { q: "How do I test a light bulb box before ordering a full run?", a: "Pack a real bulb in a plain sample, close it and drop it from counter height onto a hard floor on each face and corner, then check the bulb. Repeat for a multipack. If the box looks fine and the bulb is broken, the partition is gripping too tightly." },
    ],
    guide: [
      {
        h: "Light bulb box builds by bulb and channel",
        body: [
          "The right build depends on the bulb and on how many hands it passes through before someone screws it in.",
        ],
        table: {
          head: ['Bulb and channel', 'Main risk', 'Build'],
          rows: [
            ['Standard lamp on a hardware shelf', 'Shoppers handling and dropping the box', 'Folding carton with a base and neck partition'],
            ['Decorative filament bulb', 'Clear glass and a filament that must look perfect', 'Window carton with the bulb held off the film'],
            ['Multipack of four or six', 'Bulbs knocking into each other', 'Cell divider with board between every bulb'],
            ['Single bulb sold online', 'Parcel handling and drops', 'E flute box with a die-cut partition'],
            ['Trade or bulk supply', 'Cartons stacked in storerooms', 'Plain inner boxes inside a printed outer case'],
          ],
        },
        link: { before: "If you are choosing between a tuck end and other carton styles, the ", text: "box style guide compares common constructions", href: '/resources/box-style-guide/', after: "." },
      },
      {
        h: "Information to plan into a light bulb box",
        body: [
          "Bulb boxes carry a lot of required and expected information on a small surface. Lay it out before the brand design, not after.",
        ],
        list: {
          items: [
            'Lighting Facts panel space, set first',
            'Base type and bulb shape',
            'Color temperature, and dimmable or not',
            'Wattage equivalent and lumens on the front panel',
            'Number of bulbs in the pack',
            'Barcode and any marks your bulb carries',
            'Hang tab or shelf only',
          ],
        },
        link: { before: "For a wider view of what to settle before launch, see our guide to ", text: "choosing retail packaging for a new product", href: '/blog/how-to-choose-retail-packaging-for-a-new-product/', after: "." },
      },
      {
        h: "Launching a new bulb range in boxes",
        body: [
          "A range of bulbs can often share fewer box sizes than you think, as long as the partitions are right.",
        ],
        list: {
          ordered: true,
          items: [
            'Collect one of every bulb shape in the range and measure each.',
            'Group bulbs that can share a box size and a partition.',
            'Drop test plain samples with real bulbs inside.',
            'Place the Lighting Facts panel on the dieline, then design the rest around it.',
            'Approve the proof, then allow 3 to 5 business days of production and 5 to 7 business days in transit before your retail date.',
          ],
        },
      },
    ],
  },

  'pendant-boxes': {
    asks: [
      { q: "How is the chain held in a pendant box?", a: "The chain usually passes through a slot behind the pendant seat and tucks under the insert, or clips to a small card, so it cannot tangle or wrap over the pendant. Tell us the chain length and clasp style, because a long chain needs more room under the insert than a short one." },
      { q: "Can a pendant box hold a pendant with matching earrings?", a: "Yes, with a set insert that has a recess for the pendant and slits or holes for the earrings. The box gets a little wider than a single pendant box. Lay the pieces out on paper at real size and send a photo, so spacing can be checked before the foam is cut." },
      { q: "What lining color works best in a pendant box?", a: "One that contrasts with the metal. Gold and rose gold sit well on black, navy or deep green; silver and white gold read better on gray, white or black. A colored stone may suit a lining that echoes it. Avoid a lining close to the metal tone, or the piece disappears into it." },
      { q: "Can pendant boxes hold lockets or thick charms?", a: "Yes, but measure thickness as well as width. A locket is much thicker than a flat pendant, and a recess cut for a flat piece lets it sit proud and press against the lid. Send the thickest piece you sell and we will set the recess and lid depth to it." },
      { q: "Should pendant boxes have a hinged lid or a lift-off lid?", a: "A hinged lid opens like a ring box, which suits a moment where the giver presents the piece. A lift-off lid and base is simpler to make and quicker to fill at a counter. For anniversary and proposal gifts, hinged is the usual choice; for everyday retail, lift-off is fine." },
      { q: "How do I stop a pendant box opening inside a bag?", a: "A magnetic closure on a hinged box, or a snug lift-off lid with a ribbon or band, keeps it shut. A loose lid can come off in a handbag and let the pendant fall out of its seat. Test the closure with the box held upside down and given a shake." },
      { q: "Can a logo be foiled inside a pendant box lid?", a: "Yes. A foil logo on the lid lining or a short printed message inside the lid shows at the moment of opening. Keep it small and centered, because a large mark inside a small box competes with the pendant. Fabric lining takes foil differently from paper, so check it on a sample." },
      { q: "Do pendant boxes protect silver from tarnish?", a: "Not on their own. If silver sits in stock for months, tarnish can appear. Some brands add an anti-tarnish tab under the insert, which you can place under the insert yourself. Keep stock away from humidity and rubber bands, both of which speed tarnish along." },
      { q: "Can one pendant box insert fit pendants of different shapes?", a: "If the shapes are close, a recess cut to the largest piece with a soft lining works across the range. If you sell very different shapes, such as a long bar and a round coin, use a slit insert or two insert styles rather than a recess that lets the smaller piece slide around." },
      { q: "Are pendant boxes suited to engraved or personalized pieces?", a: "Yes, and they are often chosen for them. Leave room for a small card under the insert with care notes or the engraving text, and consider a plain lid with a foil initial. A personalized piece cannot simply be swapped if it arrives marked, so the recess and lining matter even more." },
    ],
    guide: [
      {
        h: "Pendant box styles by occasion",
        body: [
          "The recess does the protecting in every case. What changes with the occasion is the closure, the lid and how much ceremony the opening needs.",
        ],
        table: {
          head: ['Occasion', 'Piece', 'Box style'],
          rows: [
            ['Anniversary or proposal gift', 'Fine pendant on a short chain', 'Hinged rigid box, velvet recess, magnetic closure'],
            ['Everyday jewelry retail', 'Silver or plated pendant', 'Lift-off lid with a foam recess and a card'],
            ['Matching set', 'Pendant with earrings', 'Wider box with a set insert'],
            ['Personalized or engraved piece', 'Name or initial pendant', 'Card slot under the insert for care notes'],
            ['Online orders', 'Any pendant', 'Pendant box inside a small padded mailer'],
          ],
        },
        link: { before: "For lid and closure ideas beyond jewelry, browse our ", text: "rigid and folding gift box options", href: '/custom-gift-boxes/', after: "." },
      },
      {
        h: "Pendant box details to confirm",
        body: [
          "A pendant box is small, so small errors show. Confirm each of these against a real piece.",
        ],
        list: {
          items: [
            'Pendant width, height and thickness, including the bail',
            'Chain length and clasp type',
            'Metal color and finish',
            'Lining material and color',
            'Hinged or lift-off lid, and the closure',
            'Logo position: lid outside, lid inside or both',
            'Card or insert for care instructions',
          ],
        },
      },
      {
        h: "From sketch to stocked pendant boxes",
        body: [
          "Most pendant box problems are found by putting a real pendant in a real sample. Do it before the run, not after.",
        ],
        list: {
          ordered: true,
          items: [
            'Measure your largest and thickest pendants, including the bail.',
            'Choose lining and wrap colors next to a real piece, not on a screen.',
            'Seat a pendant in a sample and check the recess, lining and closure together.',
            'Approve the proof, then allow 3 to 5 business days of production and 5 to 7 business days in transit.',
            'Store boxes closed in their cartons so linings stay clean and free of dust.',
          ],
        },
        link: { before: "Our ", text: "packaging sampling guide on printed prototypes", href: '/resources/packaging-sampling-guide/', after: " explains what a prototype shows that a screen proof cannot." },
      },
    ],
  },

  'custom-candle-boxes-with-inserts': {
    asks: [
      { q: "Should a candle insert hold the jar at the base or near the top?", a: "Both, ideally. A cavity gripping the lower body keeps the jar upright, and a top piece or lid contact stops it lifting. If only the base is held, a tall jar can tilt and its rim hits the box wall. For tall vessels, a two-part insert, one low and one near the top, is the safer choice." },
      { q: "Can one candle box with inserts take different jar sizes?", a: "Only if the jars are close in size. A cavity cut for a large tumbler will not hold a votive firmly. If your range has two or three vessel sizes, use one outer box with a separate insert for each, so the print stays the same and only the insert changes." },
      { q: "How do I pack a candle with a wooden or metal lid?", a: "Measure with the lid fitted, since it often overhangs the jar. Wooden lids also scratch easily, so the cavity should hold the jar body without letting the lid rub against board. If lids are packed off the jar, give them their own recess or a small tab." },
      { q: "Can a candle box with inserts hold candles plus matches or a wick trimmer?", a: "Yes. A multi-cavity insert with a slot for a matchbox or trimmer is common in gift sets. Keep metal tools in their own cell away from the glass, because a loose trimmer is exactly what chips a rim in transit." },
      { q: "Do candle boxes with inserts need vents for scent?", a: "No. Fragrance does not need to escape the box, and a closed box keeps more of the scent in the wax until the customer opens it. If scent is part of the in-store experience, a tester candle on display does that job better than holes in the packaging." },
      { q: "When can candles be packed into their boxes?", a: "Once the wax has fully set and cooled. Packing early can leave marks on the surface, and trapped warmth can fog the inside of the glass. Most makers let candles cure before boxing anyway, so plan your packing day after curing rather than straight after pouring." },
      { q: "Where should burn instructions go on a candle box with inserts?", a: "Many brands put warnings on the vessel base and repeat them on the box. Reserve a panel for burn instructions and any warnings your market expects, and check the rules for each country you ship to. A printed insert is also a good spot for burn tips, since it is read straight after unboxing." },
      { q: "Will candle boxes with inserts cope with warm storage or summer shipping?", a: "The box will; the candle is the risk. Heat softens wax and can bring fragrance oil to the surface, which then marks paper inserts it touches. Store finished stock somewhere cool, and keep printed surfaces off the wax. Foam and coated board resist oil marks better than plain paper." },
      { q: "What should be printed on a candle box insert?", a: "The scent name, burn tips and a short note from the maker are the usual choices, printed around the cavity rather than under it. Keep text back from cut edges. A QR code to a reorder page works well here, because the insert is read before the candle is ever lit." },
      { q: "Can candle boxes with inserts work on a shelf and in the post?", a: "They can if the outer suits both. A rigid outer with a fitted insert looks good on a shelf but needs a shipping carton around it to travel. A corrugated outer with a printed face can do both jobs, at some cost to the premium feel. Decide which channel matters more." },
    ],
    guide: [
      {
        h: "Insert choices by candle type",
        body: [
          "The vessel decides the insert. Glass, tin and ceramic fail in different ways, and an insert built for one is often wrong for the next.",
        ],
        table: {
          head: ['Candle', 'Main risk', 'Insert approach'],
          rows: [
            ['Glass tumbler with lid', 'Chipped rim and lid overhang', 'Cavity sized at the lid, held low and near the top'],
            ['Tin candle', 'Dents and scratched lids', 'Board or foam cavity; lighter protection is enough'],
            ['Ceramic or concrete vessel', 'Heavy weight and hard drops', 'Thicker foam or molded pulp in a corrugated outer'],
            ['Pillar candle, no vessel', 'Marked wax and broken edges', 'Wrapped candle in a soft cavity'],
            ['Gift set with accessories', 'Tools and glass knocking together', 'Multi-cavity insert with separate cells'],
          ],
        },
        link: { before: "If you also sell from a counter, pair them with ", text: "candle display boxes for retail counters", href: '/candle-display-boxes/', after: " so the same range shows well at the register." },
      },
      {
        h: "Candle box with insert checklist",
        body: [
          "Send these with your request and the first sample will be close to final.",
        ],
        list: {
          items: [
            'Vessel height and widest point, measured with the lid on',
            'Filled weight of the candle',
            'Vessel material: glass, tin, ceramic or concrete',
            'Number of candles, plus any accessories',
            'Rigid, folding or corrugated outer',
            'Insert material, and whether it is printed',
            'Shipping direct, retail shelf, or both',
          ],
        },
        link: { before: "If you plan to describe the insert as eco-friendly, read our page on ", text: "sustainable packaging materials and claims", href: '/sustainable-packaging/', after: " first." },
      },
      {
        h: "Getting candle boxes with inserts right before launch",
        body: [
          "A candle launch usually has a fixed date. Test the pack early enough that a change to the insert does not move it.",
        ],
        list: {
          ordered: true,
          items: [
            'Measure every vessel in the range with lids fitted, and group the close sizes.',
            'Order a plain sample with its insert and pack a filled candle.',
            'Ship the sample to yourself, or drop it from table height onto a hard floor, then check the rim.',
            'Approve the dieline and proof, then allow 3 to 5 business days of production and 5 to 7 business days in transit.',
            'Pack candles only once the wax has set, and keep boxed stock somewhere cool.',
          ],
        },
      },
    ],
  },
}
