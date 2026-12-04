import type { DepthMap } from './index'

export const depthE: DepthMap = {
  'cake-labels': {
    asks: [
      { q: "Will cake labels stay stuck when the cake box goes into the fridge?", a: "Condensation is the problem, not the cold itself. When a chilled box meets warm room air, moisture forms between the adhesive and the board, and a label that held all morning lifts at the corners. If your cakes are stored or delivered chilled, tell us, and we will specify a cold-temperature adhesive on a film face that does not soak up water." },
      { q: "Should cake labels sit on the lid or wrap from the lid onto the side?", a: "A lid label is branding only. A label that runs from the lid over the front edge also works as a closure, so the box has to be broken open, which many bakeries like for delivery orders. A wrap label needs a film face that bends over the edge without creasing, and the fold should land in a plain area of the artwork." },
      { q: "Can staff write the flavor or a pickup name on cake labels by hand?", a: "Yes, if the face takes ink. Uncoated and estate papers accept ballpoint and most markers. Gloss laminate and film faces smear unless you use a permanent marker and give it a few seconds to dry. If the counter team fills in a flavor, a date or a customer name, leave a blank panel in the design and choose a matte uncoated paper." },
      { q: "Do cake labels work on cake boards as well as boxes?", a: "They can, but a board edge is narrow and usually foil-wrapped or wax-coated, which is harder to bond to than a box lid. A small label on the underside of the board, or a strip label folded over the rim, holds better than a face label on the foil. Send a photo of the board you use and we will size the label for it." },
      { q: "Can one order of cake labels cover several flavors with different designs?", a: "Digital label printing lets several designs share one run, so chocolate, lemon and red velvet versions can come in the same order. Keep the shape and size identical across the versions, tell us how many of each you need, and send each design as its own file named by flavor so nothing gets mixed up at prepress." },
      { q: "Are clear cake labels a good choice on a plain white box?", a: "Clear film gives a printed-on look with no visible label edge, which suits a plain white or kraft box. The catch is that light colors need a white ink layer underneath or they fade into the box. On a lid that is already printed or patterned, clear film fights the background, and a white face is usually the better choice." },
      { q: "Can cake labels carry the ingredient and allergen information?", a: "They can, and many bakeries use a second, plainer label for it while the brand label stays on top. The wording is yours to confirm, because the rules depend on where and how you sell, so have it checked against your local food labeling requirements before artwork comes to us. We print the approved text at a size that stays readable." },
      { q: "Is a removable adhesive ever right for cake labels?", a: "Removable adhesive suits items that come back to you: a display dome, a cake stand, a reusable carrier. On a laminated cake box it is usually too weak and the corners lift. Most bakeries settle on a permanent adhesive for the boxes customers take away and keep a small removable run for anything that gets cleaned and reused." },
      { q: "Should cake labels come on rolls or on sheets?", a: "Rolls suit a busy counter where labels are peeled quickly by hand, or a small applicator if you have one. Sheets suit short batches and anyone who adds information on a desktop printer. Tell us roughly how many boxes go out on your busiest day and who applies the labels, and we will suggest the format and the core size." },
      { q: "How do I stop cake labels wrinkling on a round cake tin or drum?", a: "A paper face creases when it is pressed around a tight curve. On round tins, drums and tubes, a thin film face follows the curve better, and a narrower label wraps more cleanly than a wide one. Give us the diameter of the round surface so the label width is set for that curve rather than for a flat lid." },
      { q: "Does foil printing work on small cake labels?", a: "It works, but fine lines and very small type fill in at small sizes. Keep foil to the logo or a simple border with strokes that are not hairline, and set small text in ink. Foil on a matte face gives the strongest contrast. On a gloss face the difference between foil and the background is more subtle than most people expect." },
    ],
    guide: [
      {
        h: "Matching cake labels to the box you already use",
        body: [
          "Most cake label problems trace back to one detail nobody wrote down: what the box is coated with. A white cake box from a wholesaler often has a gloss laminate or a clay coating that looks like plain card but behaves very differently under an adhesive.",
          "Before you order, run your fingernail across the lid. If it feels slick and slightly plastic, treat it as laminated. Then look at where the box lives: on the counter for an hour, in a walk-in fridge overnight, or in a delivery car in summer. Each changes what the adhesive has to do.",
        ],
        table: {
          head: ["Box or surface", "What a standard label does", "What to ask for"],
          rows: [
            ["Gloss laminated white cake box", "Grabs at first, then the edges lift within hours", "High-tack permanent adhesive on a film face"],
            ["Uncoated kraft or matte white box", "Holds well, colors look slightly softer", "Standard permanent adhesive, paper or film face"],
            ["Box stored in a fridge or walk-in", "Condensation creeps in under the corners", "Cold-temperature adhesive and a water-resistant face"],
            ["Foil or wax-coated cake board", "Slides once the board is handled", "Label on the underside or a strip folded over the rim"],
            ["Clear plastic dome or window", "Edges show and trap air bubbles", "Clear film face, smoothed from the center outward"],
          ],
        },
        link: { before: "Stick a few plain samples onto one of your own boxes and leave them overnight before you approve the run; our ", text: "guide to testing packaging samples properly", href: "/resources/packaging-sampling-guide/", after: " covers what to check and when to judge the result." },
      },
      {
        h: "What to tell us when you order cake labels",
        body: [
          "A label quote is only as good as the brief behind it. These are the details that change the specification, and most of them take a minute to find out.",
        ],
        list: {
          items: [
            "The box maker or a photo of the box, plus whether the lid is laminated, coated or plain",
            "Where the label goes: lid only, lid to side as a seal, cake board, or round tin",
            "Storage conditions: room temperature, chilled, or frozen before collection",
            "Whether anyone writes on the label by hand at the counter",
            "How many flavors or designs share the order, with a count for each",
            "Rolls or sheets, and the core size if you use a dispenser or applicator",
            "Any foil, spot gloss or white ink you want, so the proof shows it",
          ],
        },
        link: { before: "If you are changing your boxes at the same time, settle the box first, because its finish decides the adhesive, and that includes ", text: "custom printed cupcake boxes for bakeries", href: "/cupcake-boxes/", after: " if cupcakes sit alongside whole cakes in your range." },
      },
      {
        h: "From artwork to a labeled cake box, step by step",
        body: [
          "Cake labels are usually small, quick jobs, so the order of decisions matters more than the time involved. Doing them in this sequence avoids the classic reprint: a beautiful label that peels off the box on day one.",
        ],
        list: {
          ordered: true,
          items: [
            "Choose the box and confirm its finish, then measure the flat area of the lid you want to cover.",
            "Pick the shape and size, typically 2 to 3 in, leaving a margin from the lid edges and any window.",
            "Decide the face (paper, white film or clear film) and the adhesive from how the box is stored.",
            "Build the artwork on our free dieline template, with any write-on panel left clear of ink and laminate.",
            "Check the proof for flavor names, spelling and allergen text, then approve it.",
            "Labels are printed within 3 to 5 business days of your approval and reach you 5 to 7 business days later, so time the order before a busy weekend of cake collections.",
            "Apply the first labels to boxes at the temperature they will actually be stored at, not to warm boxes fresh from the shelf.",
          ],
        },
      },
    ],
  },

  'bakery-stickers': {
    asks: [
      { q: "How long should a bakery bag cool before the bakery sticker goes on?", a: "Long enough that the bag no longer feels warm on the outside. Steam and softened fat on the surface stop the adhesive keying, even if it is rated for slightly greasy paper. On a busy counter that usually means sealing pastries a few minutes after bagging, or labeling the empty bag first and filling it afterwards, which many bakeries find easier anyway." },
      { q: "Can bakery stickers be used to close the top of a folded paper bag?", a: "Yes, and it is one of the most common uses. Fold the top over once or twice and put the sticker across the fold so half sits on each side. A rectangle or a longer oval bridges the fold better than a small circle, and a paper face holds the crease better than vinyl, which tends to spring back." },
      { q: "What size should bakery stickers be if they carry allergen information?", a: "Size them around the text, not the logo. Ingredient and allergen lines need to be readable by someone holding the bag at arm's length, so a sticker that suits a logo at 1.5 in may need to grow toward 3 in once the wording is in. Set the text first, check it printed at actual size, then fit the design around it." },
      { q: "Are bakery stickers better on kraft bags or on greaseproof bags?", a: "Plain kraft is the easier surface: it is porous and the adhesive grips it well. Greaseproof and glassine bags have a smooth, treated surface that standard adhesive struggles with, especially once fat migrates through. If your bags are greaseproof, tell us, and test a few stickers on a filled bag that has sat for an hour before you order the full run." },
      { q: "Can I use bakery stickers to mark the bake date or day of the week?", a: "Many bakeries do. One option is a set of day designs printed in a single run, each in its own color so staff can see at a glance what is from today. The other is a plain area on the sticker for a date stamp or a pen. Coated paper takes a stamp better than vinyl, which smudges until the ink dries." },
      { q: "Will bakery stickers hold on bags of frozen dough or frozen pastries?", a: "Only with an adhesive made for low temperatures. A standard adhesive goes hard in the freezer and lets go, often when the bag is taken out and handled. If any of your stickers go onto frozen products, put that in the brief so those are printed with a freezer-grade adhesive, even if the rest of the order uses a standard one." },
      { q: "Vinyl or paper for bakery stickers?", a: "Paper suits bags and wraps: it bends with the paper, takes a stamp or a pen, and looks right on kraft. Vinyl is tougher and resists water and grease on the face, so it suits plastic tubs, chilled boxes and anything wiped down. Many bakeries order both, paper for the bag sealers and vinyl for the cake and tart containers." },
      { q: "How do counter staff apply bakery stickers quickly?", a: "Rolls on a simple hand dispenser are the fastest way: the sticker lifts off the liner as it is pulled, and one hand stays free for the bag. Ask for a small gap between stickers on the roll and a liner that tears cleanly. Sheets slow a busy counter down, because every sticker has to be picked off with a fingernail." },
      { q: "Can one roll of bakery stickers carry different products, like sourdough and rye?", a: "A single roll usually carries one design, so the easier route is a short roll per product in the same order, with the product name large enough to read from the counter. If you would rather keep one roll, a generic brand sticker plus a small product stamp works too. Tell us which way your staff work and we will set the quantities." },
      { q: "Do bakery stickers stick to cellophane or clear cookie bags?", a: "Clear film bags are slick and often slightly static, and paper stickers can lift from them. A vinyl or film sticker with a permanent adhesive bonds better to plastic. Press it down firmly from the middle out, and avoid putting it over a seam or a gusset fold, where the film flexes every time the bag is picked up." },
    ],
    guide: [
      {
        h: "Which bakery sticker for which pack",
        body: [
          "A bakery uses stickers on several very different surfaces in a single morning: kraft bread bags, greaseproof pastry bags, clear cookie bags, cake boxes and plastic tubs. One sticker specification rarely suits all of them, and that is why the same design can hold perfectly on one pack and fall off another.",
          "Sort your packs by surface first, then order the face and adhesive per group. It often turns into two or three versions of the same design rather than one.",
        ],
        table: {
          head: ["Pack", "Main difficulty", "Sticker to specify", "Tip at the counter"],
          rows: [
            ["Folded kraft bread bag", "Fold springs back open", "Paper face, rectangle across the fold", "Press both halves down firmly"],
            ["Greaseproof pastry bag", "Fat and warmth on the surface", "Adhesive rated for greasy paper", "Seal once the bag has cooled"],
            ["Clear cookie or cellophane bag", "Slick, static film", "Vinyl or film face, permanent adhesive", "Keep it off seams and gussets"],
            ["Plastic tub for tarts or salads", "Condensation in the chiller", "Vinyl face, cold-temperature adhesive", "Apply before the tub goes cold"],
          ],
        },
      },
      {
        h: "A bakery sticker brief that works first time",
        body: [
          "The details below are the ones that decide whether stickers stay on the bag through the delivery box. Gather them before you ask for a quote and you will get a specification rather than a guess.",
        ],
        list: {
          items: [
            "Every bag and box the stickers go on, with a photo or a sample of each",
            "Whether packs are warm, room temperature, chilled or frozen at the moment of labeling",
            "The ingredient and allergen wording, already checked against the rules where you sell",
            "Which stickers staff write or stamp on, so the face is left uncoated",
            "Rolls for a dispenser or sheets, and the roll width your dispenser takes",
            "How many designs or day colors you need, with a quantity for each",
          ],
        },
        link: { before: "If the ingredient panel keeps outgrowing your sticker, a roll label may suit it better, and our ", text: "custom labels for packaged food and retail", href: "/custom-labels/", after: " range covers larger formats with the same adhesive choices." },
      },
      {
        h: "Ordering bakery stickers in the right sequence",
        body: [
          "Bakery stickers are inexpensive and quick to reorder, which makes it tempting to skip a step. The steps worth keeping are the ones where you test on a real, filled pack.",
        ],
        list: {
          ordered: true,
          items: [
            "List every bag, box and tub you want to label and note the surface of each.",
            "Fix the allergen and ingredient text, then size the sticker around it, typically 1.5 to 3 in.",
            "Ask for plain or printed samples and stick them to filled packs at the temperature they really are.",
            "Leave the samples on through a normal day, including any delivery, before you choose the adhesive.",
            "Drop each sticker design onto the template we send at no charge, then approve the proof.",
            "Allow 3 to 5 business days of production after approval and 5 to 7 business days in transit, so reorder before the last roll is opened.",
          ],
        },
        link: { before: "If you are reviewing the bags as well as the stickers, compare the sticker test with the bag itself; ", text: "greaseproof lined custom bakery bags", href: "/bakery-bags/", after: " change which adhesive is needed, so decide both together." },
      },
    ],
  },

  'box-seal-stickers': {
    asks: [
      { q: "Where exactly should a box seal sticker sit on a mailer box?", a: "Centered across the front opening edge of the lid, with roughly half the sticker on the lid and half on the front panel. That is where the customer's thumb goes when opening, so it is seen and broken at the right moment. Corner placement looks neat in photos but is easy to peel around without breaking, which defeats the point of a seal." },
      { q: "Round or rectangular box seal stickers?", a: "Round seals are the familiar choice and look good centered on a flap. A rectangle or a long oval bridges a wide gap better and gives more room for a short message on each side of the fold. If your lid overlaps the front panel by a lot, or the flap edge is uneven, a rectangle is less likely to leave one half hanging." },
      { q: "Will box seal stickers stick to kraft mailers as well as white ones?", a: "Yes, and uncoated kraft is actually an easy surface to bond to. The difference is visual: colors print onto the sticker face, not the box, so a white or clear sticker looks very different against brown board. A clear seal on kraft shows the kraft through, which mutes light colors unless a white ink layer is printed behind them." },
      { q: "Can box seal stickers also close the tissue paper inside the box?", a: "They can, but tissue is thin and tears under a strong adhesive. Many brands use the same design in two versions: a standard seal for the outside of the box and a gentler adhesive for the tissue wrap. Tell us if one roll has to do both jobs and we will set the adhesive for the tissue, where tearing shows most." },
      { q: "How do box seal stickers behave in cold weather shipping?", a: "Adhesives stiffen in the cold, so a seal applied in a cold warehouse or shipped through winter can lose grip on the flap edge. Apply seals at room temperature where you can, and press them down with firm pressure rather than a light tap. If your packing area is unheated, mention it so we can suggest an adhesive that stays tacky at lower temperatures." },
      { q: "Do box seal stickers work on a box with a gloss laminate?", a: "They work, but laminated board is smoother and the bond takes longer to build. Press the seal down firmly and give the box a few minutes before it is stacked. The upside of a laminated box is that the seal usually lifts off it cleanly when opened instead of taking a layer of board with it." },
      { q: "Should box seal stickers be printed on the back as well?", a: "Not usually, because the back is hidden against the box. Printing on the liner can be useful though: some brands put a short reorder message or a social handle on the backing paper, which the packer sees and the customer never does. For the customer, a short line on the front, like a thank-you or a web address, does more." },
      { q: "Can box seal stickers carry a QR code?", a: "They can, if the sticker is large enough for the code to scan. A seal of about 1 in is too small for most codes. Around 1.5 to 2 in is more workable, with a plain quiet border around the code. Keep the code on the half of the sticker that stays on the lid, since the other half may tear on opening." },
      { q: "How many box seal stickers will a packing station use in a day?", a: "One per box is typical, two if you also seal the tissue. Multiply by your daily order count, then by the weeks between reorders, and add a margin for misapplied seals. Remember that every run is made to order, with 3 to 5 business days of production and 5 to 7 in transit, so reorder before the last roll is open." },
      { q: "Can box seal stickers show that a box has been opened?", a: "A standard paper seal tears or creases when the box is opened, which shows tampering to anyone who looks. For stronger evidence, a destructible or void face breaks into pieces or leaves a pattern behind. Those suit high-value or regulated goods. For most retail mailers, the paper seal is enough and is kinder to the customer opening it." },
    ],
    guide: [
      {
        h: "Box seal stickers by box type",
        body: [
          "A seal sticker has two jobs that pull against each other: hold the lid shut through shipping, and let go gracefully when your customer opens the box. How well it manages both depends on the box it goes on.",
          "Use the table to find your box, then send us a sample of it. A box from your current supplier tells us more than any description.",
        ],
        table: {
          head: ["Box", "What the seal has to do", "Suggested setup"],
          rows: [
            ["Kraft mailer box", "Hold a tuck lid that is already locked", "Paper face, moderate permanent adhesive"],
            ["White laminated mailer", "Bond to a smooth face, release without tearing", "Film or paper face, firm press, short dwell before stacking"],
            ["Shipping carton with tape", "Act as a branded mark over the tape seam", "Larger rectangle that bridges the tape edge"],
            ["Folding carton for retail", "Show that the pack has not been opened", "Destructible or void face, small size"],
            ["Tissue wrap inside the box", "Close thin paper without tearing it", "Low-tack adhesive, same design as the outer seal"],
          ],
        },
        link: { before: "The box and the seal work as a pair, so if you are choosing a box too, look at ", text: "custom printed mailer boxes for shipping", href: "/mailer-boxes/", after: " and check where the lid meets the front panel before you size the seal." },
      },
      {
        h: "Box seal sticker checklist",
        body: [
          "These are small parts, so small details decide them. Before you approve a proof, run through this list with a box and a sample seal on the desk.",
        ],
        list: {
          items: [
            "Size, typically 1 to 2 in, wide enough to sit half on the lid and half on the panel",
            "Adhesive strength chosen for opening, not just for holding in transit",
            "Tamper-evident face only where the product genuinely needs it",
            "Artwork orientation set so the design reads correctly when the box faces the customer",
            "Any QR code placed on the half that stays on the lid",
            "A separate low-tack version if the same design also seals tissue",
            "Roll width and core size that fit the dispenser at your packing station",
          ],
        },
      },
      {
        h: "Getting box seal stickers onto the packing line",
        body: [
          "Seals are applied hundreds of times a day by people working fast, so the order matters as much as the design. Plan the run around the packing station, not just around the artwork.",
        ],
        list: {
          ordered: true,
          items: [
            "Pick the box first and note its surface: kraft, white, laminated or coated.",
            "Mark where the lid meets the front panel and measure the area a seal can cover.",
            "Choose round or rectangular, then the face and an adhesive matched to how the box opens.",
            "Order plain or printed samples and open a sealed box the way a customer would.",
            "Set the seal artwork on the supplied dieline, which costs nothing, and approve the proof.",
            "Set the roll quantity against your daily order count and the 3 to 5 business days of production plus transit.",
          ],
        },
        link: { before: "Brands with several seal designs at modest quantities usually print digitally, and the ", text: "comparison of digital and offset packaging printing", href: "/blog/digital-printing-vs-offset-printing-for-packaging/", after: " explains where that changes as volumes grow." },
      },
    ],
  },

  'medicine-boxes': {
    asks: [
      { q: "Should medicine boxes use a tuck end or a lock bottom?", a: "A tuck end at both ends suits light products and automatic cartoners, which are usually set up for that style. A crash-lock or auto-lock bottom suits heavier bottles that could push a tuck flap open. Ask your packing line, or your contract packer, which styles their machine runs before choosing, because changing the style later means a new dieline and new tooling." },
      { q: "Can medicine boxes leave a blank area for batch and expiry printing?", a: "Yes. Most companies print batch and expiry on their own line with an inkjet or laser coder, so the carton needs a clear panel with no varnish or laminate on it, otherwise the code smears or will not mark. Tell us the coder type and the panel size it needs, and we will keep that area unvarnished on the dieline." },
      { q: "How do we tell different strengths apart on medicine boxes?", a: "Use a distinct color band or panel per strength, applied to the same layout, so pharmacy staff can pick the right one from a shelf glance. Keep the strength in large type on at least two faces. When strengths are printed in one run, each version needs its own file and its own proof, and each should be checked against the approved text separately." },
      { q: "Can Braille be added to medicine boxes?", a: "Braille can be embossed into the board. It needs a clear area with no print over it and enough space around each cell, which takes more room than buyers expect on a small carton. Whether Braille is required, and what it must say, depends on your market and product, so confirm that with your regulatory adviser and send us the approved text." },
      { q: "Who is responsible for the text printed on medicine boxes?", a: "You are. We print exactly what your approved artwork shows and check it against the dieline for fit, bleed and legibility, but we do not review the medical or regulatory content. Have the carton text signed off by whoever approves your labeling before artwork comes to us, and check the proof against that approved version line by line." },
      { q: "Can medicine boxes carry a barcode that scans reliably?", a: "Yes, provided the barcode is printed at a size your scanners accept, with a clear quiet zone around it and dark bars on a light background. Avoid putting it across a crease, a glue flap or a curved edge. Send the barcode as a vector file from your barcode source, and ask your pharmacy or distributor if they need a particular symbology." },
      { q: "How do I check medicine boxes will run on our cartoning machine?", a: "Ask for plain structural samples cut to the dieline and run them through the machine before print. Watch for flaps catching, the leaflet snagging, and cartons that do not square up. Tell us the machine make and the speed you run at, because grain direction and crease depth both affect how the board behaves at speed." },
      { q: "What board weight do medicine boxes need?", a: "Most cartons for blister strips and small bottles sit in the 12pt to 18pt range, chosen for consistent creasing on a machine rather than for how heavy it feels. A light blister pack runs well on the thinner end. A glass bottle with a leaflet needs the stiffer end so the carton keeps its shape on the shelf and in transit." },
      { q: "Can medicine boxes have a tamper-evident closure built in?", a: "Yes, there are two common routes. A perforated tear strip or a glued tuck that tears on opening is built into the carton itself. A tamper-evident seal label is applied across the closure after filling. Tell us which suits your line, because a built-in feature changes the dieline while a seal label adds a step at the end of packing." },
      { q: "Should medicine boxes have a gloss or matte finish?", a: "Matte reads as calmer and reduces glare under pharmacy lighting, which helps small type. Gloss resists scuffing on boxes that slide around in a bag. Whichever you choose, keep the coder panel and any Braille area free of coating. A water-based varnish is a common middle ground, protecting the print without making the box slippery on the line." },
    ],
    guide: [
      {
        h: "Medicine box styles against how the product is packed",
        body: [
          "The structural style of a medicine carton is decided as much by the packing method as by the product. A carton that looks right as a sample can still fail if it does not suit the machine, or the hand-packing bench, that fills it.",
          "Start from how the product goes in and how often a patient opens the box, then choose the style.",
        ],
        table: {
          head: ["Product and packing method", "Style that usually suits", "Watch out for"],
          rows: [
            ["Blister strips on an automatic cartoner", "Straight or reverse tuck end", "Leaflet thickness pushing the tuck open"],
            ["Glass bottle with a dropper, packed by hand", "Auto-lock bottom, tuck top", "Bottle base breaking through a tuck bottom"],
            ["Tube of cream or ointment", "Reverse tuck end, slim profile", "Tube crimp catching on the inner flap"],
            ["Sachets or effervescent tubes", "Tuck end with a tamper strip", "Contents rattling in an oversized carton"],
          ],
        },
        link: { before: "Each of these styles is drawn and explained in the ", text: "box style guide for folding cartons", href: "/resources/box-style-guide/", after: ", which helps when you have to explain the choice to your contract packer." },
      },
      {
        h: "Medicine box artwork checklist",
        body: [
          "A pharmaceutical carton has more fixed elements than almost any other retail pack, and every one of them takes space. Lay these out first, before any branding, and see what room is left.",
        ],
        list: {
          items: [
            "Approved product text, signed off by your regulatory contact",
            "Unvarnished panel sized for your batch and expiry coder",
            "Barcode at a scannable size with a clear quiet zone, kept off creases and glue flaps",
            "Braille area, if required, with no print overlapping it",
            "Strength shown in large type on at least two faces, with a color code per strength",
            "Space for any tamper-evident seal so it does not cover required text",
            "A version number or artwork code on a glue flap so each print run is traceable",
          ],
        },
        link: { before: "Before you send the files, check them against our ", text: "packaging file requirements and export settings", href: "/resources/packaging-file-requirements/", after: ", since small type and fine barcodes are where a poor export shows first." },
      },
      {
        h: "Specifying medicine boxes from sample to production",
        body: [
          "The order below puts the physical checks before the print decisions, because a carton that will not run on the line is expensive to fix once board has been bought.",
        ],
        list: {
          ordered: true,
          items: [
            "Send a filled product: the blister or bottle plus the folded leaflet, and any dosing device that goes in the box.",
            "Tell us the cartoner make and speed, or confirm that the boxes are packed by hand.",
            "Approve the structural style and run plain samples through your line or packing bench.",
            "Lay out the fixed elements (approved text, coder panel, barcode, Braille) on our free dieline template.",
            "Check one proof per strength or version against your approved text, then sign each off.",
            "Production runs 3 to 5 business days after approval, then 5 to 7 business days in transit, with boxes shipped flat.",
          ],
        },
      },
    ],
  },

  'chocolate-pouches': {
    asks: [
      { q: "Do chocolate pouches need a window to sell well?", a: "A window helps with buttons, coated nuts and anything whose shape is the selling point. It is less useful for bars, which look like any other bar through film. The trade-off is light: a clear window lets light reach the chocolate, and over weeks on a bright shelf that can dull the surface of the pieces nearest the window. Keep windows small for slow-selling lines." },
      { q: "Should chocolate pouches have a zip or a simple heat seal?", a: "A zip earns its place on sharing sizes that get opened, closed and kept in a cupboard: chips for baking, coated nuts, bags of buttons. For a single-serve treat or a gift that is eaten in one sitting, a heat seal with a tear notch is enough and keeps the top of the pouch clean for branding." },
      { q: "How should chocolate pouches be stored before they are filled?", a: "Store empty pouches somewhere cool, dry and away from strong smells, such as cleaning products or spices. The inner layer can pick up odors in storage and pass them on to chocolate later. Keep them in their cartons until the day of filling and close part-used cartons rather than leaving pouches open on a bench." },
      { q: "Will chocolate pouches survive a warm delivery van?", a: "The pouch will, but the chocolate may not. No film keeps chocolate below its melting point, so a long warm journey can still bring bloom or soft, misshapen pieces. What the pouch can do is reduce moisture and odor pickup. In warm months, plan the delivery route and timing, and consider insulated outer shipping for direct-to-customer orders." },
      { q: "Flat or gusseted chocolate pouches for a gift range?", a: "A flat pouch suits thin bars and a slim mailer, and it lies neatly in a gift box. A gusseted pouch stands on a shelf and holds loose pieces, so it suits truffles, buttons and coated nuts. For a range that mixes both, order each in the same artwork style so the set still looks like one family on the shelf." },
      { q: "Is a matte or gloss finish better on chocolate pouches?", a: "Matte is the usual choice for chocolate. It looks richer, photographs without glare and hides the small scuffs a pouch picks up in a shipping carton. Gloss makes colors pop and can work for a bright, playful brand. A common middle path is a matte pouch with a spot gloss on the logo or the product name." },
      { q: "Can chocolate pouches be heat sealed without melting the chocolate?", a: "Yes, because the sealing jaws touch only the top of the pouch, above the fill line. Leave enough headspace that no chocolate sits in the seal area, and avoid filling so high that pieces get pressed against the jaws. If you see smears in the seal, lower the fill or shake the pouch to settle it before sealing." },
      { q: "How much headspace should chocolate pouches have?", a: "Enough that the contents settle below the seal area with room to spare, and the pouch still closes flat. For loose pieces, fill a sample by weight, tap it to settle, then measure from the top of the fill to the top of the pouch. That measurement, plus the seal width and zip if you use one, tells us how tall the pouch needs to be." },
      { q: "Can chocolate pouches go inside a printed gift box?", a: "Yes, and it is a good combination: the pouch protects the chocolate from moisture and odor, and the box handles presentation and stacking. In that case the pouch can be plainer, perhaps a single-color print or a clear pouch with a small label, while the box carries the branding. Size the pouch to the box cavity, not just to the chocolate." },
      { q: "What should the back of chocolate pouches carry?", a: "Usually the ingredients, allergens, net weight, a best-before area and your contact details, depending on the rules where you sell. Check the required wording before artwork starts, because those panels take more room than you expect. Leave a plain area for the best-before date if you add it on your line with a stamp or a small label." },
    ],
    guide: [
      {
        h: "Picking a chocolate pouch for the product inside",
        body: [
          "Chocolate is sold in so many forms that a single pouch style rarely suits a whole range. A bar, a bag of chips for baking and a gift selection of truffles each behave differently in the pack and on the shelf.",
          "Match the pouch to how the chocolate is eaten: in one go, over a few days, or kept in the cupboard for baking.",
        ],
        table: {
          head: ["Chocolate product", "Pouch style", "Closure", "Shelf note"],
          rows: [
            ["Single bar or thin slab", "Flat pouch, close to the bar size", "Heat seal with a tear notch", "Lies flat in a box or display tray"],
            ["Buttons, chips or drops for baking", "Stand-up pouch with a base gusset", "Resealable zip", "Keep any window small"],
            ["Coated nuts or fruit", "Stand-up pouch, matte finish", "Resealable zip", "Odor barrier matters most here"],
            ["Truffles or a gift selection", "Gusseted pouch inside a box", "Heat seal", "The box carries the branding"],
          ],
        },
        link: { before: "If you want to compare the laminates behind these options, our ", text: "packaging material guide covers barrier films", href: "/resources/packaging-material-guide/", after: " in plain terms, including where a metallized layer earns its cost." },
      },
      {
        h: "What to send with a chocolate pouch brief",
        body: [
          "Most pouch quotes go wrong because the brief describes the chocolate rather than the pack. These details turn a description into a specification.",
        ],
        list: {
          items: [
            "Fill weight per pouch and a sample of the actual pieces, since size and shape change the pouch height",
            "How long the product sits in stock and on shelf before it is eaten",
            "Whether pouches travel in warm vehicles or are shipped direct to customers",
            "Window or no window, and how bright the shelf lighting is",
            "Zip, tear notch, hang hole or none of them",
            "Whether the pouch sits inside a gift box and the size of that cavity",
            "The ingredient and allergen wording, already checked for your market",
          ],
        },
        link: { before: "For gift selections, the pouch and box are specified together, and our ", text: "custom gift boxes with fitted inserts", href: "/custom-gift-boxes/", after: " page explains how the cavity is sized around what goes inside." },
      },
      {
        h: "How to order chocolate pouches",
        body: [
          "Chocolate is sensitive enough that a quick fill test with the real product saves more trouble than any amount of discussion over a specification sheet.",
        ],
        list: {
          ordered: true,
          items: [
            "Weigh out one portion of each product and photograph it next to a ruler.",
            "Choose flat or gusseted per product, then decide zip, tear notch and window.",
            "Ask for plain samples and fill them by hand, tapping each one to settle before checking the headspace.",
            "Seal a few on your own equipment and look for chocolate in the seal area.",
            "Place the artwork on our free dieline template, keeping a clear panel for the best-before date.",
            "Sign off the proof. The pouches are made in 3 to 5 business days and spend 5 to 7 business days in transit, so book them ahead of your filling day.",
            "Store the delivered pouches cool, dry and away from strong smells until filling day.",
          ],
        },
      },
    ],
  },

  'compostable-stand-up-pouches': {
    asks: [
      { q: "Are compostable stand up pouches home compostable or industrial?", a: "Most compostable pouch films are made for industrial composting, which runs hotter than a garden heap. Some films carry a home composting standard, but fewer do. Ask which standard the specific film is tested to, request the certificate for that film, and make sure the claim on your pack says exactly that rather than just the word compostable." },
      { q: "Is the zip on compostable stand up pouches compostable too?", a: "Not always. Zips and tear tapes are separate components, and some are made from conventional plastic even when the film is compostable. If the whole pack has to meet a compostability claim, ask for the certification to cover the zip as well, or drop the zip and use a heat seal with a tear notch. Do not assume the components match the film." },
      { q: "How long will a product stay fresh in compostable stand up pouches?", a: "Generally less long than in a conventional metallized laminate, because compostable films let through more moisture and oxygen. How much shorter depends on the product. Dry goods such as tea, granola or dried fruit usually manage well. Oily or very moisture-sensitive products may need testing. Run a shelf-life trial with your actual product before committing to a full run." },
      { q: "Will compostable stand up pouches seal on my existing heat sealer?", a: "Usually, but at different settings. Compostable films often seal at a lower temperature than conventional laminates and can wrinkle or burn through if the sealer is set for standard pouches. Test a few samples at a lower temperature and a slightly longer dwell, and adjust until the seal is flat and strong. Note the settings for your packing team." },
      { q: "What should I print on compostable stand up pouches about disposal?", a: "Tell customers what to do with the pouch in plain words, matched to the certificate: for example, that it belongs in an industrial composting service where one is available, not in the recycling. Only print logos or standards you hold certification for. Vague wording like earth friendly invites complaints, and in some places it can breach advertising rules." },
      { q: "Can compostable stand up pouches have a window?", a: "Yes, some compostable films are clear, so a window or a fully clear pouch is possible. A clear film offers less barrier than an opaque one, so a large window shortens shelf life for sensitive contents. For dried fruit, nuts or cereals a small window works well. For ground coffee or anything light-sensitive, an opaque pouch is safer." },
      { q: "How should I store compostable stand up pouches before filling?", a: "Cool, dry and out of direct sunlight, in their sealed cartons. Warmth and humidity start the breakdown of the film even before it is filled, which shows as brittleness or weak seals. Rotate stock so the oldest cartons are used first, and avoid keeping pouches near ovens, dryers or a sunny window in the warehouse." },
      { q: "Do compostable stand up pouches stand as well as conventional ones?", a: "They stand, but they are slightly softer at the same gauge, so a heavy or loose fill can make the front slump forward. Fill to the weight the pouch was sized for, settle the contents before sealing, and avoid oversizing the pouch for a light product. A kraft-faced compostable film is often a little stiffer than a clear one." },
      { q: "Can I get a degassing valve on compostable stand up pouches for coffee?", a: "Compostable valves exist, but like zips they are separate components with their own certification. If you pack fresh coffee, ask for the valve to be covered by the same standard as the film, and run a test on freshly roasted beans to make sure the pouch does not swell. Otherwise a conventional valve undermines the claim on the pack." },
      { q: "What do retailers ask for when stocking compostable stand up pouches?", a: "Many ask for the certificate behind the claim, and some ask for proof that the zip, valve and ink are covered too. Some retailers have their own guidance on environmental claims. Ask your buyers early what documents they want, and request those documents from us when you order, so the paperwork matches the pouch you actually ship." },
    ],
    guide: [
      {
        h: "Where compostable stand up pouches suit the product, and where they struggle",
        body: [
          "Compostable film is a sound choice for many dry products, but it is not a drop-in replacement for a metallized laminate. The barrier is lower and the film ages in storage, so the product inside decides whether it is a good fit.",
          "Use this as a starting point, then confirm with a shelf-life test on your own product.",
        ],
        table: {
          head: ["Product", "Fit with compostable film", "What to test"],
          rows: [
            ["Loose leaf tea", "Usually good", "Aroma after several weeks on shelf"],
            ["Granola, oats or cereals", "Usually good", "Crispness at the end of the shelf life"],
            ["Dried fruit and nuts", "Good with a small window or none", "Rancidity in oily nuts over time"],
            ["Freshly roasted coffee", "Possible with a certified valve", "Swelling and aroma loss"],
            ["Powders and supplements", "Depends on moisture sensitivity", "Clumping in humid storage"],
          ],
        },
        link: { before: "For a broader view of the alternatives, our article on ", text: "sustainable retail packaging options for US businesses", href: "/blog/sustainable-retail-packaging-options-for-us-businesses/", after: " sets compostable film beside recyclable mono-material and recycled board." },
      },
      {
        h: "Questions to settle before ordering compostable stand up pouches",
        body: [
          "The claim on the pack is the part most likely to cause trouble later, so settle it before the artwork, not after. These are the points to clear with us and with your own team.",
        ],
        list: {
          items: [
            "Industrial or home composting, and the exact standard the film is tested to",
            "Certificates for the film, and for the zip, valve and inks if they are included",
            "The disposal wording you will print, checked against what the certificate supports",
            "A shelf-life trial on your actual product in the actual pouch",
            "Heat sealer settings that work with the lower sealing temperature",
            "A storage plan for empty pouches: cool, dry, used in date order",
            "Smaller, more frequent orders instead of a year of stock",
          ],
        },
        link: { before: "Our page on ", text: "sustainable packaging claims and specifications", href: "/sustainable-packaging/", after: " explains the difference between recycled, recyclable and compostable, and why each claim needs different evidence." },
      },
      {
        h: "Ordering compostable stand up pouches in a sensible rhythm",
        body: [
          "Because the empty pouch has a shelf life of its own, ordering compostable film is closer to ordering an ingredient than ordering a box. Plan smaller runs and a steady cadence.",
        ],
        list: {
          ordered: true,
          items: [
            "Confirm the product is a good fit and agree the composting standard you want to claim.",
            "Request plain samples, fill them with your product and start a shelf-life trial.",
            "Test sealing on your own equipment and write down the settings that work.",
            "Write the disposal wording to match the certificate and lay it out on our free dieline template.",
            "Approve the proof, then plan around 3 to 5 business days of production and 5 to 7 business days of shipping before the pouches arrive.",
            "Order enough for a few months at most, store the cartons cool and dry, and reorder on a schedule.",
          ],
        },
      },
    ],
  },

  'mylar-coffee-bags': {
    asks: [
      { q: "Where should the valve go on mylar coffee bags?", a: "On the front face, roughly in the upper third and centered, so it sits above the beans once the bag settles and does not get blocked by coffee pressing against it. Keep it clear of the zip, the side seals and any key text in the artwork. Tell us where you want it before the proof, because it is placed in the dieline." },
      { q: "Do mylar coffee bags for ground coffee need a valve too?", a: "Ground coffee gives off gas faster after grinding than whole beans, but much of it escapes before packing if you let it rest. Many roasters still use a valve for ground coffee to be safe. If you pack ground coffee straight after grinding, a valve is the safer choice. If it rests first, test a few bags without one." },
      { q: "How long should coffee rest before it goes into mylar coffee bags?", a: "That is a roasting decision rather than a packaging one, and roasters vary. A valve lets you pack sooner because it releases gas without letting oxygen in. Without one, you need a longer rest or the bags swell. Whatever your practice, test sealed bags from a real roast for a week before printing the full run." },
      { q: "Stand-up, flat bottom or side gusset mylar coffee bags?", a: "A stand-up pouch is the easiest to fill by hand and works well for 250g. A flat bottom bag stands like a box, shows five faces and suits larger weights and premium shelves. A side gusset bag is the traditional coffee shape, often folded down and closed with a tin tie. Choose by how the bags are displayed and filled." },
      { q: "Should mylar coffee bags have a zip or a tin tie?", a: "A zip is easier for the customer and reseals tightly, which suits whole bean bought for a few weeks of brewing. A tin tie suits side gusset bags and gives a craft look, but it reseals less tightly. Some roasters use a zip on retail bags and plain heat seals on wholesale bags for cafes, where the bag is emptied in one go." },
      { q: "How do I add the roast date to mylar coffee bags?", a: "Most roasters leave a clear panel on the printed bag and add the roast date on the day, with a stamp, a small label or a coder. Specialty buyers look for it first, so give it a prominent spot. Avoid printing dates into the artwork, because every roast would need its own run. Check that the panel finish takes your stamp ink." },
      { q: "Can one design of mylar coffee bags cover several origins?", a: "Yes, and it is the usual approach for roasters with a changing menu. Print a shared brand design and add origin, tasting notes and roast date with a label for each coffee. When an origin becomes a permanent line, give it a printed bag of its own. That keeps short-lived coffees from tying you to printed stock you cannot use." },
      { q: "Will mylar coffee bags keep oil from showing on the outside?", a: "Dark roasts carry more surface oil, and a paper-faced bag can show it as dark patches over time. A full mylar laminate keeps oil on the inside, so the outside stays clean. If you prefer a kraft look for dark roasts, ask for a kraft outer with a barrier layer underneath, which keeps the paper feel without the staining." },
      { q: "What sizes of mylar coffee bags do roasters usually order?", a: "Sized by roasted weight, with 250g, 500g and 1kg as the common retail steps. Beans differ in density between roasts and origins, so fill a sample with your actual coffee and check the headspace before you fix the size. A dark roast takes more room for the same weight than a light one, which catches people out." },
      { q: "Can mylar coffee bags be used for wholesale bags to cafes?", a: "Yes, usually in larger sizes with a simpler print, since cafe staff care about the origin and the roast date more than shelf appeal. A valve still matters for fresh coffee. A zip is optional because cafes often empty the bag into a hopper. Some roasters use a single-color print or a plain bag with a label for wholesale." },
    ],
    guide: [
      {
        h: "Choosing the mylar coffee bag format for how you sell",
        body: [
          "Roasters sell through very different channels: their own cafe, a farmers market table, online subscriptions and wholesale to other cafes. A bag that suits one channel can be wasteful in another.",
          "Decide the format per channel. Many roasters end up with two: a printed retail bag and a plainer wholesale bag.",
        ],
        table: {
          head: ["Channel", "Bag format", "Closure", "Print approach"],
          rows: [
            ["Cafe counter and retail shelf", "Stand-up or flat bottom, 250g", "Zip and valve", "Full design, roast date panel"],
            ["Online subscription", "Stand-up, sized to fit a mailer", "Zip and valve", "Shared design, origin label per coffee"],
            ["Wholesale to cafes", "Larger stand-up or side gusset, 1kg", "Heat seal and valve", "Simple print or plain bag with label"],
            ["Market stall or events", "Side gusset with tin tie", "Tin tie and valve", "Craft look, stamped details"],
          ],
        },
        link: { before: "If a paper look matters more than a full foil finish, compare these with ", text: "custom coffee kraft bags with barrier", href: "/coffee-kraft-bags/", after: ", which keep a kraft outer while still protecting the aroma." },
      },
      {
        h: "Mylar coffee bag specification at a glance",
        body: [
          "These are the decisions that turn a coffee bag sketch into something we can quote and you can fill on roast day.",
        ],
        list: {
          items: [
            "Roasted weight per bag, checked with your own beans rather than a chart",
            "One-way valve, with its position marked on the front face",
            "Zip, tin tie or plain heat seal, chosen by how the coffee is used",
            "Stand-up, flat bottom or side gusset shape",
            "A clear panel for the roast date, in a finish that takes your stamp or label",
            "Matte or gloss outer, and whether any area needs a kraft look",
            "Retail and wholesale versions if your channels need different bags",
          ],
        },
      },
      {
        h: "Ordering mylar coffee bags around your roast schedule",
        body: [
          "Coffee bags are used on a rhythm set by the roaster, so plan the order around roast days and how fast each size moves.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill sample bags with beans from a real roast and check headspace and valve position.",
            "Seal several and leave them for a week to make sure none swell or lose their seal.",
            "Set the design on our free dieline template with the valve, zip and roast date panel marked.",
            "Once the proof is approved, the bags are produced in 3 to 5 business days and delivered in 5 to 7, so line the order up with your roast calendar.",
            "Count bags per roast day per size and reorder well before the last carton is opened.",
          ],
        },
        link: { before: "Roasters planning a year of bags will find the ", text: "wholesale packaging order guide", href: "/resources/wholesale-order-guide/", after: " useful for forecasting quantity and staging deliveries so stock does not sit for months." },
      },
    ],
  },

  'stand-up-mylar-bags': {
    asks: [
      { q: "Why do my stand up mylar bags fall over on the shelf?", a: "Usually the fill is too light for the bag, or it sits unevenly in the base. A stiff barrier laminate holds its shape and resists settling, so a half-full bag leans. Fill to the weight the bag was sized for, tap it down before sealing, and check that the base gusset has fully opened. Underfilled bags look tired on a shelf." },
      { q: "Which base works best on stand up mylar bags?", a: "A round-bottom or doyen base is the most common and gives a curved, stable footprint. A K-seal base angles the seals at the corners and copes better with heavier fills. A plow bottom gives a flat, wide base that suits larger bags. Tell us your fill weight and whether the product is loose or chunky, and we will suggest one." },
      { q: "Should stand up mylar bags have a hang hole as well?", a: "Add one if any of your stockists use peg hooks; it costs little and gives you both display options. A round or sombrero hang hole is punched above the seal, so the bag needs a little extra height. If every store shelves the bags standing, skip it, because a hole in the top seal is visible on the front face." },
      { q: "How do I choose the size of stand up mylar bags for my product?", a: "Fill a sample with your product at the real weight, settle it, and measure the height of the fill. The bag needs that height plus headspace, plus the zip and the top seal. Most retail fills fall between 100g and 500g, but the same weight of a light, fluffy product needs a much bigger bag than a dense one." },
      { q: "Can stand up mylar bags have a clear front with a metallic back?", a: "Yes, this is a popular construction: clear film on the front so the product shows, and a metallized back for barrier and a mirrored inside. It gives less protection from light than a fully metallic bag, so it suits products that sell quickly or are not light-sensitive. A small window in a fully metallic front is the middle option." },
      { q: "Are stand up mylar bags hard to fill by hand?", a: "Less than flat bags, because they open up and stand on their own while you fill. A wide-mouth funnel helps with powders and small pieces. Fill to a mark, tap to settle, wipe the zip and seal area clean, and then seal. Crumbs or powder in the seal area are the main cause of weak seals on hand-filled bags." },
      { q: "Do stand up mylar bags need a tear notch?", a: "Yes, on almost every retail bag. Barrier laminates are tough, and without a notch customers end up reaching for scissors. Place the notch just above the zip on one or both sides, so the bag tears straight across and the zip still works afterwards. Mark the notch position on the artwork so text does not run into it." },
      { q: "How do stand up mylar bags compare with a flat pouch?", a: "A stand-up bag faces forward on a shelf and holds more volume for its footprint, so it suits retail display and loose product. A flat pouch is cheaper to ship, packs more tightly in a mailer and suits single servings or samples. If your product is sold mostly online, a flat pouch may make more sense than a stand-up bag." },
      { q: "Will a matte finish scuff on stand up mylar bags?", a: "Matte hides fingerprints and glare well but can show scuff marks on dark colors after a lot of handling in transit. A soft-touch finish is more prone to marking than a standard matte. If your bags rub against each other in shipping cartons, pack them in sleeves or layers, or choose a gloss finish for dark designs." },
      { q: "Can stand up mylar bags be printed on the gusset?", a: "Yes, the base gusset can carry print, though it is rarely seen once the bag is standing. Some brands put a pattern or a short message there for the moment the bag is lifted or tipped. More useful is keeping the important information on the front and back faces, above the base, where it stays visible on the shelf." },
    ],
    guide: [
      {
        h: "Stand up mylar bags compared with the alternatives",
        body: [
          "A stand-up bag is the right pick when the front face does the selling and the product needs a real barrier. It is not always the best format, and it pays to compare it honestly with the bags around it.",
          "The question is usually where the bag will spend most of its life: on a shelf, in a mailer or in a kitchen cupboard.",
        ],
        table: {
          head: ["Situation", "Stand up mylar bag", "Better alternative"],
          rows: [
            ["Retail shelf, product sold on looks", "Strong choice, front face sells", "None needed"],
            ["Online orders in small mailers", "Bulky in the mailer", "Flat pouch"],
            ["Single servings or samples", "Oversized for the content", "Small flat pouch"],
            ["Peg hook displays", "Works with a hang hole", "Flat pouch with hang hole"],
            ["Large bulk fills above 500g", "Possible with a plow or K-seal base", "Flat bottom bag"],
          ],
        },
        link: { before: "If accurate color matters more than a metallic look on the shelf, look at ", text: "white mylar bags for full-color printing", href: "/white-mylar-bags/", after: " alongside this format before you fix the specification." },
      },
      {
        h: "Stand up mylar bag specification checklist",
        body: [
          "Before you ask for a quote, gather these points. They are the ones that change the bag, not just the price.",
        ],
        list: {
          items: [
            "Fill weight and a sample of the product, so the bag is sized to real volume",
            "Base style: doyen, K-seal or plow bottom",
            "Fully metallic, clear front with metallic back, or a small window",
            "Zip, tear notch and hang hole positions",
            "Matte, gloss or soft-touch finish, considering scuffing in transit",
            "How the bags are filled: by hand, with a funnel or on a filler",
          ],
        },
      },
      {
        h: "Ordering stand up mylar bags step by step",
        body: [
          "The test that matters most with stand-up bags is a filled bag standing on a real shelf. Build that into the order sequence and most problems show up before production.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill a plain sample to the real weight, settle it and measure the fill height.",
            "Pick the base style and confirm the bag stands straight when full, not just when empty.",
            "Decide window, zip, tear notch and hang hole, and mark each on our free dieline template.",
            "Lay the artwork so the key message sits in the upper half of the front face.",
            "Approve the proof. Expect 3 to 5 business days of production, then 5 to 7 business days for the cartons to travel to you.",
            "Fill the first carton, stand a row on a shelf and check how they face before filling the rest.",
          ],
        },
        link: { before: "To plan that shelf test properly, our ", text: "guide to plain and printed packaging samples", href: "/resources/packaging-sampling-guide/", after: " explains which sample answers which question." },
      },
    ],
  },

  'white-mylar-bags': {
    asks: [
      { q: "Why choose white mylar bags over silver or clear ones?", a: "White gives you a clean, paper-like base for full-color printing, so brand colors come out close to how they look on a coated box. Silver adds a metallic sheen that shifts every color, and clear shows the product but makes print harder to read. If your brand depends on a specific color, white is the most predictable starting point." },
      { q: "Will dark contents show through white mylar bags?", a: "On thinner gauges, a little. The white layer is pigmented film rather than solid card, so a dark powder or dark leaves behind it can make the panel look grayer. Fill a plain sample with your actual product and look at it under shop lighting. If it dulls, ask for a heavier white layer or a metallized layer behind the white." },
      { q: "Matte or gloss on white mylar bags?", a: "Matte white looks like premium paper and reads as calm and natural, which suits tea, supplements and skincare. Gloss white looks cleaner and more clinical and makes saturated colors pop. Matte shows scuffs and dirty fingerprints less on dark artwork but can mark on light areas. Ask for a printed sample of each if you are torn." },
      { q: "Can I write or stamp on white mylar bags?", a: "A matte white surface takes a permanent marker or a stamp with quick-drying ink, which is handy for batch numbers or flavors on short runs. Gloss white smears more easily. For anything you add on the day, test your own pen or stamp on a sample before ordering, and leave an unprinted panel in the artwork for it." },
      { q: "Do white mylar bags keep their barrier when the outside is white?", a: "Yes, if they are built as a laminate. The white film sits on the outside for printing, and a metallized or foil layer sits beneath it for the barrier. A plain white poly bag with no barrier layer looks similar but protects far less. Ask what layers are in the specification rather than judging by the outside." },
      { q: "Do white mylar bags show dirt in a warehouse?", a: "More than silver or kraft, yes. A white surface shows dust, fingerprints and scuffs from shipping cartons, especially on matte finishes. Keep bags in their cartons until filling, fill with clean hands or gloves, and pack finished bags so they do not rub. A printed pattern or color over most of the face hides handling marks well." },
      { q: "Can white mylar bags have a window?", a: "Yes, a clear window can be cut out of the white and barrier layers. It works best when the product inside looks good and is not too light-sensitive. Keep the window away from where the bag folds in the base gusset, and plan the artwork around it so the window frames the product rather than cutting through the logo." },
      { q: "How close will brand colors be on white mylar bags?", a: "Closer than on any other film in the range, since the white base behaves much like coated board. There are still differences: film takes ink differently from paper and the laminate adds a slight sheen. If an exact brand color matters, send a physical color reference and approve a printed proof on the film before the run." },
      { q: "Are white mylar bags a good choice for minimal, mostly white designs?", a: "They are, because you are not paying to print large white areas: the film is already white. Minimal designs with one or two colors and lots of empty space look sharp on white film. The thing to watch is handling marks, which show more on large plain areas, so a matte finish or a light texture can help." },
      { q: "Can white mylar bags carry a pattern on the inside?", a: "Inside printing is possible but adds a step and cost, and the inside is only seen once the bag is opened. On a white bag with a barrier layer, the inside is usually silver or clear. If you want a surprise inside, ask about it at quoting so the construction is chosen around it rather than added later." },
    ],
    guide: [
      {
        h: "White mylar bags against the product you pack",
        body: [
          "The white face is the reason people buy these bags, so the main question is how the product inside affects it. A pale powder looks fine behind any white film. A dark herbal blend can make a thin white panel look gray and tired.",
          "Fill a sample before you approve anything, and look at it in the light it will be sold in.",
        ],
        table: {
          head: ["Product", "Effect on the white panel", "Suggested build"],
          rows: [
            ["Pale powders, sugar, flour", "None visible", "Standard white laminate"],
            ["Dark tea or herbal blends", "Panel can look grayer", "Heavier white or metallized layer behind it"],
            ["Supplements in capsules", "Shapes may show as shadows", "Opaque white with metallized backing"],
            ["Bright candy or dried fruit", "Small window can sell it", "White with a clear window"],
          ],
        },
        link: { before: "If you want to understand the layers behind each build, our ", text: "material guide to barrier and laminated films", href: "/resources/packaging-material-guide/", after: " explains what each layer does." },
      },
      {
        h: "Getting print right on white mylar bags",
        body: [
          "White film is forgiving, but it still is not paper. These points make the difference between a bag that matches your box and one that looks slightly off beside it.",
        ],
        list: {
          items: [
            "Send a physical color reference for any brand color that must match",
            "Approve a printed proof on the film itself, not just a screen proof",
            "Choose matte or gloss before color is judged, since each shifts colors differently",
            "Leave an unprinted panel if you stamp or write batch details",
            "Keep fine text away from the side seals and the base gusset fold",
            "Use a pattern or color over large areas if bags will be handled a lot",
          ],
        },
        link: { before: "For more on how inks and coatings behave on different surfaces, see our ", text: "custom packaging printing routes and color management", href: "/custom-printing/", after: " page before you approve a proof." },
      },
      {
        h: "Ordering white mylar bags without surprises",
        body: [
          "Most disappointments with white bags come from opacity and handling, not from print quality. This sequence catches both early.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill a plain white sample with your real product and check it under shop lighting.",
            "Decide the build: standard white, heavier white, or white with a metallized backing.",
            "Choose matte or gloss, then window, zip and tear notch positions.",
            "Build the artwork on the free bag template we supply and post a color reference with it.",
            "Sign the proof off against a physical color reference; production then runs 3 to 5 business days and transit 5 to 7.",
            "Keep bags boxed until filling and fill with clean hands so the white stays clean.",
          ],
        },
      },
    ],
  },

  'white-widow-mylar-bags': {
    asks: [
      { q: "How do white widow mylar bags fit into a range of variety bags?", a: "They are one named variety in a set of mylar bags packed to the same specification. The aim is that every variety shares size, construction and layout, so the range looks like one family on the shelf and only the variety name, color accent and details change. Send us the specification of the existing bags so this one matches them." },
      { q: "Should white widow mylar bags be printed in the same run as the rest of the range?", a: "Where possible, yes. Colors are easiest to hold within one production run, so ordering several varieties together keeps them consistent side by side. If this variety reorders on its own schedule, ask us to keep a color standard on file so later runs are matched to the same formulation rather than by eye." },
      { q: "What should be printed on white widow mylar bags beyond the variety name?", a: "That depends on your product and on the rules where you sell, so confirm the required wording with your own license or regulator before artwork starts. Typical panels include the net weight, a batch or lot code area, your business details and any warnings your license requires. We print exactly what your approved artwork shows." },
      { q: "Do white widow mylar bags need a child-resistant zip?", a: "That is for you to confirm under your own license and the rules where you sell, not something we can decide for you. If your rules require a child-resistant closure, tell us the exact requirement your license names and we will quote bags built to it. If not, a standard press-to-close zip and tear notch is the simpler choice." },
      { q: "How do customers tell white widow mylar bags apart from other varieties?", a: "Give each variety a distinct color accent on a shared layout, and set the variety name large on the front and on the top edge, which is what shows when bags are stacked in a drawer or bin. Keep the accent color in the same position on every bag so staff and customers learn where to look." },
      { q: "Can white widow mylar bags use a different size from the rest of the range?", a: "They can, but it usually works against you. Matching size keeps packing, shelving and shipping cartons consistent across varieties. If this variety is sold in a different quantity, keep the same width and design and vary only the height, so it still lines up with the others on a shelf." },
      { q: "Can a lot number be added to white widow mylar bags after printing?", a: "Yes. Most businesses leave a clear panel on the printed bag and add the lot or batch code on the day with a label, a stamp or a coder. Choose a matte finish on that panel if you stamp, since gloss smears. Printing lot codes into the artwork would mean a new run for every batch." },
      { q: "Matte, gloss or holographic for white widow mylar bags?", a: "Use whatever finish the rest of the range already uses. A single variety in a different finish looks like a mistake on the shelf, not a feature. If you are setting up the range for the first time, pick the finish once for all varieties, and use the color accent rather than the finish to tell them apart." },
      { q: "Can white widow mylar bags be ordered in small numbers for a limited batch?", a: "Yes, the minimum is 100 units on any format, which suits a short or seasonal batch. For small runs, digital printing lets one variety share a run with others without separate plates. The trade-off is a wider color tolerance than plate printing, so compare the first digital bags side by side with your existing stock." },
      { q: "How should white widow mylar bags be stored before filling?", a: "Flat, boxed and away from heat and sunlight, the same as the rest of the range. Store varieties in clearly labeled cartons, because bags with similar layouts are easy to mix up on a busy packing bench. Fill one variety at a time and clear the bench before starting the next, so no bag goes out with the wrong contents." },
    ],
    guide: [
      {
        h: "Keeping white widow mylar bags consistent with the range",
        body: [
          "This bag lives or dies by how well it matches its neighbors. On a shelf or in a display case, a variety that is a shade off or a few millimeters taller stands out at once, and it makes the whole range look less cared for.",
          "The table shows the usual situations and what keeps the set together.",
        ],
        table: {
          head: ["Situation", "Risk", "What to do"],
          rows: [
            ["Launching several varieties at once", "Little, if printed together", "Print all varieties in one run"],
            ["Adding this variety to an existing range", "Color and size mismatch", "Send a bag from the range as the reference"],
            ["Reordering this variety on its own", "Color drift between runs", "Hold a color standard on file"],
            ["Short limited batch", "Wider color tolerance on digital", "Compare first bags side by side with stock"],
          ],
        },
        link: { before: "Reorders are where ranges drift apart, and the ", text: "wholesale order guide on repeat runs", href: "/resources/wholesale-order-guide/", after: " covers how to keep a specification locked between orders." },
      },
      {
        h: "What to confirm before ordering white widow mylar bags",
        body: [
          "Some of these points are packaging decisions and some are compliance questions only you can answer for your own license. Settle both before artwork starts.",
        ],
        list: {
          items: [
            "Required wording and warnings, confirmed against your own license and local rules",
            "Whether your rules require a child-resistant closure, and the exact standard named",
            "Size, finish and layout matched to the rest of the range",
            "The variety color accent and where it sits on the front and top edge",
            "A clear panel for lot or batch codes added on the day",
            "Whether this variety is printed with others or reordered alone",
          ],
        },
      },
      {
        h: "Ordering white widow mylar bags as part of a range",
        body: [
          "Treat the order as part of the range plan rather than a one-off bag. That keeps reorders simple and the shelf consistent.",
        ],
        list: {
          ordered: true,
          items: [
            "Send an existing bag from the range, or the range specification if this is the first order.",
            "Confirm wording and closure requirements under your own license before any design work.",
            "Lay out the variety on our free dieline template using the shared range layout.",
            "Approve the proof next to proofs or bags of the other varieties, not on its own.",
            "Bags go into production once the proof is approved, taking 3 to 5 business days, and arrive 5 to 7 business days after dispatch.",
            "Ask us to hold the color standard so the next run matches this one.",
          ],
        },
        link: { before: "If you are deciding how to print a range with many short runs, the ", text: "guide to digital versus offset packaging printing", href: "/blog/digital-printing-vs-offset-printing-for-packaging/", after: " explains how each handles color consistency and quantity." },
      },
    ],
  },

  'customized-sugar-cone-sleeves': {
    asks: [
      { q: "How do I measure a sugar cone for customized sugar cone sleeves?", a: "Measure the diameter at the rim, the length from rim to tip, and the point where you want the sleeve to stop. A sugar cone tapers more steeply than a cake cone, so the angle matters as much as the size. The easiest way is to send us a few of your actual cones, since brands and even batches vary." },
      { q: "How far up the cone should customized sugar cone sleeves reach?", a: "A sleeve usually covers the lower part of the cone and ends well below the rim so the customer can still bite the top without paper in the way. A taller sleeve catches more drips and gives more print area but has to be torn down as the cone is eaten. Hold a cone and decide where a hand naturally grips it." },
      { q: "Do customized sugar cone sleeves need a lining against drips?", a: "Yes, for ice cream. Melt runs down the cone and soaks into plain board, which softens and stains the print. A poly or wax lining on the inside keeps the board dry. If you serve in a hot climate or at outdoor events, where melting is fast, ask for a full lining rather than a light coating." },
      { q: "Can customized sugar cone sleeves be fitted before the ice cream goes in?", a: "Yes, and most shops do it that way: a stack of cones already sleeved sits next to the cabinet so staff only scoop. Sleeves should be loose enough to slide on easily but snug once seated. Some shops sleeve cones the night before, which works as long as the cones are stored dry so they do not soften." },
      { q: "Will customized sugar cone sleeves fit waffle cones too?", a: "Usually not well. Waffle cones are wider at the rim and often taper differently, so a sleeve cut for a sugar cone sits too low or gapes. If you sell both, order a sleeve for each cone shape, sharing the same design. That is easy to do in one order, with a count for each shape." },
      { q: "Where should the logo go on customized sugar cone sleeves?", a: "At the wide end, near the top edge of the sleeve. The printable band narrows sharply toward the tip, so anything placed low gets squeezed or hidden in the hand. Put the logo or brand name across the widest part and use the lower area for color or a simple pattern that still looks fine when distorted." },
      { q: "How do customized sugar cone sleeves hold together, glued or folded?", a: "They come either pre-glued into a cone shape, ready to drop a cone into, or flat with a tab or glue strip that staff close by hand. Pre-glued sleeves are quicker at a busy counter. Flat sleeves take less storage space and suit smaller shops or occasional events. Tell us how your counter works and we will advise." },
      { q: "Do customized sugar cone sleeves grip on the textured surface of the cone?", a: "The ridges of a sugar cone actually help the sleeve hold, as long as the taper matches. Where the angle is wrong, the sleeve rides on the ridges and slips down. That is why we ask for the actual cone: the fit comes from the angle first, and the texture only helps once the angle is right." },
      { q: "Can customized sugar cone sleeves carry a different design for each flavor or season?", a: "Yes. Several designs can share one run if the shape is the same, so a shop can rotate designs for different flavors, events or times of year. Keep the shape identical and send each design as a separate file with a quantity. A shared brand band at the top keeps the set looking consistent." },
      { q: "How should customized sugar cone sleeves be stored in the shop?", a: "Dry and away from the freezer cabinet's condensation. Sleeves stacked next to a cold, damp cabinet can pick up moisture and soften before use. Keep the main stock in a closed box in a dry back room, and bring out a short stack at a time, so the sleeves at the counter are always fresh and crisp." },
    ],
    guide: [
      {
        h: "Customized sugar cone sleeves for different kinds of service",
        body: [
          "The same cone can be served at a busy seaside kiosk, a quiet gelato counter and a catering stand at a wedding. Each changes what the sleeve has to do: speed, drip control or presentation.",
          "Pick the build from how and where the cones are eaten.",
        ],
        table: {
          head: ["Service", "Main need", "Sleeve build"],
          rows: [
            ["Busy kiosk or beach stand", "Speed and drip control", "Pre-glued, fully lined, short sleeve"],
            ["Gelato or dessert shop counter", "Clean look in the hand", "Pre-glued, lined, logo at the wide end"],
            ["Events and catering", "Presentation and storage space", "Flat sleeves closed on site, lined"],
            ["Kids menus and parties", "Easy grip for small hands", "Taller sleeve with a fun printed band"],
          ],
        },
        link: { before: "For parties and events that want a pattern rather than a logo, look at ", text: "polka dot ice cream cone sleeves", href: "/polka-designs-ice-cream-cone-sleeves/", after: " as a decorative pattern you can still adapt to your colors." },
      },
      {
        h: "Customized sugar cone sleeve specification",
        body: [
          "Use this list as your brief. Every point here changes either the dieline or the build of the sleeve.",
        ],
        list: {
          items: [
            "A few of your actual sugar cones, or the cone brand and product name",
            "How far up the cone the sleeve should reach",
            "Poly or wax lining, and how hot the serving area gets",
            "Pre-glued or flat with a closing tab",
            "Logo and key text placed in the wide band at the top",
            "Number of designs and a quantity for each",
            "Any second cone shape, such as waffle cones, that needs its own sleeve",
          ],
        },
      },
      {
        h: "From cone to finished sleeve, step by step",
        body: [
          "Most of the work is getting the taper right. Once that is settled, design and production are quick.",
        ],
        list: {
          ordered: true,
          items: [
            "Send us sample cones and tell us where the sleeve should stop.",
            "We cut a dieline to your cone's taper; test a plain sample on a cone before any design work.",
            "Place the artwork on the free dieline template, keeping key elements at the wide end.",
            "Approve the proof, checking how the design reads once wrapped, not just flat.",
            "After approval the sleeves take 3 to 5 business days to make and 5 to 7 business days to ship, so order before your busy months start.",
            "Store the stock dry, and bring a short stack to the counter at a time.",
          ],
        },
        link: { before: "A plain test sleeve is the step most shops skip, and the ", text: "packaging sampling guide for food service", href: "/resources/packaging-sampling-guide/", after: " explains why it is worth doing on a real cone." },
      },
    ],
  },

  'glassine-sleeves': {
    asks: [
      { q: "What are glassine sleeves used for most often?", a: "Cookies, biscotti, small pastries and chocolates in bakeries and cafes, and in stationery for cards, stamps, photos and prints. The translucent paper lets the item show softly through, and the smooth surface resists grease from butter-rich bakes. They suit light, single items handed over the counter or tucked into a box, rather than heavy contents." },
      { q: "Are glassine sleeves greaseproof enough for buttery cookies?", a: "Glassine is grease-resistant, which handles butter cookies, shortbread and chocolate well for a day or two. Very oily items, or items packed while still warm, can eventually mark the paper. If you pack fried or very rich goods, test a sleeve with the real product over the time it will sit before being eaten." },
      { q: "Do glassine sleeves tear easily?", a: "Yes, compared with board or film, glassine has little tear strength, especially once creased or if moisture gets to it. That is fine for single use, where the sleeve is opened once. For items handled several times, such as a gift insert or a reusable photo sleeve, ask for a reinforced seam or a heavier glassine." },
      { q: "Can I print a logo on glassine sleeves?", a: "Yes. Print shows through slightly from the reverse, which can look intentional, like a soft watermark, or can make text harder to read on the back. Keep the design simple: a logo and one or two colors work best on a translucent surface. Fine detail and large solid areas look patchier on glassine than on coated paper." },
      { q: "Will glassine sleeves cockle in a humid kitchen?", a: "They can. Glassine reacts to moisture, and in a humid kitchen or near a steamy oven it can ripple or curl. Store sleeves in a closed box away from heat and steam, and only take out what you need for the day. Do not pack items that are still warm, since the steam softens the paper from inside." },
      { q: "Glassine sleeves or clear film bags for cookies?", a: "Glassine gives a soft, all-paper look that many bakeries prefer for counter sales. Clear film shows the product sharply and keeps cookies fresh longer because it is a stronger moisture barrier. For cookies eaten the same day, glassine is lovely. For cookies sold over several days, a sealed film bag protects better." },
      { q: "Can glassine sleeves be sealed with a sticker?", a: "Yes, a small sticker across the opening is the most common closure. Glassine is smooth and slightly slick, so choose a sticker with a good permanent adhesive and press it firmly. A paper sticker looks most natural on glassine. Avoid a very aggressive adhesive, because it can tear the sleeve when the customer opens it." },
      { q: "Are glassine sleeves suitable for photos and art prints?", a: "Glassine is widely used for storing prints and stamps because it is smooth and does not stick to the surface. For long-term archival storage, ask whether the specific grade is acid-free and suitable for the material you are storing, and confirm that with your own conservation advice. For gifts and retail sale, the standard grade is usually fine." },
      { q: "What size glassine sleeves should I order?", a: "Measure the item and add a little room on each side, plus a fold or flap if you want to close it. Glassine has little structure of its own, so an oversized sleeve looks crumpled. Small formats are the norm. If you sell several sizes of item, order a sleeve for each rather than one size that fits loosely." },
      { q: "Do glassine sleeves need a window?", a: "Usually not, because the paper itself is translucent and shows the shape and color of what is inside. A cut window weakens an already delicate sleeve. If you want a clear view of the item, clear film sleeves do that job better. Glassine is chosen precisely for its soft, frosted look." },
    ],
    guide: [
      {
        h: "When glassine sleeves are the right choice",
        body: [
          "Glassine is chosen for its look as much as its function, and its weakness is strength. It works beautifully for some items and lets you down with others. Match the use before you design anything.",
        ],
        table: {
          head: ["Item", "Fit with glassine", "Note"],
          rows: [
            ["Butter cookies and shortbread", "Good for same day sale", "Pack cool, seal with a paper sticker"],
            ["Chocolates and small treats", "Good", "Soft look suits gifting"],
            ["Greeting cards and art prints", "Good", "Smooth surface protects the print face"],
            ["Stamps and small collectibles", "Good", "Confirm grade for long-term storage"],
            ["Heavy or warm pastries", "Poor", "Use a board box or a lined bag instead"],
          ],
        },
        link: { before: "If the item is too heavy or warm for glassine, our ", text: "custom printed cookie boxes", href: "/cookie-boxes/", after: " give the structure and protection glassine cannot." },
      },
      {
        h: "Glassine sleeve checklist",
        body: [
          "A few decisions settle most glassine sleeve orders. Run through them with the actual item in your hand.",
        ],
        list: {
          items: [
            "Item size, with a small allowance and a flap if it closes",
            "Single use or handled several times, which decides on a reinforced seam",
            "A simple one or two color design that reads through translucent paper",
            "How the sleeve is closed: sticker, fold or left open",
            "Storage away from steam and humidity",
            "A grade suited to your item if you need long-term storage",
          ],
        },
      },
      {
        h: "Ordering glassine sleeves",
        body: [
          "Glassine is quick to produce and simple to specify, but it rewards testing because the paper behaves differently from board.",
        ],
        list: {
          ordered: true,
          items: [
            "Measure each item and decide the closure.",
            "Ask for plain samples and test them with your real product for the time it sits before sale.",
            "Use the free sleeve template to place a simple design suited to translucent paper.",
            "Approve the proof, checking how print reads from the back.",
            "Glassine runs are produced in 3 to 5 business days from approval and spend 5 to 7 business days in transit.",
            "Store sleeves in a closed box away from steam, and take out a day's supply at a time.",
          ],
        },
        link: { before: "If you are still choosing between glassine and other formats, the article on ", text: "choosing retail packaging for a new product", href: "/blog/how-to-choose-retail-packaging-for-a-new-product/", after: " walks through the decision from the product outward." },
      },
    ],
  },

  'polka-designs-ice-cream-cone-sleeves': {
    asks: [
      { q: "What dot size works best on polka designs ice cream cone sleeves?", a: "Medium dots read best on a cone. Very small dots blur into a tint at arm's length, and very large dots get cut awkwardly at the taper and the seam. Lay out the pattern on the real dieline so you can see how dots behave toward the narrow end, and adjust the size before approving the proof." },
      { q: "Can polka designs ice cream cone sleeves come in several color ways in one order?", a: "Yes. The same dot pattern in a few color ways, for example pink, mint and blue, can share one run if the sleeve shape stays the same. That is popular for parties and events where a mix of colors looks festive. Send each color way as its own file with the quantity you want of each." },
      { q: "How does the seam affect polka designs ice cream cone sleeves?", a: "Where the sleeve overlaps and is glued, dots can be cut in half or doubled up. Designing on the actual dieline lets us line the pattern up so the overlap falls between dots, or so dots continue across the seam. It is a small detail, but customers notice a half dot at eye level." },
      { q: "Can I add a logo to polka designs ice cream cone sleeves?", a: "Yes. A small logo or shop name in a plain band at the wide end works well, with the dots running below it. Avoid placing the logo over the dots, where it gets hard to read. Some shops keep a pattern-only sleeve for events and a version with the logo for the counter, both in the same order." },
      { q: "Do polka designs ice cream cone sleeves suit children's parties?", a: "They are one of the most popular choices for parties, because the pattern looks cheerful without needing any branding. Pick colors that match the party theme, and consider a slightly taller sleeve so small hands have more to hold. A poly lining is still worth having, since children eat slowly and cones drip." },
      { q: "Will the dots on polka designs ice cream cone sleeves hide drips and smudges?", a: "Better than a plain ground. A busy pattern breaks up the eye, so a small melt mark or a thumbprint is much less obvious than on a single solid color. That is a practical reason to choose a pattern at events where cones are carried around and handled for longer." },
      { q: "Can polka designs ice cream cone sleeves fit sugar cones and cake cones?", a: "Each cone shape needs its own sleeve, because the taper is different. A sleeve sized for a cake cone sits loose on a sugar cone. If you serve both, order the same polka design on two sleeve shapes and keep them in separate boxes so staff do not mix them up at the counter." },
      { q: "How many colors should polka designs ice cream cone sleeves use?", a: "Two colors are classic: dots on a background. Three or four colors, with dots in several shades, look more playful but need careful matching. Keep the background light if you want the dots to stand out, or use a dark background with light dots for a bolder look. Ask for a printed sample if color matters." },
      { q: "Can polka designs ice cream cone sleeves be shipped flat to save space?", a: "Yes, flat sleeves with a tab or glue strip take much less room than pre-glued cones, which matters for mobile vendors and event caterers with little storage. Staff close each sleeve on site. Pre-glued sleeves are quicker to use at a busy counter, so choose by where you have more room: storage or time." },
      { q: "What lining do polka designs ice cream cone sleeves have?", a: "A poly lining on the inside of the board, the same as plain cone sleeves. The pattern is purely on the outside and does not change the structure. The lining keeps melt from soaking through to the print, so the dots stay crisp even when the cone drips." },
    ],
    guide: [
      {
        h: "Polka designs ice cream cone sleeves for different occasions",
        body: [
          "A dotted sleeve is chosen for mood rather than brand recognition, so the occasion decides the colors, the dot size and whether a logo belongs on it.",
        ],
        table: {
          head: ["Occasion", "Pattern choice", "Practical note"],
          rows: [
            ["Children's birthday party", "Bright dots, two or three color ways", "Taller sleeve, full lining"],
            ["Wedding or baby shower", "Soft pastels, single color way", "Match colors to the theme"],
            ["Ice cream truck or kiosk", "Bold dots with a small logo band", "Pre-glued for speed"],
            ["Pop-up or market event", "Shop colors as dots", "Flat sleeves to save storage space"],
          ],
        },
        link: { before: "If a branded sleeve suits your counter better than a pattern, compare these with ", text: "customized sugar cone sleeves with your logo", href: "/customized-sugar-cone-sleeves/", after: " for a sharper taper and a branded look." },
      },
      {
        h: "Polka design checklist before you approve",
        body: [
          "Patterns go wrong on cone sleeves in ways that are easy to miss on a flat screen. Check each of these on the proof.",
        ],
        list: {
          items: [
            "Dot size that reads at arm's length but is not cut badly at the taper",
            "Pattern laid out on the real dieline, not a rectangle",
            "Seam overlap lined up so it falls between dots",
            "Logo, if any, in a plain band at the wide end",
            "Color ways and a quantity for each",
            "Cone shape confirmed, with a separate sleeve for each shape you serve",
          ],
        },
      },
      {
        h: "Ordering polka designs ice cream cone sleeves",
        body: [
          "The pattern makes the artwork step more important than on a plain sleeve, so give it the most attention.",
        ],
        list: {
          ordered: true,
          items: [
            "Send sample cones, or the cone brand and product name.",
            "Choose dot size, colors and whether a logo band is included.",
            "Lay the pattern out on our free dieline template, checking the taper and the seam.",
            "Approve the proof, looking at the wrapped preview as well as the flat layout.",
            "Leave time before the event: 3 to 5 business days to produce after approval, plus 5 to 7 business days in transit.",
            "Store sleeves dry and away from freezer condensation until the event.",
          ],
        },
        link: { before: "Patterns need clean vector files to print crisply, so check the ", text: "packaging file requirements for print-ready artwork", href: "/resources/packaging-file-requirements/", after: " before sending your design." },
      },
    ],
  },
}
