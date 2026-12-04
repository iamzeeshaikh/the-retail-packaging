import type { DepthMap } from './index'

export const depthU: DepthMap = {
  'poly-mailers-with-tear-strip': {
    asks: [
      { q: "Can poly mailers with tear strip be reused for a customer return?", a: "They can, if the bag is specified with two adhesive strips rather than one. The first seals the parcel on the way out. The customer pulls the tear strip to open it, then uses the second strip to close the same bag around the return. One bag doing both trips cuts the number of bags you buy and saves your customer hunting for packaging. Tell us it is a return design when you ask for a quote, so the flap length and strip positions are planned for two closures." },
      { q: "Which edge should the tear strip run along on poly mailers with tear strip?", a: "In most cases the short edge at the flap end. A strip along a long edge has more length exposed to belts and chutes, and the pull tab is easier to snag. The short edge also tends to be where a person naturally grabs a bag to open it. If your packing line or your product shape argues for a different edge, send a sketch and we will look at it." },
      { q: "How does the customer find the tear strip on poly mailers with tear strip?", a: "Usually by a printed arrow or a short line such as pull to open next to a notch or tab where the strip starts. Without a visible start point people reach for scissors, which defeats the point and risks cutting the contents. Keep that cue inside the print area but away from the strip line itself, so the arrow is still readable after the bag is opened." },
      { q: "Do poly mailers with tear strip open cleanly on thicker film?", a: "They open well when the strip and film are matched. Heavier film needs a stronger pull, and a strip that is too light for the gauge can snap partway along, leaving a half opened bag. That is why we would rather know the gauge and the contents weight together. A plain sample is the quickest way to feel the pull before you commit to the run." },
      { q: "Will packing staff accidentally trigger the strip on poly mailers with tear strip?", a: "It happens when the pull tab sits loose or is printed in a way that invites tugging. A tab that lies flat and tucked against the seam is rarely caught during packing. Train packers to load from the open end and seal without handling the strip end, and keep stacked bags flat rather than bundled with rubber bands that grip the tab." },
      { q: "Are poly mailers with tear strip tamper evident?", a: "Partly. Once the strip is pulled the bag cannot be closed back to its original state, so an opened parcel is obvious. That is useful for returns desks and for customers who want to know nobody opened the bag. It is not the same as a security seal with a void pattern, so if your product needs formal tamper evidence, tell us and we will discuss a different closure." },
      { q: "What products should not go in poly mailers with tear strip?", a: "Anything with sharp corners or rigid edges near the opening, such as boxed electronics or hardware, because a hard corner can start a tear along the strip line under pressure. Fragile items also need more than film. The format is at its best with folded clothing, textiles, soft accessories and other goods that bend with the bag rather than push against it." },
      { q: "Do returns teams actually work faster with poly mailers with tear strip?", a: "Where staff open a high count of parcels a shift, removing the knife step helps in two ways: it is quicker to start each parcel, and nobody slices a garment by accident. The gain is smaller for a team opening a handful of parcels a day. Ask yourself how many bags your receivers open per hour before deciding the strip is worth specifying." },
      { q: "Can the second seal on poly mailers with tear strip be a different adhesive?", a: "The return strip is normally the same permanent self-seal adhesive as the outbound one, protected by its own release liner until the customer needs it. What changes is where it sits: below the tear line, so it is still attached after the bag is opened. If you need a peel and reseal closure for repeated opening, mention it, because that is a different build." },
      { q: "Should I print returns instructions on poly mailers with tear strip?", a: "If you run a return program, yes. A short line on the face telling the customer to keep the bag, peel the second strip and reuse it saves a lot of support emails. Keep it brief, put it on the face the customer sees after opening, and leave room for the carrier label so the instruction is not covered on the return trip." },
    ],
    guide: [
      {
        h: "When a tear strip earns its place, and when it does not",
        body: [
          "A tear strip is a convenience feature, and convenience costs a little interior space and a little extra care in specification. It pays off where somebody opens a lot of parcels or where the bag goes back and forth. For a one-way shipment to a customer who opens one parcel a month, a plain self-seal bag may be the better buy.",
          "Run your own situation against the rows below before deciding.",
        ],
        table: {
          head: ["Your situation", "Tear strip worth it?", "Why"],
          rows: [
            ["Apparel brand with an active returns policy", "Yes, with a second seal", "The same bag goes out and comes back, so the customer never needs to find packaging"],
            ["Wholesale supply to shops opening cartons of bags", "Yes", "Store staff open many parcels at once and a knife near stock causes damage"],
            ["Subscription of soft goods opened once a month", "Optional", "Nice to have, but the opening speed matters less to a single recipient"],
            ["Boxed or hard edged products", "No", "Rigid corners can stress the strip line in transit; a box or padded format suits better"],
            ["Heavy bulk textiles near the gauge limit", "Sample first", "The pull force rises with film weight and should be felt before ordering"],
          ],
        },
        link: { before: "If a single seal is all you need, our ", text: "standard custom poly mailers", href: "/custom-poly-mailers/", after: " cover the same soft goods without the strip." },
      },
      {
        h: "Laying out artwork around the strip",
        body: [
          "The strip divides the bag into two zones: the part that stays with the customer and the part that tears away. Anything you want them to keep reading, such as your logo, a returns line or a care note, belongs below the tear line. The strip zone itself should carry nothing more than a clear start cue.",
        ],
        list: {
          items: [
            "Leave a clear band along the strip line with no type or images across it",
            "Place a pull to open arrow beside the tab, outside that band",
            "Put the logo and any returns instructions on the body below the strip",
            "Keep the carrier label area clear of print that a scanner could confuse",
            "Avoid dark solid fills right at the tear, where a ragged edge shows most",
          ],
        },
        link: { before: "Before you export, our walkthrough on ", text: "preparing artwork for custom packaging", href: "/blog/how-to-prepare-artwork-for-custom-packaging/", after: " covers bleed, safety margins and the file settings prepress checks." },
      },
      {
        h: "Specifying a tear strip bag for a returns program",
        body: [
          "A two way bag needs a few more decisions than a one way one. Work through them in this order and the dieline we send will already reflect the return trip.",
        ],
        list: {
          ordered: true,
          items: [
            "Measure the largest folded item you ship and the largest you expect back, since returns are often refolded loosely",
            "Decide whether you want one seal or two, and say so on the quote request",
            "Confirm the strip edge, usually the short flap end, and where the pull tab should start",
            "Mark on the dieline where the outbound label and the return label will each sit",
            "Order a plain sample, open it the way a customer would, then reseal it and check it holds",
          ],
        },
      },
    ],
  },
  'rigid-mailers': {
    asks: [
      { q: "How much space should I leave around a print in rigid mailers?", a: "Only a few millimeters on each side. Enough to slide the print in without catching a corner on the opening, not so much that it can shift. A print that slides inside the mailer hits the edges every time the parcel is turned, and the corners take the damage. If the print travels in a sleeve or with a backing card, measure the sleeve, not the bare sheet." },
      { q: "Should artwork go into rigid mailers in a plastic sleeve?", a: "For photographs and fine art prints, usually yes. A clear sleeve keeps fingerprints and moisture off the surface and stops the print rubbing against board fibers. It also adds a little thickness, so tell us you are using one. Certificates and documents can go in bare if they are not precious, though a sleeve still helps if the mailer could get damp on a doorstep." },
      { q: "Can rigid mailers hold more than one print at a time?", a: "Yes, as long as the stack is measured as a stack. Several prints add depth, and the mailer has to be built to that depth or the flap will not close flat. Interleave each print with tissue or a sleeve so the surfaces do not rub. Past a certain thickness the total weight starts to matter, so tell us the maximum count you would ever send in one parcel." },
      { q: "Are rigid mailers better than a mailing tube for posters?", a: "For anything up to roughly A2, a flat rigid mailer is usually the better choice because the print arrives flat and ready to frame. Rolled prints take time to relax and some papers keep a curl. Beyond that size, a flat mailer becomes awkward to handle and easy to bend across its middle, and a tube becomes the practical option." },
      { q: "Do rigid mailers fit through a mail slot?", a: "Small ones often do, but rigidity works against you here: a stiff mailer cannot flex around the slot edge, and a carrier may force it. If your recipients are mostly homes with narrow slots, check the slot size you are designing for and keep the mailer thin. Larger formats will be left at the door or handed over, so plan for that instead." },
      { q: "What closure works best on rigid mailers?", a: "A self-seal flap with a peel strip is the quickest for packing and needs no tape. A tuck flap suits mailers that may be opened for inspection and closed again, such as a certificate that a customs officer might check. Whatever the closure, it should not add a bulky ridge that a print can press against inside." },
      { q: "Why do photographers order rigid mailers with a printed back panel?", a: "Because the back of the mailer is often the first thing the client sees when it is pulled out of a stack of post. A name or logo there tells them which parcel holds their prints before they open it. A short return address panel also helps if a parcel cannot be delivered and needs to come back flat and intact." },
      { q: "How do I stop rigid mailers bending in a sorting machine?", a: "Make the stiffness run along the longest side, keep the contents from sliding so they add to the stiffness rather than shifting, and print a clear do not bend instruction on the face. That printed line needs only one color and is one of the cheapest ways to change how a parcel is handled by people along the route." },
      { q: "Can I ship framed pieces in rigid mailers?", a: "No. A frame adds weight, glass and depth that a flat mailer is not built for. Rigid mailers are made for flat unframed items such as prints, photographs, certificates and documents. A framed piece needs a box with corner protection and some form of insert, so ask us for that format instead of stretching a mailer to fit." },
      { q: "Are rigid mailers easy for recipients to open without damaging the print?", a: "They should be, and the opening is worth thinking about. A tear tab or a clearly marked open end means nobody slides a knife into the mailer next to the print. Ask us about a pull tab along the opening edge if your prints are valuable, because a careless blade causes damage that the mailer itself was built to prevent." },
    ],
    guide: [
      {
        h: "Matching the mailer to what goes inside",
        body: [
          "Rigid mailers cover a wide range of flat goods, and the right build depends on what is at stake if the item gets creased. A diploma that costs time to reissue, a signed print that cannot be replaced, and a set of product photographs for a catalog all deserve different levels of care.",
        ],
        table: {
          head: ["Contents", "Typical size range", "What to specify"],
          rows: [
            ["Fine art and limited edition prints", "8x10 up to A2", "Clear sleeve inside, tight fit, do not bend print on both faces"],
            ["Photography orders for clients", "4x6 up to 11x14", "Room for an interleaved stack, branded back panel"],
            ["Certificates and diplomas", "Letter or A4 size", "Tuck or self-seal flap, return address panel"],
            ["Calendars and flat printed goods", "Letter up to tabloid", "Depth for the binding, stiffness along the long edge"],
            ["Legal or signed original documents", "Letter or legal size", "Snug fit and an opening tab to avoid a blade near the paper"],
          ],
        },
        link: { before: "For bulk paperwork that only needs to stay neat rather than perfectly flat, compare our ", text: "cardboard document mailers for office paperwork", href: "/cardboard-document-mailers/", after: " before choosing." },
      },
      {
        h: "A packing routine that keeps prints flat",
        body: [
          "Most bent prints are damaged at the bench, not in the truck. A rushed packer slides a print in at an angle, catches a corner, and seals the mailer with the damage already done. A simple routine at the packing table prevents most of it.",
          "Write these steps down for whoever packs your orders, especially seasonal staff.",
        ],
        list: {
          ordered: true,
          items: [
            "Lay the mailer flat on a clean, dry surface before opening the flap",
            "Sleeve or interleave each print and square the stack against a straight edge",
            "Slide the stack in parallel to the long edge without lifting a corner",
            "Press the flap down from the center outward so no air pocket bows the face",
            "Apply the shipping label away from the do not bend message so both stay visible",
          ],
        },
      },
      {
        h: "Checks before you approve a run",
        body: [
          "A rigid mailer is only as good as its weakest axis, and that is easy to miss on a flat proof. Before you sign off, get a plain sample in your hand and test it the way a carrier will treat it.",
        ],
        list: {
          items: [
            "Hold the sample by one short end and see whether the long side sags",
            "Load your largest print and confirm it cannot slide when the mailer is shaken",
            "Check the flap closes flat without pressing a ridge into the contents",
            "Confirm the do not bend line is readable from a distance",
            "Make sure the label area does not cover any of your printed instructions",
          ],
        },
        link: { before: "Our ", text: "guide to plain and printed samples", href: "/resources/packaging-sampling-guide/", after: " explains what each type of sample can and cannot tell you." },
      },
    ],
  },
  'side-loading-tab-lock-mailers': {
    asks: [
      { q: "What kinds of products suit side loading tab lock mailers best?", a: "Long, flat items that are awkward to push in through a narrow end: catalogs, apparel folded into a flat pack, planners, wall art on board and boxed sets of flat goods. If your product is close to square, an end loading or top opening mailer is usually simpler. The side load shines when the item is much longer than it is wide." },
      { q: "How many locking tabs do side loading tab lock mailers need?", a: "It depends on the length of the loading edge, but more than one. A short mailer might use two locks set near each end, while a long one may need a third in the middle. The aim is that no stretch of the closure is left free to bow open under pressure. We set the number on the dieline once we know your dimensions and the filled weight." },
      { q: "Can side loading tab lock mailers be packed without tape?", a: "Yes, that is the point of the tab locks. The flap folds over the loading edge and the tabs push into their slots, so a packer closes the mailer in one motion. Some operations add a strip of branded tape or a seal label for tamper evidence, but it is not needed to keep the mailer shut if the locks are spaced correctly." },
      { q: "Why does my bench layout matter for side loading tab lock mailers?", a: "Because the mailer opens toward the packer along its long side, so the item slides in sideways off the bench rather than being lifted and dropped in from above. On a long packing table where products arrive left to right, that can be a faster motion. If your packers work standing at a short station, test a sample first to see whether the side load really saves time." },
      { q: "Do side loading tab lock mailers ship flat?", a: "They arrive flat with the folds pre-scored, which saves storage space at your end. A packer folds the mailer into shape, loads the item, then closes the flap with the tabs. Store the flats on a dry shelf, lying down, so the scores do not take a set in the wrong direction before they are folded." },
      { q: "Are side loading tab lock mailers secure enough for retail returns?", a: "The closure holds well in transit, but opening it means pulling tabs out of slots, which can damage them. If you want the customer to reuse the mailer for a return, ask about a tear strip on the opposite edge, so the customer opens one way and the original locks stay intact for closing the return." },
      { q: "Can side loading tab lock mailers carry heavier items?", a: "Up to a point. Every extra pound pushes harder on the loading edge, and that edge is longer than on an end loading design. For a heavier product we would add locking points, consider F-flute for a crisper fold or a thicker board for strength, and confirm on a filled sample. Send us the filled weight with the quote request rather than just the product size." },
      { q: "Which face of side loading tab lock mailers should carry the logo?", a: "The large face opposite the loading edge. It has no slots, folds or tabs cutting across it, so artwork reads cleanly there. The face with the flap is broken up by the lock slots and gets handled during closing, which scuffs print. Keep small details like a web address or care text away from the slot positions." },
      { q: "Can I add an insert to side loading tab lock mailers?", a: "Yes. A simple board insert or a wrap around tray can slide in alongside the product so it does not drift toward the open edge. That matters because the side opening is where the contents would push first. If the insert and product load together as one unit, packing stays a single motion and the closure carries less strain." },
      { q: "How do side loading tab lock mailers compare with a standard mailer box?", a: "A standard mailer box opens from the top, like a lid, and suits presentation and unboxing. A side loading mailer is flatter and faster for long, thin items, but it is less of a reveal when opened. Choose the side load when packing speed and a slim profile matter more than the moment the customer lifts the lid." },
    ],
    guide: [
      {
        h: "Placing the locks along a long closure",
        body: [
          "The loading edge is the weak point of this format, simply because it is long. The locks are what hold it together, and their spacing should be decided by the length of the edge and the weight pressing against it, not by habit.",
          "The table below shows how we usually think about lock placement. It is a starting point; a filled sample settles the detail.",
        ],
        table: {
          head: ["Loading edge and load", "Lock layout we would start with", "What a weak layout looks like"],
          rows: [
            ["Short edge, light flat item", "Two locks set near each end", "One central tab, corners lift open"],
            ["Long edge, light item", "Three locks spread evenly", "Ends gape where the board bows"],
            ["Long edge, heavier item", "Three or more locks plus a stiffer board", "Tabs pull out of their slots in transit"],
            ["Items that slide toward the opening", "Locks plus an internal tray or insert", "Product pushes the flap from inside"],
          ],
        },
      },
      {
        h: "Is side loading right for your packing table?",
        body: [
          "Side loading is chosen for speed, so it is worth checking that it really is faster for your team. The answer depends on the product shape and how the bench is laid out more than on the mailer itself.",
        ],
        list: {
          items: [
            "Your product is clearly longer than it is wide",
            "Items arrive at the bench lying flat, not standing upright",
            "Packers can slide the item off the table edge into the open mailer",
            "You want to close without tape or glue",
            "A slim profile matters for postage or storage",
            "Opening by the customer is a practical step, not a presentation moment",
          ],
        },
        link: { before: "If unboxing matters more than packing speed, a top opening ", text: "printed mailer box with a lid", href: "/mailer-boxes/", after: " may suit the product better." },
      },
      {
        h: "From measurement to approved dieline",
        body: [
          "Getting a side loading mailer right comes down to a few measurements and one honest test. Follow these steps and the dieline will already account for the long closure.",
        ],
        list: {
          ordered: true,
          items: [
            "Measure the product's length, width and thickness, and note which side it will slide in on",
            "Weigh the item as it will ship, including any insert or literature",
            "Send both with the quote request and ask for the lock count to be shown on the dieline",
            "Place your main artwork on the large face opposite the loading edge",
            "Order a plain sample, fill it, close it, and press along the loading edge to check for gaping",
            "Approve the proof only once the closure holds at both ends",
          ],
        },
        link: { before: "Our ", text: "dieline and artwork setup guide", href: "/resources/dieline-and-artwork-guide/", after: " shows how to work on the template we send." },
      },
    ],
  },
  'vinyl-mailers': {
    asks: [
      { q: "When are vinyl mailers worth choosing over ordinary poly bags?", a: "When the envelope itself takes a beating: parcels left outdoors on porches, items with corners that would puncture thin film, mail that travels through several handoffs, or goods where a scuffed outer looks bad for your brand. If your parcels go door to door quickly and the contents are soft, standard poly does the job and is easier to recycle. Vinyl should be a reason, not a default." },
      { q: "How should I store vinyl mailers before use?", a: "Flat, in their cartons, away from heat. Vinyl is stiffer than poly and a fold sets in permanently, so a bundle squeezed into a drawer or rolled up will keep that crease right through your print. Keep cartons lying down rather than on end, and avoid storing them near a radiator or in a hot van, where the film can soften and take marks." },
      { q: "Can vinyl mailers be folded around smaller items?", a: "Not well. Because the crease will not relax, a vinyl mailer folded around a small item stays folded and looks used. Order them sized to the item instead, which is how we make them anyway: to your product rather than to a standard size ladder. If you ship several product sizes, two or three mailer sizes beat one oversized bag folded down." },
      { q: "Do vinyl mailers protect against rain?", a: "The film itself sheds water far better than paper and resists tearing when wet. The weak points are the seams and the closure, so a parcel left in a puddle can still let water in at the flap. If weather exposure is your main worry, ask for a generous flap overlap and keep the contents in a bag of their own inside." },
      { q: "Are vinyl mailers recyclable like poly mailers?", a: "Generally less so. Vinyl is accepted in far fewer recycling streams than polyethylene, which is why we treat it as a deliberate choice. If a recycling message matters to your customers, a heavier gauge poly may give you enough toughness while keeping a cleaner end of life story. Do not print a recycling claim on vinyl without checking what your customers can actually do with it." },
      { q: "Why do vinyl mailers keep print looking sharp longer?", a: "The surface is harder than poly film, so it resists scuffing as parcels rub against each other in sacks and on conveyors. Fine lines and small type hold better, and solid colors stay even. That makes vinyl a fair choice when the mailer itself is part of the product presentation, such as for a premium accessory brand." },
      { q: "Do vinyl mailers feel different to the customer?", a: "Yes. They are noticeably heavier and stiffer in the hand, and they do not crumple the way thin poly does. Some brands like that because it feels substantial. Others find it feels too much like a document wallet. Order a plain sample and hand it to someone who has never seen your packaging; their first reaction tells you a lot." },
      { q: "What products ship well in vinyl mailers?", a: "Flat or slim items that need a tougher outer: printed media, catalogs, swatch books, flat accessories, sealed documents and goods with edges that would push through thin film. Soft bulky clothing is usually better in poly, because it is cheaper and folds to the shape. Breakable goods still need a box and inner protection, whatever the film." },
      { q: "Can vinyl mailers be printed on both faces?", a: "Yes. Many brands put the logo on the front and a short message or social handle on the back. Because vinyl is less likely to scuff, back panel print survives the trip better than it does on thin poly. Leave the label area on the front clear so the carrier label does not cover your artwork." },
      { q: "What closure do vinyl mailers use?", a: "Usually a self-seal adhesive strip under a peel liner, so packing stays quick. The adhesive has to bond well to the stiffer film, which is one reason we would sample before a large run. If customers need to open and close the mailer more than once, tell us, because a reusable closure is a different specification from a single permanent seal." },
    ],
    guide: [
      {
        h: "Vinyl, poly or something stiffer",
        body: [
          "Vinyl sits between thin poly and a board mailer. It is tougher than poly and lighter than board, but it is not the answer for everything. Pick it when a specific problem calls for it, and be honest with yourself about whether that problem exists.",
        ],
        table: {
          head: ["The problem you have", "Vinyl mailers", "Better alternative"],
          rows: [
            ["Parcels torn open by sharp product edges", "Good fit, more tear resistant", "A board mailer if the edges are very hard"],
            ["Outer looks scuffed on arrival", "Good fit, print holds up", "None needed"],
            ["Parcels left outside in wet weather", "Helps, seal the contents too", "A sealed inner bag inside any outer"],
            ["Strong recycling message on the pack", "Weak choice", "Heavier gauge poly"],
            ["Item must arrive perfectly flat", "Not enough on its own", "A rigid board mailer"],
          ],
        },
        link: { before: "If you sell records specifically, we make ", text: "mailers sized for seven inch singles", href: "/7-inch-vinyl-mailers/", after: " with the corner protection those need." },
      },
      {
        h: "Handling vinyl mailers at the packing bench",
        body: [
          "Vinyl behaves differently from the thin poly most packers are used to. A few habits keep the creases out and the print looking new.",
          "Most of these cost nothing; they just need to be part of the routine from the first day.",
        ],
        list: {
          items: [
            "Take mailers from the carton one at a time, never in a folded bundle",
            "Insert the item along the long side so the film is not forced to bend",
            "Smooth the flap from the middle outward before pressing the seal",
            "Do not wrap rubber bands around stacks of filled mailers",
            "Keep cartons of empties off the floor and away from heaters or sunny windows",
          ],
        },
      },
      {
        h: "Steps to specify a vinyl mailer",
        body: [
          "Since vinyl mailers are made to the item, the specification starts with the product, then the conditions it ships in.",
        ],
        list: {
          ordered: true,
          items: [
            "Measure the item flat and decide how much clearance it needs without folding the film",
            "Write down why you want vinyl: tear resistance, weather, print durability or feel",
            "Choose whether you print one face or both, and where the carrier label goes",
            "Ask for a plain sample and leave it creased overnight to see how it recovers",
            "Approve the printed proof, then plan flat storage for the delivered cartons",
          ],
        },
        link: { before: "Before you settle on vinyl, our ", text: "sustainable packaging claims guide", href: "/resources/sustainable-packaging-guide/", after: " explains what you can and cannot honestly say about the material." },
      },
    ],
  },
  'white-tab-locking-literature-mailers': {
    asks: [
      { q: "What do companies usually send in white tab locking literature mailers?", a: "Sales kits, product catalogs, price books, sample swatch cards, welcome packs for new clients or members, event programs and annual reports. In short, printed material that represents the business and should look as good on arrival as it did leaving the print shop. The white outer suits these because it reads as clean and corporate rather than as a shipping carton." },
      { q: "How tight should the lock be on white tab locking literature mailers?", a: "Tight enough that the mailer stays shut if it is dropped flap side down, loose enough that a person can free the tab with a finger. If someone has to rip the board to get in, the lock is over-built for paper contents. That balance is set by the shape of the tab and slot in the die, which is why we suggest opening a sample yourself before approving." },
      { q: "Will white tab locking literature mailers show dirt in transit?", a: "White shows more scuffing than kraft, especially on the bottom face that slides along conveyors. A matte or gloss lamination on the printed face helps it wipe clean and resist marks. Unlaminated white top board is fine for most mail but can pick up gray scuff lines. If the mailer is a presentation piece, lamination is worth considering." },
      { q: "Can white tab locking literature mailers hold a binder?", a: "Yes, as long as the depth is built for the binder's spine rather than for loose sheets. A ring binder is thicker at the spine than at the opening edge, so measure the widest point with the rings closed. Tell us it is a binder, because the extra weight sits along one side and affects how the tab lock should be placed." },
      { q: "Do white tab locking literature mailers need any tape at all?", a: "No. The integrated tab lock closes the mailer without tape, which is quicker at the packing table and keeps the white outer free of tape marks. Some businesses still add a small printed seal sticker over the lock for a finished look or to show the mailer has not been opened, but that is a choice rather than a need." },
      { q: "Are white tab locking literature mailers suitable for mailing to offices?", a: "They are well suited. Office mailrooms often handle stacks of incoming post, and a stiff corrugated mailer keeps literature flat in that pile. The white face is easy to read a name and department on, which helps internal delivery. Make sure the recipient label area is large enough for a company name, a person and a floor or department line." },
      { q: "Can the inside of white tab locking literature mailers be printed?", a: "Yes, with an interior flood print or a simple message printed on the inner face of the lid. That inside surface is the first thing someone sees after releasing the tab, so a short welcome line or a contact detail there gets read. Keep inside print away from the slot area, where the tab rubs each time the mailer is opened." },
      { q: "How do white tab locking literature mailers compare with padded envelopes?", a: "A padded envelope is lighter and cheaper to post but lets literature bend and the corners crush. A tab locking corrugated mailer keeps catalogs and reports flat and arrives looking crisp. For a single folded leaflet, an envelope is fine. For a bound catalog or a sales kit that should feel considered, the mailer is the better choice." },
      { q: "Will literature slide around inside white tab locking literature mailers?", a: "Only if the mailer is sized loosely. Since the footprint is set to your literature, there should be little room to move. If you ship several different documents in one mailer, size it to the largest and consider a simple card insert or a belly band to keep the set together as one block." },
      { q: "Can I ship small samples with literature in white tab locking literature mailers?", a: "Flat samples, such as fabric swatches, laminate chips or sample cards, travel well alongside a brochure. Bulky or heavy samples change the job: they press against the literature and can dent it. If you need both, tell us, and we can add a small retained pocket or recommend a mailer with an insert instead." },
    ],
    guide: [
      {
        h: "What goes inside, and how deep the mailer should be",
        body: [
          "Literature mailers look simple, but the depth decides whether contents arrive crisp or bowed. The footprint follows the paper size; the depth follows what is in the stack. The tab lock also adds a small amount to the internal depth, which we allow for.",
        ],
        table: {
          head: ["Contents", "Footprint to measure", "Depth to allow"],
          rows: [
            ["Single catalog or report", "Trimmed page size", "Spine thickness plus a little clearance"],
            ["Sales kit with folder and inserts", "Folder size when closed", "Full folder thickness with all pages in"],
            ["Ring binder", "Binder cover size", "Spine width with rings closed"],
            ["Brochure with flat swatch cards", "Larger of the two items", "Combined stack, measured pressed flat"],
            ["Welcome pack for members", "Largest printed piece", "Everything stacked, including any card or badge"],
          ],
        },
      },
      {
        h: "Keeping the white outer clean and the print intact",
        body: [
          "The white board is the reason most buyers choose this mailer, so it is worth protecting. Two things spoil it most often: scuffing in transit and ink worn away around the closure as the tab is pulled out.",
        ],
        list: {
          items: [
            "Keep artwork clear of the tab and lock slot by a comfortable margin",
            "Consider matte lamination on the main face if mailers travel far",
            "Use light background colors with care, since white board shows marks through them",
            "Put the recipient label on a plain area so it is never stuck over print",
            "Store flats in cartons to avoid dust lines along the folds",
          ],
        },
        link: { before: "Our ", text: "guide to laminations and coatings", href: "/resources/packaging-finishes-guide/", after: " compares the finishes that help a white face hold up." },
      },
      {
        h: "Specifying a literature mailer for a mail drop",
        body: [
          "When literature goes out in volume, a few decisions at the start save trouble at the packing table and at the recipient's desk.",
        ],
        list: {
          ordered: true,
          items: [
            "Collect a finished copy of every piece that will go in, not a draft",
            "Stack them as they will be packed and measure the footprint and depth together",
            "Decide whether the outer is plain white or printed, and whether the inside carries a message",
            "Ask for a plain sample and test both the close and the open by hand",
            "Check the label area fits your longest recipient address before approving the proof",
          ],
        },
        link: { before: "For literature that does not need a locking closure, look at our ", text: "plain white literature mailers", href: "/white-literature-mailers/", after: " as a simpler option." },
      },
    ],
  },
  '4-inserts-carrier-boxes': {
    asks: [
      { q: "Can 4 inserts carrier boxes hold hot coffee cups?", a: "They can, but cups and bottles need different cells. A cup tapers, so the cell should grip it partway up rather than at the base, and the carrier should leave the lids clear so nothing presses on them. Hot drinks also soften board over time if they spill. For a café carrying cups across the street, a well fitted cell matters more than a heavy board grade." },
      { q: "What is a sensible use for 4 inserts carrier boxes in retail?", a: "Tasting sets and small gift packs: four craft sodas, four cold brew bottles, four jars of sauce or preserves, four small candles in jars. Four is a comfortable number to carry in one hand and makes a neat gift without the weight of a six pack. The 2 by 2 layout also sits square on a shelf, which makes it easy to stack and face." },
      { q: "Should 4 inserts carrier boxes have a handle or be carried from below?", a: "If people will carry it any distance, a handle. If it goes into a shopping bag or a shipping carton right away, you may not need one, and dropping the handle removes the weakest point of the design. When there is a handle, its attachment to the body needs reinforcing for the filled weight, so tell us what four filled items weigh together." },
      { q: "Can 4 inserts carrier boxes take mixed items, like two bottles and two jars?", a: "Yes, if each cell is sized for what sits in it. The catch is that cells sized for the widest item leave the narrower ones loose. For a fixed mixed set we can make cells of different sizes; for sets that change, aim for items of similar diameter so one cell size fits all four." },
      { q: "How do I keep glass from knocking together in 4 inserts carrier boxes?", a: "Make sure the dividers rise high enough to keep the bottles apart at their widest point, which is often the shoulder, not the base. Low dividers leave the tops free to clink together as the carrier swings. For fragile or tall glass, ask about full height dividers that run nearly to the top of the carrier." },
      { q: "Do 4 inserts carrier boxes ship flat?", a: "Yes. They arrive flat with pre-scored folds and the divider inserts packed separately or attached, depending on the design. Assembly at your end is a fold and drop step. If your staff assemble a lot of them during a busy service, ask for a sample early so you can check how quickly it goes together before you commit to a design." },
      { q: "Are 4 inserts carrier boxes a good fit for a brewery taproom?", a: "For four cans or bottles taken home from the bar, yes. A taproom carrier is carried a short way, often by hand, and seen by other drinkers on the way out, so it works as a small billboard. Keep the cells snug for the can or bottle you actually pour into, and design the outer faces for people to read at a glance." },
      { q: "Can 4 inserts carrier boxes go in a shipping carton?", a: "Yes, and that is a common use: the carrier keeps four items together and separated, and the shipping carton handles the trip. In that case the carrier does not need to carry its own load by a handle, and you can simplify it. Size the outer carton to the carrier footprint so it cannot slide around inside." },
      { q: "What faces of 4 inserts carrier boxes get seen most?", a: "The long sides while it is carried and the top when it sits on a counter or in a fridge. The base is rarely seen. Put your logo on the sides at eye height of someone walking past, and use the top for the product name or flavors in the set. Leave the handle area plain, because hands rub it." },
      { q: "When should I move from 4 inserts carrier boxes to a six cell carrier?", a: "When your product is commonly sold in sixes or the four pack feels underfilled for the price point. The jump in weight is real, though, and a six cell needs a stronger build, not just a bigger one. If most of your customers carry the pack by hand over a distance, four is easier to live with." },
    ],
    guide: [
      {
        h: "Bottles, cans, cups and jars each need a different cell",
        body: [
          "A four cell carrier looks like one product, but the cell inside changes with what you put in it. A straight can, a shouldered bottle, a tapering cup and a squat jar all sit differently. Get the cell right for your item and the rest of the design follows.",
        ],
        table: {
          head: ["Item in each cell", "Measure at", "Cell detail that matters"],
          rows: [
            ["Glass bottles", "Widest point, often the shoulder", "Dividers tall enough to separate them up high"],
            ["Cans", "Body diameter", "Snug fit so they do not spin and scuff print"],
            ["Takeaway cups with lids", "Diameter partway up the cup", "Grip below the lid and keep lids clear of the top"],
            ["Jars of sauce or preserves", "Lid diameter if wider than body", "Shallow cells with a firm base"],
            ["Small candles in glass", "Glass diameter", "Dividers to stop glass knocking"],
          ],
        },
        link: { before: "Brands selling a full drinks range can compare formats on our ", text: "custom beverage packaging hub", href: "/custom-beverage-packaging/", after: ", which covers boxes, sleeves and carriers." },
      },
      {
        h: "Planning the carry",
        body: [
          "Four items in one hand feels easy until it is a short walk with full glass. Think about where the carrier goes after it leaves your counter, because that decides whether you need a handle and how much the base must take.",
          "A carrier that goes straight into a shopping bag can be simpler than one swung from a hand across a parking lot.",
        ],
        list: {
          items: [
            "Weigh all four filled items together, not one item times four by guesswork",
            "Decide whether the carrier is held by a handle, from below, or packed inside another box",
            "If there is a handle, ask for the attachment area to be reinforced",
            "Check the base holds when the carrier is lifted and set down sharply",
            "Keep fingers clear of glass by sizing the handle cut out generously",
          ],
        },
      },
      {
        h: "Ordering four cell carriers for a new product",
        body: [
          "Most four cell carriers fail in the first week of use, not in the warehouse. These steps move that test to before the run.",
        ],
        list: {
          ordered: true,
          items: [
            "Send one of each item that will go in, filled and sealed as you sell it",
            "Tell us how the carrier is carried and how far",
            "Approve the cell sizes on the dieline before artwork goes on",
            "Fill a plain sample, lift it by the handle, and walk it around for a few minutes",
            "Place your artwork on the sides and top once the structure is proven",
          ],
        },
        link: { before: "If your packs are heavier or sold in sixes, see how our ", text: "six cell carrier boxes are built", href: "/6-inserts-carrier-boxes/", after: " differently for the extra weight." },
      },
    ],
  },
  '6-inserts-carrier-boxes': {
    asks: [
      { q: "Do 6 inserts carrier boxes need a handle at all?", a: "Not always. Six full bottles concentrate a lot of weight on a small handle attachment, and that is where these carriers tear. If shoppers take the pack from a shelf to a cart and then to a car, a handle free design, gripped from underneath or with hand holes in the side walls, is often stronger and simpler. Keep a top handle for packs carried by hand over a distance." },
      { q: "Why do 6 inserts carrier boxes use a doubled base?", a: "Because the base takes the whole load every time the pack is lifted, set down or stacked. A single layer can bow and then split along a fold, dropping bottles. A doubled base spreads the weight and stays flat. It adds a little board, but it is the cheapest insurance against the most expensive failure, a pack of broken glass at checkout." },
      { q: "Can 6 inserts carrier boxes stack on a store shelf?", a: "Handle free designs stack well, which is one more reason to consider them for retail. A pack with a top handle has a raised center that stops a second pack sitting flat on top. If shelf stacking matters, tell us the shelf height and how many high you want to go, and we will design a flat top and a base that can take the pack above." },
      { q: "Which panel of 6 inserts carrier boxes faces the shopper?", a: "Usually a long side, since six packs are faced lengthways on most shelves and in fridges. That is your largest printable area and the one that sells the product, so put the brand, flavor and pack count there. The short ends show when packs are stacked end on in a cooler, so repeat the name there too." },
      { q: "Are 6 inserts carrier boxes suitable for cans as well as bottles?", a: "Yes, but cans are lighter and more uniform, so the build can be lighter than for glass. Cans also benefit from snug cells, since a loose can spins and scuffs its print against the divider. Tell us which you are packing, and if you sell both, whether one carrier must fit both or each gets its own design." },
      { q: "How do 6 inserts carrier boxes cope with a cold, wet fridge?", a: "Condensation softens board, and a softened base is a weak base. For packs that go straight into a cooler, ask about a moisture resistant coating or lamination on the outer, and keep the base doubled. Packs that sit at room temperature until opened need less of this, so say where your product is displayed." },
      { q: "Can I put a gift message panel on 6 inserts carrier boxes?", a: "Yes. A six pack bought as a gift, for example craft sodas or small batch kombucha, can carry a blank panel for a handwritten note or a printed message on the top. Keep it away from where the hand grips the carrier, so the message is not rubbed off before it reaches the recipient." },
      { q: "How should 6 inserts carrier boxes be packed for delivery to stores?", a: "In shipping cases sized to hold a set number of carriers snugly, with the carriers standing upright. Loose carriers sliding in a large case knock together and dent the corners that face shoppers. If you deliver by the pallet, mention it, because the carrier footprint can be set to fit a case pattern efficiently." },
      { q: "What breaks most often on 6 inserts carrier boxes in real use?", a: "The handle tears out where it meets the body, or the base gives way when the pack is lifted quickly. Both happen because the carrier was designed by cell count, not by filled weight. A carrier that looks fine empty on your desk tells you very little; fill it with six real bottles and lift it repeatedly before you approve it." },
      { q: "Can 6 inserts carrier boxes hold bottles of different heights?", a: "They can, but the dividers must be tall enough for the tallest bottle's widest point, and the shorter bottles will sit lower. For a mixed tasting six, decide whether the visual of uneven tops is acceptable or whether you would rather have all six bottles the same height. Mixed heights also change where a top handle can go." },
    ],
    guide: [
      {
        h: "Handle, hand holes or no handle",
        body: [
          "The biggest choice on a six cell carrier is how it is lifted. A top handle is familiar but puts the whole load on one small area. Hand holes in the walls spread it out. A handle free tray relies on the shopper lifting from below. Each suits a different route from shelf to home.",
          "Choose by the journey, not by what other brands on the shelf use.",
        ],
        table: {
          head: ["Carry style", "Where it works", "Trade off"],
          rows: [
            ["Center top handle", "Takeaway, farmers markets, short walks", "Needs a strong attachment and blocks stacking"],
            ["Hand holes in the side walls", "Supermarket shelf to cart", "Uses some printable area on the sides"],
            ["Handle free tray with sleeve", "Heavy glass and cooler displays", "Shopper must lift from below"],
            ["Carrier inside a shipping case", "Online orders and store deliveries", "Handle is optional because the case carries the load"],
          ],
        },
      },
      {
        h: "What to check when the load goes up",
        body: [
          "Six filled bottles is a real weight, and the structure must be specified for it. These are the points we look at on every six cell design, and the ones you should check on your sample.",
        ],
        list: {
          items: [
            "Base doubled, with no fold line running across the full width",
            "Handle attachment reinforced or replaced by hand holes",
            "Dividers tall enough to separate bottles at the shoulder",
            "Board grade chosen for the filled weight, not the empty size",
            "Outer coated if the pack lives in a fridge or cooler",
            "Flat top if packs must stack on the shelf",
          ],
        },
        link: { before: "To understand how flute and board grade change strength, read our ", text: "packaging material and flute guide", href: "/resources/packaging-material-guide/", after: " before choosing a build." },
      },
      {
        h: "Taking a six pack from sample to shelf",
        body: [
          "A six cell carrier is often the unit a store orders and displays, so it has to work for the shopper, the stocker and the delivery driver. Walk it through each of their hands before the run.",
        ],
        list: {
          ordered: true,
          items: [
            "Weigh six filled bottles or cans and send that weight with the dimensions",
            "Choose a carry style based on how the pack leaves the store",
            "Ask for a dieline showing the base construction and any hand holes",
            "Fill a plain sample, lift it ten times fast, then leave it in a fridge overnight and lift it again",
            "Check the shelf facing panel from a few steps back before approving artwork",
            "Confirm how many carriers fit in your shipping case",
          ],
        },
        link: { before: "For lighter sets of four, our ", text: "four cell carrier boxes for smaller packs", href: "/4-inserts-carrier-boxes/", after: " use a simpler build." },
      },
    ],
  },
  'booklet-boxes-with-inserts': {
    asks: [
      { q: "Where does the booklet sit in booklet boxes with inserts?", a: "In its own retained position, either a shallow channel beside the product cavity or under a tab in the lid or base. It should never lie loose on top of the product, where it slides, curls and creases. The best spot depends on whether you want the booklet seen first when the box opens or found after the product is lifted out." },
      { q: "Should the booklet go on top or underneath in booklet boxes with inserts?", a: "On top if the customer must read it before using the product, such as safety or setup instructions. Underneath if it is a warranty card or a reference guide they keep for later. A booklet under the tray stays flat and protected. A booklet on top, held by a tab, gets read. Decide what you want the customer to do first." },
      { q: "Can the insert itself replace the booklet in booklet boxes with inserts?", a: "Sometimes. If the instructions are short, printing them directly on the tray face or the inside of the lid removes a separate piece of print. Customers see them the moment the box opens. That works for a few steps and a diagram. Anything longer, or anything that must be kept, such as regulatory information, still belongs in a booklet." },
      { q: "What booklet sizes fit booklet boxes with inserts?", a: "Any size, since the box is built around your booklet and product, but measure the booklet as finished: trimmed, folded or bound. Saddle stitched booklets are thicker at the spine than at the edge, and a folded leaflet springs open slightly. Send a finished copy rather than the print file dimensions if you can." },
      { q: "Can booklet boxes with inserts hold a USB drive or card alongside the booklet?", a: "Yes. A small slot or cavity for a USB drive, a key card or a gift card can sit next to the booklet channel. Small items like these go missing if they are loose, so give each its own retained spot. Tell us the exact item, since a card slot and a drive cavity are cut very differently." },
      { q: "Are booklet boxes with inserts suitable for regulated products?", a: "They are often chosen for that reason. When documentation must ship with the item, such as instructions for use or safety information, a retained booklet slot means it cannot be left out or lost in packing. We do not advise on what your regulations require, so check the documentation rules for your product separately." },
      { q: "How do I stop the booklet curling in booklet boxes with inserts?", a: "Hold it flat across its full face, not just at one edge. A booklet held by a single tab at one corner will curl away from it in humid weather. A channel that supports the whole booklet, or a lid that presses lightly on top of it, keeps it flat. Uncoated paper curls more readily than coated stock." },
      { q: "Can I use booklet boxes with inserts for a product launch kit?", a: "Yes, they suit launch and press kits well. A typical kit has the product, a booklet telling its story, and sometimes a card or sample. Each gets a place in the tray, so the kit opens in a planned order. That order is part of the presentation, so think about what the recipient should see first, second and third." },
      { q: "What material works for the tray in booklet boxes with inserts?", a: "Board trays in chipboard or E-flute are the usual choice, since the contents are often light and the tray is seen. Chipboard gives a cleaner printed surface; E-flute adds cushioning for a heavier product. Foam is an option when the product itself is fragile, with the booklet in a separate board channel or under the foam." },
      { q: "Will customers lose the booklet from booklet boxes with inserts?", a: "Less often if they have a reason to put it back. A box that stores the product and booklet together after opening, with the booklet returning to its slot, tends to keep both together for longer. Making the slot obvious with a printed label such as instructions here also helps the booklet go back where it belongs." },
    ],
    guide: [
      {
        h: "Choosing where the booklet goes",
        body: [
          "The booklet position decides the opening experience. Put it where it supports what the customer needs to do with the product, and where it stays flat until they need it.",
        ],
        table: {
          head: ["Booklet position", "Best for", "Watch out for"],
          rows: [
            ["Under a tab inside the lid", "Setup instructions read before use", "Booklet must be thin and held across its face"],
            ["Channel beside the product", "Kits where both are seen at once", "Wider box footprint"],
            ["Beneath the product tray", "Warranty cards and reference guides", "Customers may miss it without a printed cue"],
            ["Printed onto the tray itself", "Short instructions with a diagram", "Only works if no separate document is required"],
          ],
        },
      },
      {
        h: "Information to have ready before you ask for a quote",
        body: [
          "Booklet boxes have more parts than a single product box, so the quote moves faster when each part is already measured and decided.",
          "Gather these before you get in touch.",
        ],
        list: {
          items: [
            "A finished, trimmed copy of the booklet, or its exact size and page count",
            "The product's dimensions at its widest points",
            "Any small items like cards or drives that need their own slot",
            "Whether the booklet should be seen first or found later",
            "Whether the tray or lid will carry printed instructions",
          ],
        },
        link: { before: "If the printed material is the main item and needs binding into a cover, our ", text: "folders with stitched inserts", href: "/folder-with-stitched-inserts/", after: " may be a better fit than a box." },
      },
      {
        h: "Approving a booklet box in the right order",
        body: [
          "Because two printed pieces must fit together, the booklet and the box should be finalized in sequence, not separately.",
        ],
        list: {
          ordered: true,
          items: [
            "Finalize the booklet size and page count before the box is designed",
            "Ask for a dieline showing the product cavity and the booklet channel together",
            "Fit a printed booklet into a plain sample to check it sits flat and lifts out easily",
            "Set your box artwork, keeping any printed cue next to the booklet slot",
            "Approve the box proof only after the booklet is printed or locked in size",
          ],
        },
        link: { before: "Our ", text: "packaging file requirements checklist", href: "/resources/packaging-file-requirements/", after: " lists the formats and settings prepress needs for the box artwork." },
      },
    ],
  },
  'bottle-product-inserts': {
    asks: [
      { q: "Do bottle product inserts need a pad under the bottles?", a: "For glass, a pad on the carton floor is a good idea. Dividers stop bottles hitting each other sideways, but a drop onto the base sends the shock straight up through the bottle. A flat board or corrugated pad under the grid softens that and also keeps bottles from resting on the carton seams. A matching pad on top helps when cartons are stacked." },
      { q: "Can bottle product inserts hold bottles upside down or on their side?", a: "They can be designed that way, but upright is usual and safest for closures. Some wine shippers lay bottles flat so the cork stays wet, which needs a cradle shaped insert rather than vertical cells. Tell us the orientation you need and why. Upside down storage puts the closure under load, so we would only suggest it if the cap is known to seal well." },
      { q: "How many bottles can bottle product inserts separate in one carton?", a: "Whatever your carton holds, laid out in a grid. Common patterns are 2 by 2, 2 by 3 and 3 by 4, but the grid follows your product and the outer box. The bigger the grid, the more the total weight matters for the outer carton, so give us the filled weight per bottle as well as the count." },
      { q: "What happens if bottle product inserts are too short?", a: "The bottles stay apart at the base but touch higher up, usually at the shoulder where they are widest. Glass hitting glass there is the classic breakage. A divider that ends below the shoulder looks fine when you peer into the carton from above and still fails in transit. Make the divider tall enough to reach past the widest point." },
      { q: "Can bottle product inserts work for cosmetic and fragrance bottles?", a: "Yes. Smaller bottles need finer cells and often shorter dividers, but the rule about the widest point still applies. Fragrance bottles with decorative caps can be wider at the cap than the body, so measure the cap too. For a shelf ready presentation box rather than a shipping carton, a fitted printed insert is usually a better choice than plain dividers." },
      { q: "Do bottle product inserts protect labels from scuffing?", a: "They help, because bottles cannot rub against each other. They can still rub against the divider walls if the cell is loose, which marks paper labels. A cell sized close to the bottle, with board that is not rough on the face, keeps labels in better condition. Very glossy or soft touch labels may still show marks; test with your real bottle." },
      { q: "Are bottle product inserts printed?", a: "Usually not. They sit inside the outer carton and are never seen in normal use, so print adds cost for no benefit. The exception is a subscription or gift shipment where the customer opens the carton and sees the grid first; there, a simple color or a one line message on the top edges can make the opening look more finished." },
      { q: "How do bottle product inserts arrive for assembly?", a: "Usually as flat slotted strips that interlock into a grid, or as a pre-assembled grid that folds flat. Interlocking strips take a little time to build but store compactly. A folding grid opens in one motion. If you pack many cartons a day, ask about the pre-assembled kind and test how quickly your staff can drop it in." },
      { q: "Can bottle product inserts be reused?", a: "Corrugated dividers survive a few trips if they stay dry and are not crushed, so some businesses reuse them for returns or for wholesale deliveries that come back empty. Once a divider has been soaked by a spill or bent at a slot, replace it, because it will not hold bottles apart properly again." },
      { q: "What do I send so you can size bottle product inserts?", a: "Ideally one real bottle, filled and capped. Failing that, the diameter at the base, the diameter at the shoulder, the cap diameter, and the overall height. Include the outer carton's internal dimensions if you already have the carton. Photos of the bottle from the side help us see where it is widest." },
    ],
    guide: [
      {
        h: "Measure the bottle where it is widest",
        body: [
          "Most bottle breakage in shipping comes from bottles touching each other, and most of that happens because the dividers were sized at the base. Bottles widen at the shoulder, flare at a decorative cap, or swell at the label panel. The cell has to clear that point and the divider has to rise above it.",
          "Here is where different bottle types are usually widest.",
        ],
        table: {
          head: ["Bottle type", "Usually widest at", "Divider height to aim for"],
          rows: [
            ["Wine and spirits", "Shoulder or body", "Above the shoulder line"],
            ["Olive oil and vinegar", "Body, sometimes square", "Most of the body height"],
            ["Craft beer and soda", "Body just below the neck", "Above the label panel"],
            ["Fragrance", "Decorative cap or shoulder", "To the base of the cap"],
            ["Supplement and cosmetic bottles", "Cap or pump head", "Past the widest point of the closure"],
          ],
        },
      },
      {
        h: "Packing glass in a divided carton",
        body: [
          "A good divider still needs a sensible packing routine. Most damage that gets past a well sized grid comes from how the carton is filled and closed.",
        ],
        list: {
          ordered: true,
          items: [
            "Lay a pad on the carton floor before setting the grid in place",
            "Drop the grid in fully open so every cell is square",
            "Lower each bottle straight down, never sliding it in at an angle",
            "Add a top pad so the flaps press on board, not on caps",
            "Seal the carton and mark the top face so it travels upright",
          ],
        },
        link: { before: "For a printed presentation pack rather than a shipping grid, look at our ", text: "perfume boxes with fitted inserts", href: "/custom-perfume-boxes-with-inserts/", after: " instead." },
      },
      {
        h: "A quick check on your first delivery",
        body: [
          "Before filling a whole run, test a few cartons with real bottles. These checks take minutes.",
        ],
        list: {
          items: [
            "Bottles cannot touch at the shoulder when the carton is tilted",
            "Caps sit below the top of the carton with room for a top pad",
            "Labels do not rub hard against the divider walls",
            "The grid fills the carton with no gap at the edges",
            "Nothing rattles when the closed carton is shaken gently",
          ],
        },
        link: { before: "Our article on ", text: "how packaging inserts protect products", href: "/blog/how-packaging-inserts-protect-and-present-products/", after: " compares board, foam and molded pulp and covers getting cavity tolerance right." },
      },
    ],
  },
  'candy-boxes-with-inserts': {
    asks: [
      { q: "How snug should each cavity be in candy boxes with inserts?", a: "Snug enough that a piece stays put when the box is tipped, loose enough that a packer can drop it in without pushing. That window is narrow, and it shifts with the candy: a firm caramel tolerates a tighter fit than a soft fondant. We would always cut a sample tray and fill it with your real pieces before setting the final cavity size." },
      { q: "Do wrapped sweets need different cavities in candy boxes with inserts?", a: "Yes. A twist wrapped toffee has ends that stick out past the candy, and a foil wrapped piece is slightly larger and less regular than the bare sweet. Measure a wrapped piece, including the twist ends, and decide whether the ends should lie flat in the cavity or stand up. That decides both the cavity shape and how the box looks open." },
      { q: "Can candy boxes with inserts hold gummies or sticky sweets?", a: "They can, but sticky pieces bond to board and to each other. Individual cavities keep pieces apart, which helps, and a liner or a coated tray surface stops them gripping the board. Sugar coated gummies are easier than glossy ones. If your candy is tacky, tell us so we can suggest a tray surface that releases cleanly." },
      { q: "How do I show flavors in candy boxes with inserts?", a: "A printed key on the inside of the lid matched to cavity positions, or small flavor names printed beside each cavity on the tray. The tray print is easier to follow since it sits right next to the piece. It does lock the layout, so every box must be filled in the same order. Packers need a filling guide for that." },
      { q: "What piece counts work well in candy boxes with inserts?", a: "Counts that make a tidy grid: 4, 6, 9, 12, 16, 20 or 24, laid out as squares or rectangles. Odd counts can still work as a single row or a shaped layout, but they waste tray area. Pick the count that suits your gifting price point, then let the grid set the box footprint rather than starting from a box size." },
      { q: "Can hard candies rattle in candy boxes with inserts?", a: "They can if the cavity is deeper than the piece, which lets it bounce and chip its edges. Match the cavity depth to the piece height so the lid sits just above it. For very hard, glassy candies, a slightly softer tray material or a thin pad under the lid quiets them and reduces chipping." },
      { q: "Should candy boxes with inserts use board or a vac-formed tray?", a: "Board trays look natural, print well and suit wrapped or firm candies. Vac-formed trays hold shaped or soft pieces more closely and wipe clean, but they are a plastic part. If you want a fully paper based pack, ask for a die-cut board tray and accept a slightly less precise fit. For irregular shapes, vac-forming holds them better." },
      { q: "Can unwrapped candy touch the tray in candy boxes with inserts?", a: "Only if the tray material is suitable for direct food contact. Ask for a food contact suitable board or film and keep paperwork from your own records showing what you asked for. Many confectioners avoid the question by using individual paper cups or wrappers inside each cavity, which also makes the box look more finished." },
      { q: "How do I speed up filling candy boxes with inserts by hand?", a: "Fill one flavor at a time across all open trays rather than one box at a time. Mark the tray with a faint position number or a filling guide on the bench. Cavities with a slight taper at the top guide pieces in faster. If the pace is still slow, the cavity may be too tight; a sample run will show that." },
      { q: "What is different about candy boxes with inserts sold as gifts?", a: "The box is often opened in front of the person who bought it or the person receiving it, so the arrangement matters as much as the candy. Pieces should all face the same way, wrappers should line up, and nothing should have shifted out of its spot. That is why cavity fit is the most important decision on a gift box." },
    ],
    guide: [
      {
        h: "Tray choices by type of candy",
        body: [
          "Candy is not one thing. A box of hard boiled sweets, a box of soft caramels and a box of sugared jellies each need a different tray. Start from what your candy does when it moves, not from the outer box.",
        ],
        table: {
          head: ["Candy", "Tray that suits it", "Cavity detail"],
          rows: [
            ["Hard boiled sweets", "Die-cut board tray", "Shallow cavity to stop bouncing"],
            ["Wrapped toffees and caramels", "Die-cut board tray", "Room for twist ends or folded wrapper"],
            ["Sugared jellies and gummies", "Coated board or vac-formed tray", "Surface that does not grip"],
            ["Fudge squares", "Board tray with paper cups", "Square cavity matched to the cut size"],
            ["Shaped novelty candy", "Vac-formed tray", "Formed to the outline so it cannot turn"],
          ],
        },
        link: { before: "For loose or weighed candy that does not need a fixed grid, a ", text: "simple printed candy box", href: "/candy-boxes/", after: " may be all you need." },
      },
      {
        h: "Planning a grid that fills quickly",
        body: [
          "The fastest candy boxes to fill are planned around the packer as well as the customer. A good layout makes it obvious where each piece goes and lets pieces drop in without fuss.",
          "Keep these points in mind when you set the layout.",
        ],
        list: {
          items: [
            "Choose a piece count that forms an even grid",
            "Leave a small gap between cavities so wrappers do not overlap",
            "Add a slight taper at the top of each cavity to guide pieces in",
            "Keep flavor print beside the cavity, not inside it where pieces cover it",
            "Make the tray lift out easily if you want customers to see a second layer",
          ],
        },
      },
      {
        h: "Steps to a tray that holds and fills",
        body: [
          "The cavity size decides everything, so the order of work is: real pieces first, trays second, artwork last.",
        ],
        list: {
          ordered: true,
          items: [
            "Send several pieces of each candy, wrapped as you sell them",
            "Agree the grid and piece count, then ask for a sample tray",
            "Fill the sample at normal packing speed and note any piece that sticks or falls out",
            "Tip and shake the filled box, then open it to see if anything moved",
            "Adjust the cavity once if needed, then add flavor print and box artwork",
          ],
        },
        link: { before: "Our ", text: "packaging insert guide on cavity tolerance", href: "/resources/packaging-insert-guide/", after: " goes deeper into how much room a cavity should leave." },
      },
    ],
  },
  'cardboard-box-inserts': {
    asks: [
      { q: "Can cardboard box inserts be made for a box I bought from another supplier?", a: "Yes, that is exactly what they are for. You keep the outer box you already buy and we make only the insert to fit inside it. Send us one of your boxes if you can, because the internal space is smaller than the size printed on the carton, and the real measurement is what the insert has to match." },
      { q: "How do I measure the inside of a box for cardboard box inserts?", a: "Assemble the box as you would for packing, then measure from inside wall to inside wall at the base, not at the open top, which often flares out. Measure the depth from the floor to the underside of the closed flaps. Do this on two or three boxes, since cartons from one batch can vary slightly, and send the smallest figure." },
      { q: "Will cardboard box inserts replace my void fill?", a: "Often, yes. An insert that holds the product in a fixed position stops it moving, which is what void fill was trying to do. Packers stop stuffing paper or air pillows around each item, which makes packing tidier and quicker. Keep some void fill on hand for odd orders that do not fit the insert layout." },
      { q: "Can one design of cardboard box inserts fit several products?", a: "Sometimes. If your products share a footprint and differ only in height, one insert with a cavity for the shared base can work, with the outer box handling the height. If they differ in footprint, you usually need a separate insert for each. A universal insert with an oversized cavity defeats the purpose, since the product moves." },
      { q: "Why are cardboard box inserts usually made from light board?", a: "Because the outer box carries the load in transit. The insert only has to locate the product and keep it from moving, so a light die-cut board does the job without adding weight or cost. If your product is heavy or awkward and the outer box is soft, a heavier corrugated insert may be needed instead." },
      { q: "Should cardboard box inserts be printed?", a: "Usually not, because nobody sees them until the box is opened, and in a shipping carton that moment is not part of the experience. If the box is a presentation piece or a gift, a single flood color or a logo on the insert face makes the opening look finished. Decide based on who opens the box." },
      { q: "What if my supplier changes the outer box used with cardboard box inserts?", a: "Check the new box's internal size before you order more inserts. A small change in board thickness or a different manufacturer can reduce the internal space enough to make the insert tight. Ask us to check a sample of the new box against the insert dieline before the next run." },
      { q: "Can cardboard box inserts hold several items in one box?", a: "Yes, with a cavity for each. That is useful for kits and multi item orders where pieces would otherwise rub together. Map out where each item goes and leave a little board between cavities so items do not touch. Heavier items should sit near the base and the center of the box." },
      { q: "Do cardboard box inserts need to fill the full height of the box?", a: "Not always. A tray insert at the base can hold a product that is stable on its own. A tall or top heavy product benefits from an insert that holds it higher up, or a second piece under the lid pressing down. Decide based on whether the product would tip or slide if the box were turned on its side." },
      { q: "Can cardboard box inserts help a product survive a drop?", a: "They help by stopping movement, since a product that cannot travel inside the box does not build up speed and hit a wall. They are not a cushioning material in the way foam is. For fragile items like glass or electronics, a board insert may need foam pads at the contact points, or a foam insert altogether." },
    ],
    guide: [
      {
        h: "Internal dimensions are the only ones that count",
        body: [
          "Most boxes are sold by external size. The board takes up space on every wall, so the internal space is smaller in every direction. An insert cut to the external size will not go in, and an insert cut to a guess at the internal size may rattle. That is why we ask for a physical box when we can get one.",
          "Here is where the most common misfits come from.",
        ],
        table: {
          head: ["What was measured", "What goes wrong", "How to avoid it"],
          rows: [
            ["Size printed on the carton", "Insert is too big to go in", "Measure inside an assembled box"],
            ["Inside at the open top", "Insert is loose at the base where walls are closer", "Measure at the floor"],
            ["One box from a mixed batch", "Some boxes are tighter than others", "Measure two or three and take the smallest"],
            ["Depth to the top of the walls", "Lid flaps press on the insert", "Measure to the underside of the closed flaps"],
          ],
        },
        link: { before: "Our ", text: "custom packaging size guide", href: "/resources/custom-packaging-size-guide/", after: " shows how to measure a product and how much clearance to allow." },
      },
      {
        h: "Is a board insert enough for your product?",
        body: [
          "Light board works for most retrofits, but not for all. Run through these points; if several apply, you may need something heavier.",
        ],
        list: {
          items: [
            "The product is heavy for the size of the outer box",
            "The outer box itself is thin or flexible",
            "The product has fragile parts that would break from a sharp knock",
            "The product is top heavy and could tip inside the box",
            "Orders are often thrown or stacked under heavy cartons in transit",
          ],
        },
        link: { before: "If any of these apply, compare ", text: "corrugated inserts for heavier items", href: "/corrugated-packaging-inserts/", after: " before settling on light board." },
      },
      {
        h: "Retrofitting an insert into your current box",
        body: [
          "The beauty of this approach is that nothing else in your packing setup changes. The steps are short.",
        ],
        list: {
          ordered: true,
          items: [
            "Send us an empty outer box and one of each product it will hold",
            "Tell us how the product should sit: upright, flat, or on its side",
            "Review the insert dieline against your box and the product together",
            "Test a plain sample insert in a packed, closed box and turn it every way",
            "Confirm the outer box specification is stable before ordering in volume",
          ],
        },
      },
    ],
  },
  'chocolate-box-inserts': {
    asks: [
      { q: "How much gap should chocolate box inserts leave under the lid?", a: "A small, deliberate gap above the tallest piece, so the lid never touches a chocolate even when the box is pressed. Measure the tallest piece including any decoration on top, such as a nut, a piped swirl or a transfer sheet pattern. Then check the lid on a filled sample by pressing it gently in the middle." },
      { q: "Do chocolate box inserts work for round-bottomed truffles?", a: "Yes, but the cavity needs a rounded or tapered floor so the truffle sits upright instead of rolling to one side. A flat bottomed cavity lets it tilt, which shows marks on one side and looks careless. Vac-formed trays follow a round shape well; die-cut board can use a small cradle or a paper cup to hold it." },
      { q: "Should chocolates sit in paper cups inside chocolate box inserts?", a: "Many chocolatiers use them. A cup stops the chocolate touching the tray, adds a frame that looks finished, and makes lifting a piece out easy. It also adds a little to the cavity size, so size the tray for the cup, not for the bare chocolate. Choose cups first, then let us cut cavities to fit them." },
      { q: "What color works best for chocolate box inserts?", a: "Dark brown, gold, black and deep reds are the usual choices because chocolate looks rich against them. Plain white can make milk chocolate look pale and shows any cocoa dust. A colored or printed tray costs a little more than plain but changes the first impression a lot, and this tray is the first thing the customer sees." },
      { q: "Can chocolate box inserts hold two layers of chocolates?", a: "Yes, with a tray for each layer and a separator between them. The lower tray needs enough depth that the upper tray rests on its walls, not on the chocolates below. Give the upper tray a lift tab so it comes out without fingers pressing on the bottom layer, and put the flavor guide on the inside of the lid." },
      { q: "Do chocolate box inserts protect against warm weather?", a: "No tray protects chocolate from heat. A tray holds pieces in place and stops marking, but softened chocolate still deforms and marks against its cavity. In warm months, cool packing and insulated shipping are what protect it. Plan for that separately, and tell customers to store the box somewhere cool." },
      { q: "Are vac-formed chocolate box inserts better than board?", a: "For shaped pieces and pralines, a vac-formed tray holds them closely and looks polished. Board trays feel more natural and suit square or bar shaped pieces, and they keep the box paper based. The choice is partly about your brand: a sleek gloss tray says one thing, a matte board tray says another. Sample both if you are unsure." },
      { q: "Can chocolate box inserts carry a flavor guide?", a: "They can, printed beside each cavity or on a card placed on top of the tray. A printed tray locks the arrangement, which is fine for a fixed selection. If your selection changes often, a separate printed card is easier to update than reprinting the tray. Keep printed text clear of the cavities where chocolate sits." },
      { q: "How should chocolate box inserts handle bars rather than bonbons?", a: "Bars need a long, shallow cavity that stops them sliding end to end, often with a thumb cut at one side to lift them out. A bar marks along its top surface if the lid touches it, so the same headroom rule applies. Several bars side by side need dividers so their edges do not rub." },
      { q: "What do I check on a sample of chocolate box inserts?", a: "Fill it with real chocolates, close the lid, press it gently, then open it under good light. Look for lid marks on top, rub marks on the sides, and any piece that has turned. Repeat after the filled box has been carried around for a while. If tops are marked, the cavity depth or lid gap needs adjusting." },
    ],
    guide: [
      {
        h: "Headroom and cavity, piece by piece",
        body: [
          "A chocolate box tray has two jobs: hold each piece from the sides and below, and keep the lid off it from above. Different chocolates make different demands on each.",
          "Use this as a guide when you send pieces for sizing.",
        ],
        table: {
          head: ["Chocolate type", "Cavity shape", "Watch for on top"],
          rows: [
            ["Round truffles", "Rounded floor or cup", "Cocoa dusting rubbing off onto the lid"],
            ["Molded bonbons", "Formed to the mold shape", "Glossy tops marking from the lid"],
            ["Squares with nut or piped decoration", "Square with a slight taper", "Decoration height above the piece"],
            ["Bars and slabs", "Long, shallow cavity with thumb cut", "Long top surface marking along its length"],
            ["Mixed selection", "Cavities sized to each piece", "The tallest piece setting the lid gap"],
          ],
        },
        link: { before: "Once the tray is set, pair it with ", text: "printed chocolate boxes made to size", href: "/chocolate-boxes/", after: " so lid and tray are built together." },
      },
      {
        h: "Making the tray part of the presentation",
        body: [
          "The tray is in plain view the moment the lid comes off, so treat it as part of the design, not hidden packaging. Small choices here make a selection look premium or plain.",
        ],
        list: {
          items: [
            "Pick a tray color that flatters the chocolate rather than plain white",
            "Keep print to the margins and between cavities, never under a piece",
            "Use paper cups if pieces look small in their cavities",
            "Add a lift tab or ribbon if there is a second layer",
            "Place the flavor guide where it can be read with the tray in the box",
          ],
        },
        link: { before: "Short runs of colored trays are usually printed digitally; our ", text: "comparison of packaging printing methods", href: "/resources/printing-methods-guide/", after: " explains when another method takes over." },
      },
      {
        h: "Specifying the tray for a new selection",
        body: [
          "Chocolate is inspected closely when the box is opened, so the specification has to account for both the fit and the look.",
        ],
        list: {
          ordered: true,
          items: [
            "Finish the selection and send a few of each piece, including the tallest",
            "Choose board or vac-formed tray, and whether pieces sit in paper cups",
            "Set the lid gap based on the tallest decorated piece",
            "Fill a sample, close it, and press the lid to check for contact",
            "Choose the tray color or print, then approve the proof",
          ],
        },
      },
    ],
  },
}
