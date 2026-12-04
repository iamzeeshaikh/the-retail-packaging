import type { DepthMap } from './index'

export const depthO: DepthMap = {
  'pizza-boxes': {
    asks: [
      { q: "Which way should the flutes run in pizza boxes?", a: "Across the span of the lid, front to back, so the corrugations act like a row of small beams and the box resists bowing in the middle. When flutes run the other way the lid folds along them under a little weight. It is a dieline decision, so tell us the largest size you sell and we set the grain on every size to match." },
      { q: "Should pizza boxes have vent holes, and where?", a: "Yes for almost any hot pie that travels more than a few minutes. Small vents near the corners or in the side walls let steam out without cooling the top of the pizza. A vent in the middle of the lid lets heat escape fastest and weakens the panel that sags first, so we keep vents out toward the edges." },
      { q: "Is E-flute or B-flute better for pizza boxes?", a: "E-flute is thinner, prints crisper and suits 10 and 12 inch boxes that carry a single pie. B-flute is thicker and stiffer across a wide lid, which is why most operators move to it at 16 and 18 inch. If your drivers stack four or more boxes in one bag, B-flute on the large sizes is the safer call." },
      { q: "Can one pizza box size hold two pizza sizes?", a: "It can, but the smaller pie slides around on every corner the driver takes and the toppings end up against one wall. One box per pie size is better. If you want fewer box sizes in the store, drop a rarely sold size from the menu rather than putting a 12 inch pie in a 14 inch box." },
      { q: "How tall should the wall be on pizza boxes for deep dish?", a: "Deeper than the shallow 1½ to 2 inch wall that suits thin and hand-tossed pies. Measure the baked pie at its highest point, including any raised crust edge and cheese crown, then add a little headroom so the lid clears it. Send us that height with the pan diameter and we size the wall to it." },
      { q: "Do pizza boxes need a liner or a separate base sheet?", a: "Not always. A grease-resistant inner surface handles most pies. A loose corrugated circle or a paper sheet under the pizza helps with very oily toppings or when you want a cleaner base to slide the pie out onto a plate. It is cheap to add and easy to test with a plain sample." },
      { q: "What printing works best on the lid of pizza boxes?", a: "Flexo printed directly on the liner, in one or two strong colors. It holds up to steam, keeps the board breathing and reads well on kraft or white-top liners. Litho lamination gives a sharper picture but traps moisture against the lid, so we keep it for boxes that carry cold or reheated product, not for fresh bakes." },
      { q: "How should pizza boxes be stored before folding?", a: "Flat, off the floor and away from the oven wall. Board soaks up moisture and heat, and a stack kept beside a deck oven dries out and cracks at the creases, while one kept in a damp store room loses stiffness. Fold a day or a shift ahead at most, not a week ahead." },
      { q: "Why do pizza boxes crack at the corners when folded?", a: "Usually the board is too dry, the crease is too shallow for that flute, or the box is being folded against the grain. Cold, dry winter storage makes it worse. A sample run through your own staff's folding routine shows it early, and a crease adjustment on the dieline usually fixes it." },
      { q: "Can pizza boxes have a side lock so the lid stays shut in the bag?", a: "Yes. A tuck front with locking ears is the common build, and the ears are what keep the lid closed when the box tilts in a delivery bag. Without them the lid can lift on a bump and let heat out. Ask for the locking ear version if your drivers use soft insulated bags." },
    ],
    guide: [
      {
        h: "Matching the build to how your pizzas travel",
        body: [
          "A pizza that leaves the counter in the customer's hands needs a different box from one that rides across town at the bottom of a stack of five. The second box takes the weight of everything above it on its four corners for twenty minutes or more, and that is where most specifications go wrong. Decide the board by the worst trip your pizzas make, not the average one.",
          "Steam is the other half of the job. A thin crust gives off less moisture than a loaded pan pizza, and a box that keeps a thin crust crisp can still leave a deep dish soggy if the vents are too small. Tell us your heaviest and wettest pie, not your bestseller.",
        ],
        table: {
          head: ["How the pizza travels", "What the box needs", "Our usual starting point"],
          rows: [
            ["Collected from the counter, eaten within minutes", "Light stiffness, a clean print surface", "E-flute, flexo print, small corner vents"],
            ["Delivery bag with two or three boxes", "Corners that hold a short stack", "E-flute at small sizes, B-flute at 16 in and up"],
            ["Delivery bag with five or six boxes", "Strong corner posts, flutes across the lid", "B-flute on every size above 12 in"],
            ["Deep dish or heavily topped pies", "Taller wall and larger vents", "B-flute with side wall vents and extra headroom"],
            ["Frozen or take-and-bake pizzas", "Moisture tolerance in a freezer", "White-top corrugated with a coated liner, few or no vents"],
          ],
        },
      },
      {
        h: "What to check on a sample before the full run",
        body: [
          "A plain sample costs little next to a run of boxes that sag in the bag. Bake a real pie, box it, and leave it in a closed delivery bag for the length of your longest route. Then open it the way a customer would.",
          "If you can, put four filled boxes in the bag and check the bottom one. That box tells you more about the board than any figure on a spec sheet, and it is the one your customers will complain about.",
        ],
        list: {
          items: [
            "Lid height above the cheese after the stack has stood for twenty minutes",
            "Condensation on the inside of the lid and how wet the crust base feels",
            "Whether the locking ears hold the lid shut when the bag is tipped",
            "Corner creases after folding by your own staff, not a sample maker",
            "Grease marks on the outside of the base",
            "How the box sits on a car seat or a bike rack box",
          ],
        },
        link: { before: "If the print is the part you are still deciding, our ", text: "guide to flexo, litho and digital printing", href: "/resources/printing-methods-guide/", after: " explains why flexo on the liner is the usual choice for boxes that carry heat." },
      },
      {
        h: "How to order a pizza box range",
        body: [
          "Most shops need three or four sizes, each with the same artwork. Order them as one specification so the board, flute direction and print match across the range. That keeps the brand looking the same from a personal pie to an 18 inch family size.",
        ],
        list: {
          ordered: true,
          items: [
            "List every pie size you sell and the baked height of your tallest pie in each.",
            "Say how many boxes ride in one bag on your busiest night.",
            "Choose kraft or white-top liner, then send lid artwork in one or two spot colors.",
            "Approve the free dieline with vent and locking ear positions marked.",
            "Test a plain sample with a real bake and a full bag before approving the proof.",
            "Order each size with production of 3 to 5 business days after artwork approval.",
          ],
        },
        link: { before: "Many shops ship sides in the same bag, and ", text: "deep sauced wings boxes with glued corners", href: "/wings-boxes/", after: " are worth specifying at the same time so the whole order arrives matched." },
      },
    ],
  },
  'salad-boxes': {
    asks: [
      { q: "Where should the dressing go in salad boxes?", a: "In its own sealed pot, never poured over the leaves at packing time. The pot can sit in a corner of the box or ride on top of the leaves under the lid. If you want it held in one place, a small die-cut collar in the base keeps it upright so it does not slide across the salad when the box tilts." },
      { q: "Why do the bottom leaves wilt in salad boxes?", a: "Water from damp leaves runs down and collects on the base, and the leaves sitting in it go limp first. Spin or drain the greens well before packing, and use a base with a moisture-tolerant coating so the board does not soften. A little airflow through the box helps the leaves stay crisp until lunchtime." },
      { q: "Should salad boxes be fully sealed or slightly vented?", a: "Slightly vented for anything with leaves. A box sealed tight holds in the moisture the greens give off, and that humid air wilts them faster. Small vents or a lid that rests on the box rather than locking shut let a little air move. Grain bowls with no leaves can take a tighter lid." },
      { q: "What size salad boxes do I need for a side and a main?", a: "Roughly 7 by 5 by 2½ inches for a side and 9 by 6 by 3 inches for a main, but build from your own portions. Weigh and pack a real main salad loosely, not pressed down, and measure the height of the fill. The lid has to clear that height or it crushes the top layer." },
      { q: "Do salad boxes need a window?", a: "For a chiller shelf, yes in most cases. Shoppers choose salads on how fresh the leaves look, and a window lets them see the real product. For office delivery where the customer has already ordered, a plain lid with a clear label works fine and gives you more room for branding." },
      { q: "Can salad boxes hold warm toppings like grilled chicken?", a: "They can, if the topping is cooled before packing. A warm topping steams the leaves under it and fogs the window. Cool cooked proteins and grains to fridge temperature first, then add them. If you sell a warm bowl to order, a vented lid and a heavier board handle the heat better." },
      { q: "How do salad boxes stand up to a night in a commercial fridge?", a: "Board picks up moisture in a cold, humid fridge, and an uncoated box can soften at the corners overnight. Ask for a coated inner surface and a board weight that keeps its shape when chilled. Pack a few test boxes, leave them overnight in your own chiller, and check the corners in the morning." },
      { q: "Can salad boxes be stacked in a grab-and-go chiller?", a: "Two or three high is normal if the lid is flat and the walls are stiff enough. Keep heavy salads at the bottom. If shoppers have to lift boxes to see the ones behind, a window on the lid face and a label on the front edge make it easier to choose without unstacking the shelf." },
      { q: "What do customers eat from salad boxes with?", a: "Usually a fork from the counter or one taped to the lid. A box that opens flat or has a wide mouth is easier to eat from at a desk than a deep narrow tub. If the salad is mixed in the box, leave enough headroom for the customer to toss it once the dressing goes in." },
      { q: "How early can I pack salad boxes for a lunch rush?", a: "Most cafes pack in the early morning for a midday sale, which is the window this format is built for. Keep wet ingredients like tomato and cucumber away from the leaves, dressing separate, and the boxes cold from the moment they are filled. Leaves packed the night before rarely look good at noon." },
    ],
    guide: [
      {
        h: "Packing order inside the box",
        body: [
          "What goes in first decides how the salad looks four hours later. The wettest ingredients want to sit where they cannot drip onto the leaves, and the heaviest want to be at the bottom where they will not crush anything. Most of the problems people blame on the box start with the layering.",
          "This order works for a mixed leaf main salad packed at dawn for a lunchtime sale. Adjust it for grain bowls, which carry less water and can be packed more freely.",
        ],
        list: {
          ordered: true,
          items: [
            "Chill the empty boxes so warm board does not fog the window when the cold food goes in.",
            "Put grains, beans or pasta on the base first, where they soak up any stray moisture.",
            "Add the leaves loosely on top, drained and dry, without pressing them down.",
            "Place wet items such as tomato, cucumber and beets in a separate corner or cup.",
            "Set the sealed dressing pot in its collar or on top of the leaves.",
            "Close the lid without forcing it, label the front edge and move the box straight into the chiller.",
          ],
        },
      },
      {
        h: "Choosing the lid and base",
        body: [
          "The lid and the base do different jobs. The base fights moisture from below; the lid manages air and shows the product. Buyers often ask only about leaks, but a leafy salad almost never leaks. What it does is sweat, and the box has to handle that sweat for several hours.",
        ],
        table: {
          head: ["Salad type", "Lid choice", "Base choice"],
          rows: [
            ["Mixed leaf side salad", "Window lid that rests closed, small vents", "Coated board, light caliper"],
            ["Main salad with protein", "Window lid with locking tabs for carrying", "Coated board one step heavier"],
            ["Grain or noodle bowl", "Plain or window lid, closer fit", "Coated board, little venting needed"],
            ["Office delivery box", "Printed lid, no window", "Coated board with a flat stable base"],
            ["Fruit salad", "Window lid, tighter fit", "Coated board, as juice pools more than leaves sweat"],
          ],
        },
        link: { before: "The ", text: "comparison of windows, coatings and laminations", href: "/resources/packaging-finishes-guide/", after: " shows what each finish does to a lid before you choose one." },
      },
      {
        h: "Signs your current salad box is wrong",
        body: [
          "If you already sell salads, the old pack has probably told you what to change. Look at boxes that come back unsold at the end of the day and you will see most of the faults below.",
          "Fix the one that shows up most often first. A better base coating is usually a smaller change than a new structure, and it often solves two problems at once.",
        ],
        list: {
          items: [
            "Water pooled on the base and a soft, darker patch under the leaves",
            "A window fogged so badly the salad cannot be seen",
            "Lid bowed upward because the fill is taller than the box",
            "Corners split from handling straight out of a cold chiller",
            "Dressing pot tipped on its side and leaking into the leaves",
          ],
        },
      },
    ],
  },
  'sandwich-boxes': {
    asks: [
      { q: "Why does the sandwich lean away from the window in sandwich boxes?", a: "Because the box is a little too roomy. As the filling settles over the morning, the two halves slump back from the window, and by noon the shopper sees a gap instead of the filling. A wedge sized closely to the cut sandwich, not the uncut loaf, keeps the cut face pressed against the window." },
      { q: "Do sandwich boxes come for wraps and baguettes too?", a: "Yes, but as different shapes. A wedge suits a triangle cut from a standard loaf. Wraps cut on the bias need a taller narrow box that holds them upright, and a baguette needs a long tray or sleeve. Tell us the actual bread, because a box built for sliced bread will not hold a wrap upright." },
      { q: "How big should the window be on sandwich boxes?", a: "Big enough to show the full cut face and a little of the crust, and no bigger. An oversized window leaves less board to hold the wedge stiff and shows any gap at the top. Send a photo of your packed sandwich with a ruler beside it and we size and place the window to match." },
      { q: "Can sandwich boxes hold a toasted or hot sandwich?", a: "A wedge box is built for cold chiller sales, and a hot panini in one fogs the window and softens the bread. For hot sandwiches a vented clamshell or a paper bag works better. If you sell both, use the wedge for the chiller range and a separate pack for anything from the grill." },
      { q: "How do I seal sandwich boxes so shoppers know they are untouched?", a: "A paper seal label across the lid opening is the simple answer, and it doubles as the place for the name, date and allergens. It tears when the box is opened, so a shopper can see straight away if one has been opened on the shelf. Leave a clear spot on the lid for it at artwork stage." },
      { q: "Where do the allergen and use-by details go on sandwich boxes?", a: "On a label or a printed panel the shopper can read without picking the box up, usually the top or back edge. Keep fixed details like your brand and contact printed on the box, and put the daily details such as filling, date and allergens on a label so one box design works for the whole range." },
      { q: "Can one style of sandwich boxes hold a double or triple pack?", a: "Not well. A triple pack is taller and heavier than a single wedge, and the extra layer pushes against the window from a different angle. Most cafes use one box for a standard two-piece sandwich and a deeper one for triple packs, with the same artwork on both." },
      { q: "Do sandwich boxes need a moisture-resistant inner surface?", a: "It helps with wet fillings like tuna mayo or tomato, which can mark the board where the cut face touches it. A light coating inside keeps the wall clean and stiff. Dry fillings such as cheese or ham are less demanding, but most cafes sell both, so the coating is usually worth having." },
      { q: "How do sandwich boxes sit in a chiller cabinet?", a: "Usually on their side with the window facing out, or standing in a row on the base. Check which way your cabinet shelves face and how deep they are before you choose, because a box that has to be laid flat to fit shows the shopper the top instead of the filling." },
      { q: "Can staff assemble sandwich boxes quickly at dawn?", a: "A pre-glued wedge pops open with one push and is the fastest to fill. A flat sheet that folds and tucks takes longer and is easy to get wrong in a rush. If one person packs fifty sandwiches before opening, ask for a pre-glued build and try a plain sample with them first." },
    ],
    guide: [
      {
        h: "Fitting the box to the sandwich you actually sell",
        body: [
          "Sandwich boxes are sold on one view: the cut face behind the window. Everything about the spec is there to keep that face flat against the film from dawn to lunchtime. That means sizing to the sandwich after it has been cut and packed, not to the loaf or to an old box you already stock.",
          "Bread changes the shape more than you might think. A thick-sliced sourdough cut stands taller than a soft sandwich loaf, and a filled roll will not sit in a wedge at all. Use the table to match your bread to a format before measuring.",
        ],
        table: {
          head: ["Bread and cut", "Best format", "Watch out for"],
          rows: [
            ["Soft sliced loaf, triangle cut", "Standard wedge around 5 by 3 by 3 in", "Fillings settling and leaving a gap at the top"],
            ["Thick-cut sourdough or rye", "Taller wedge with a deeper spine", "Crust edge pressing on the window corner"],
            ["Triple decker or club", "Deep wedge sized to the stacked height", "Weight pushing the window outward"],
            ["Wrap cut on the bias", "Upright tall box with a narrow base", "Halves unrolling if the box is too wide"],
            ["Filled roll or bagel", "Small tray or clamshell, not a wedge", "Rolling around in a box built for a flat cut"],
          ],
        },
      },
      {
        h: "Placing the print around the window",
        body: [
          "The board around the window frames the sandwich, and a busy frame makes the filling look smaller. Keep the print near the window simple, and push the brand and messaging to the top, back and spine where it does not compete with the food.",
          "Plan for labels from the start. Most cafes run one printed box across a whole range and add a label for the filling, date and allergens, so leave a clean space where that label goes.",
        ],
        list: {
          items: [
            "A plain margin of board around the window edge, with no text or pattern",
            "Brand mark on the spine and top, which face out when boxes are laid on their side",
            "A blank label panel sized to your printer's label roll",
            "Seal label position across the opening, clear of artwork",
            "Recycling and disposal wording on the back panel",
          ],
        },
        link: { before: "Window position, folds and glue areas are all marked on the template, and the ", text: "dieline and artwork setup guide", href: "/resources/dieline-and-artwork-guide/", after: " shows how to keep text away from them." },
      },
      {
        h: "Steps to a first order",
        body: [
          "Bring one sandwich of each type to the measuring stage, packed the way your staff pack it on a busy morning.",
        ],
        list: {
          ordered: true,
          items: [
            "Cut and pack your most common sandwich and measure the height, width and spine depth.",
            "Do the same for your tallest sandwich so you know if you need a second box size.",
            "Decide whether boxes go on the shelf on their side or standing up.",
            "Mark the label panel and seal position on the free dieline before adding artwork.",
            "Test a plain sample in your chiller from opening to lunch and check for any gap at the window.",
          ],
        },
      },
    ],
  },
  'sushi-boxes': {
    asks: [
      { q: "How deep should the compartments be in sushi boxes?", a: "Matched to the height of the pieces, with only a sliver of space under the lid. Nigiri sits lower than a maki roll, and an uramaki slice stands taller again, so measure each type you pack. A tray that is too deep lets rows lean and slide into each other, which spoils the arrangement before anything is damaged." },
      { q: "Can sushi boxes keep nigiri and rolls in separate sections?", a: "Yes. A divided insert gives each type its own bay at its own depth, so a row of nigiri does not slide into the rolls. Send us your standard set, for example eight maki and four nigiri, and we lay out the bays around it rather than fitting your sushi into a generic grid." },
      { q: "Where do soy sauce, ginger and wasabi go in sushi boxes?", a: "In their own small bay or a sealed sachet, kept away from the rice. Loose ginger leaks juice and wasabi transfers its color, so a corner pocket or a sachet tucked under the lid edge keeps them apart. Plan the space for them on the dieline instead of squeezing them in at packing." },
      { q: "Should sushi boxes have a clear lid or a printed one?", a: "Clear for chilled retail, almost always. Customers decide on the arrangement they can see, and a printed lid hides the best part of the product. Put your brand on the rim, on a band, or on a small label. For delivery orders already paid for, a printed lid is fine and keeps the box private." },
      { q: "How do I stop the clear lid fogging on sushi boxes?", a: "Chill the rice and fish to fridge temperature before closing the box, and keep the boxes cold from packing to sale. Fog forms when warm, moist food meets a cold lid. If your rice is still warm when the lid goes on, the window clouds over on the shelf and shoppers walk past it." },
      { q: "Do sushi boxes need a grease or moisture coating?", a: "A light moisture barrier on the inner surface is worth having, because rice is damp and a chilled box picks up condensation. Sushi is not greasy in the way fried food is, so a heavy grease coating is not needed. The aim is a base that stays flat and clean after a day in the cabinet." },
      { q: "Can sushi boxes be stacked on a refrigerated shelf?", a: "Two high works if the lid is flat and the walls are stiff. Stack higher and the bottom lids bow down onto the pieces. Many shops prefer one layer with the lids facing up at an angle, since shoppers buy sushi by looking straight at the arrangement." },
      { q: "What size sushi boxes suit a single lunch portion?", a: "Around 8 by 5 inches and 1¾ inches deep is a common lunch set, but your piece count decides it. A tray with a few spare spaces looks underfilled, so size the box to your standard set and make a second size for platters instead of using one large box for everything." },
      { q: "Can sushi boxes travel by delivery without the pieces moving?", a: "They can if the compartments are close to piece height and the box is carried flat. Delivery riders tilt bags, so a deep tray with loose pieces will shift. A snug bay layout and a lid that sits just above the fish are what keep the set looking as it did when it left the counter." },
      { q: "How much print do sushi boxes really need?", a: "Very little. The food does the selling, so a clean rim, a small logo and a label with the contents and date are usually enough. Spend the budget on a well-fitted insert and a clear lid, not on a heavily decorated outer that customers barely notice next to the fish." },
    ],
    guide: [
      {
        h: "Laying out the pieces before you pick a box",
        body: [
          "Sushi is sold on the arrangement. A box that holds every piece in its place for a few hours in a cabinet, and on a short ride to an office, is a box built around your set rather than around a standard rectangle. Start by placing a real set on a sheet of paper exactly as you want the customer to see it.",
          "Measure the outer edge of that layout and the tallest piece in each row. Those two figures decide the footprint and the bay depths, and they matter far more than the board weight.",
        ],
        list: {
          ordered: true,
          items: [
            "Lay out your standard set on paper in its final arrangement.",
            "Measure the footprint and the height of each piece type separately.",
            "Mark where soy, ginger and wasabi will sit.",
            "Send the layout photo with measurements so we can draw bays to it on the free dieline.",
            "Pack a plain sample with real sushi and leave it in your cabinet for a full service.",
            "Check every row has stayed in line before approving the printed proof.",
          ],
        },
      },
      {
        h: "Boxes for different sushi sets",
        body: [
          "One box rarely fits a whole menu. A small lunch set, a mixed platter and a vegetarian roll box all have different heights and piece counts. Most counters get by with two or three sizes that share one design.",
        ],
        table: {
          head: ["Set", "Layout", "Box notes"],
          rows: [
            ["Maki only lunch set", "Two or three straight rows", "Shallow, single depth, narrow footprint"],
            ["Nigiri and maki mix", "Separate bays at two depths", "Divided insert so rows cannot slide together"],
            ["Sashimi selection", "Slices fanned in one bay", "Very shallow base and a lid close to the fish"],
            ["Sharing platter", "Several bays with a sauce corner", "Wider box, stiffer base to stop flexing when lifted"],
            ["Poke or chirashi bowl", "Loose toppings on rice", "Deeper box, no dividers, tighter lid"],
          ],
        },
        link: { before: "If an open tray under a separate lid suits your counter better, ", text: "die-cut sushi trays matched to piece height", href: "/sushi-trays/", after: " are the format to compare against before you commit." },
      },
      {
        h: "Mistakes that spoil the presentation",
        body: [
          "Nothing in a ruined sushi box is usually broken. The pieces are fine; they have just slid into a heap. That is why sushi buyers who focus only on leaks and seals often end up with boxes that pass every test and still look poor on the shelf.",
          "Look at boxes that sat out for a whole service and you will see these faults if the spec is wrong.",
        ],
        list: {
          items: [
            "Rows tipped against each other in a tray deeper than the pieces",
            "Ginger juice running under the rice from an open corner",
            "Lids pushed down onto the fish when boxes are stacked",
            "A busy printed lid that hides half of the arrangement",
            "Fogged windows from boxes closed while the rice was still warm",
          ],
        },
      },
    ],
  },
  'taco-boxes': {
    asks: [
      { q: "Are taco boxes different for hard shell and soft shell tacos?", a: "Yes, and this catches many buyers. A soft tortilla folded around its filling is narrower than a hard shell, so a slot cut for hard shells lets a soft taco lean and spill. If you sell both, order two slot widths or a box with a narrower slot and test both shells in plain samples." },
      { q: "How many tacos should taco boxes hold?", a: "Two and three are the common counts, around 8 by 4 by 3 inches for a three-slot box. Match the count to how you sell them. If most orders are three tacos, a three-slot box keeps them tight. Putting two tacos in a three-slot box leaves an empty slot and lets the end taco tip." },
      { q: "Can taco boxes hold sides like rice and beans too?", a: "A combo box with slots on one side and an open bay on the other works well for a plate. Keep the wet sides, such as beans, in a separate cup or behind a wall so their liquid does not run under the shells and soften them. Tell us your combo and we lay out the box around it." },
      { q: "What board weight do taco boxes need?", a: "A 16pt board is the usual starting point, stiff enough for the slot walls to hold a filled taco upright. Lighter board lets the slots flex open when the box is carried at an angle. Heavier fillings, such as birria with consomme, may call for a coated inner surface as well." },
      { q: "Where does the salsa go in taco boxes?", a: "In a small cup in a corner bay, never poured into the slots. Salsa and crema run down the shells and pool in the base. A die-cut pocket sized to your salsa cup holds it upright, and the customer adds sauce when they eat instead of finding it soaked into the tortilla." },
      { q: "Do taco boxes need a lid for delivery?", a: "For delivery, yes. An open slotted tray works at a food truck window where the customer eats within minutes, but a delivery bag tilts and bumps, and a lid keeps fillings in their slots. Choose a lid with a tuck or lock so it does not open if the bag is squeezed." },
      { q: "How do I stop birria tacos soaking through taco boxes?", a: "Dipped tacos carry a lot of liquid, so use a coated inner surface and keep the consomme in a sealed cup. Drain the tacos for a moment before boxing. A slot box without coating softens quickly under wet tortillas and can lose its shape before the order arrives." },
      { q: "Can taco boxes be printed right up to the slots?", a: "Keep ink a small distance back from the slot edges. Those edges rub against every taco going in and every taco coming out, and print right on the edge scuffs from the first use. Put the logo on the side walls and lid, and leave the slot tops plain board." },
      { q: "Will taco boxes work for a food truck line?", a: "They do well at a truck, because staff can drop tacos into slots one handed and pass the box through the window. Pre-glued boxes that pop open are faster than flat sheets. Keep a stack of opened boxes beside the line before a rush so nobody is folding boxes with a line waiting." },
      { q: "How do taco boxes handle street tacos on small tortillas?", a: "Small street tortillas, often doubled, sit lower and narrower than a standard taco. Slots cut for full-size tacos are too wide and too deep for them. Measure a filled street taco and order slots to its width, or choose a flat tray with ridges if you serve them laid flat." },
    ],
    guide: [
      {
        h: "Slot width is the whole specification",
        body: [
          "A taco box either holds the taco upright or it does not. The difference between the two is often a quarter inch of slot width. That is why we ask for a filled taco, not a recipe or a picture, before drawing the dieline.",
          "Measure across the widest point of a filled taco at the height where it will sit in the slot. Do it for each type you sell, because a hard shell, a soft corn tortilla and a flour tortilla all sit differently.",
        ],
        table: {
          head: ["Taco type", "How it sits", "Slot to ask for"],
          rows: [
            ["Hard corn shell", "Stiff U shape, wide and upright", "Wider slot, shallow depth"],
            ["Soft flour tortilla", "Folds narrower, leans easily", "Narrower slot than a hard shell"],
            ["Doubled street corn tortilla", "Small and low", "Narrow, shallow slot or flat ridged tray"],
            ["Birria, dipped and wet", "Heavy, drips liquid", "Narrow slot with a coated base"],
            ["Fish or breakfast taco, loaded", "Tall filling above the shell", "Standard slot with extra lid clearance"],
          ],
        },
        link: { before: "For more on leaving the right gap around a product, the ", text: "custom packaging size and clearance guide", href: "/resources/custom-packaging-size-guide/", after: " walks through how much room different packs need." },
      },
      {
        h: "What to tell us when you order",
        body: [
          "Most taco box problems start with an order placed from a photo of another restaurant's box. Bring your own taco to the specification instead.",
        ],
        list: {
          ordered: true,
          items: [
            "Fill one of each taco type you sell and measure the width and height.",
            "Say how many tacos go in each order and whether sides share the box.",
            "List any sauce cups so pockets can be cut for them.",
            "Choose an open tray for walk-up service or a lidded box for delivery.",
            "Check a plain sample by carrying it tilted, as a delivery bag would.",
          ],
        },
      },
      {
        h: "Running taco boxes through a busy service",
        body: [
          "On a Friday night the box has to be quick to open, quick to fill and easy to hand over. A few small choices make a big difference to the line.",
          "If your staff fold boxes from flat, time how long it takes. That number is often what pushes a taqueria toward pre-glued boxes on the second order.",
        ],
        list: {
          items: [
            "Pre-glued boxes that open with one push",
            "Slot tops left free of ink so they do not scuff",
            "A finger notch on the lid for opening with greasy hands",
            "Sauce pockets sized to the cups you already buy",
            "Boxes stored flat and dry, away from the griddle",
          ],
        },
      },
    ],
  },
  'tea-boxes': {
    asks: [
      { q: "Do tea boxes keep the aroma in on their own?", a: "Not an unlined carton. Paperboard lets aroma escape slowly, so on a shelf for months the tea goes flat. The barrier has to come from somewhere: either each sachet is sealed in its own foil or film envelope, or the carton has a liner or an inner bag. Decide which before you design the box." },
      { q: "When do tea boxes need a liner?", a: "When the tea is loose leaf or the tea bags are not individually wrapped. Loose tea sitting straight against board loses aroma and can pick up odors from the store around it. A foil-lined carton or a sealed inner pouch inside a plain carton both work; the pouch is often easier to reseal for the customer." },
      { q: "How many tea bags fit in standard tea boxes?", a: "There is no standard; the box is sized to your bags. Around 4 by 3 by 4 inches holds 20 wrapped sachets in most cases. Envelope sachets stand in a row, while unwrapped pyramids need more depth. Send a few of your actual sachets and we size the carton around them." },
      { q: "Why does the front of tea boxes fade on the shelf?", a: "Shop lighting and daylight fade some inks over months, and the panel facing out fades while the sides stay bright. Tea sits on a shelf longer than most food, so ask for light-stable inks. Strong reds and pinks are the most likely to fade, which matters for fruit and herbal blends." },
      { q: "Can tea boxes have a tear-off dispenser opening?", a: "Yes. A perforated front panel that tears away turns the box into a dispenser, so customers can pull sachets one at a time from a cupboard or a hotel tray. Keep important text off the tear-away part, because it ends up in the trash." },
      { q: "What should I print on tea boxes besides the brand?", a: "Brewing guidance is the thing tea drinkers look for: water temperature, steeping time and quantity. Add the blend name, ingredients, net weight and origin if it is part of your story. Put brewing details on a side panel that faces outward when the box sits on its side in a cupboard." },
      { q: "Do tea boxes work for a gift set with several blends?", a: "A larger carton with a divided insert holds several smaller tins or pouches, each with its own label. Tell us how many blends and the size of each container. A gift set needs the dividers fitted tightly so the tins do not rattle together in transit." },
      { q: "Does a kraft board help tea boxes hold aroma better than white board?", a: "No. Kraft and white board let aroma through in much the same way, so the choice is about looks. Kraft suits an earthy, natural brand and hides scuffs from handling; white board shows bright colors for fruit tisanes. Keeping aroma in is the job of the sachet, pouch or liner." },
      { q: "Can tea boxes be resealed after opening?", a: "A tuck-top carton closes again neatly enough for wrapped sachets. For loose tea, the carton itself is not the seal; a zip pouch inside or a tin does that job. A carton that only tucks shut around loose leaf will let the tea go stale within weeks of opening." },
      { q: "How should tea boxes be stored before filling?", a: "Flat, sealed in their shipping cartons, and away from strong smells. Board can pick up odors from coffee, spices or cleaning products in a shared store room, and tea is sensitive to them. Fill and seal in a clean room, and keep finished stock out of direct sun." },
    ],
    guide: [
      {
        h: "Where the barrier sits decides the carton",
        body: [
          "Tea is bought for its smell and flavor, and both are fragile. The carton you see on the shelf is mainly there to present, protect and inform. Keeping the aroma in is a separate job, and buyers who expect the outer carton to do it are often disappointed a few months later.",
          "Work out which layer will hold the barrier, then build the carton around that layer. The table shows the usual pairings.",
        ],
        table: {
          head: ["How the tea is packed", "Where the barrier is", "Carton choice"],
          rows: [
            ["Tea bags in sealed foil sachets", "In each sachet", "Unlined carton, sized to the sachet row"],
            ["Tea bags with paper envelopes only", "Nowhere yet", "Lined carton or an overwrap"],
            ["Unwrapped pyramid bags", "Nowhere yet", "Inner sealed pouch inside a plain carton"],
            ["Loose leaf in a pouch", "In the pouch", "Plain carton as a sleeve or outer box"],
            ["Loose leaf poured into the box", "Must be in the carton", "Foil-lined carton with a tight closure"],
          ],
        },
        link: { before: "The ", text: "section on barrier films and board grades", href: "/resources/packaging-material-guide/", after: " compares the common liner and pouch materials if you are choosing one now." },
      },
      {
        h: "Designing for months on the shelf",
        body: [
          "Specialty tea can sit on a shelf for a long time before it sells, much longer than a sandwich or a cake. The design has to survive that time without looking tired. Faded fronts, dusty tops and scuffed corners make old stock look older.",
          "These are the points we check on a tea carton design before printing.",
        ],
        list: {
          items: [
            "Light-stable inks on the front panel, especially for reds and pinks",
            "Blend name readable from the front and the top, since some shops stack boxes flat",
            "Brewing guidance on a side panel",
            "Batch or best-before area left clear for a stamp or label",
            "A finish that wipes clean of shelf dust without marking",
            "Tamper seal or tuck lock if the box is not overwrapped",
          ],
        },
      },
      {
        h: "Ordering a tea range",
        body: [
          "Most tea brands sell several blends in the same carton shape with a color change per blend. Planning that from the first order keeps the range looking like a family on the shelf.",
        ],
        list: {
          ordered: true,
          items: [
            "Send sample sachets or a filled pouch for each pack size.",
            "Decide whether the carton needs a liner, based on the table above.",
            "Choose one structure and design a color code for each blend.",
            "Approve the free dieline with the dispenser tear line marked if you want one.",
            "Check a printed proof under shop lighting before production begins.",
          ],
        },
      },
    ],
  },
  'truffle-boxes': {
    asks: [
      { q: "How much space should be left above each piece in truffle boxes?", a: "Enough that the lid never touches the top of a truffle, even when the box is tipped or pressed lightly in a bag. Soft ganache and dusted cocoa coatings mark at the slightest contact. Measure your tallest truffle, including any decoration, and ask for a clear gap above it rather than a lid that sits snug on the pieces." },
      { q: "What insert material works best in truffle boxes?", a: "A card or board cavity insert suits most truffles and keeps the box looking crisp. Paper cups inside each cavity add a soft layer and stop cocoa dust spreading. Foam holds tightly but can leave a texture on soft coatings. Bring a few pieces to a sample and see which surface leaves them unmarked." },
      { q: "Can truffle boxes hold different shapes in one box?", a: "Yes, with a cavity cut for each shape. A round truffle, a square ganache and a dome do not share a cavity well, and a piece that rattles in a cavity too big for it rubs its coating off. Send one of each shape and we size the cavities to them individually." },
      { q: "Can truffle boxes carry a name for a wedding or a corporate gift?", a: "Yes. A short run with a couple's names, a date or a company mark on the lid is a common use for small truffle boxes. Keep the wording short so it fits a 4 inch lid at a readable size, and put longer messages on a card inside. Check spelling of every name on the proof before you approve it." },
      { q: "Is foil or deboss better on small truffle boxes?", a: "Deboss usually wins at this size. A small foil logo on a 4 inch lid can look like a speck, while a debossed mark catches the light at every angle and feels pressed into the box. Use foil for a thin line or a border if you want some shine." },
      { q: "Do truffle boxes need a ribbon or a closure?", a: "A lift-off lid stays on fine when the box is carried level. For gifting where the box is handled, mailed or carried in a handbag, a ribbon or a belly band keeps the lid from slipping and adds to the opening. A magnetic flap suits larger boxes more than a four-piece." },
      { q: "How do truffle boxes cope with warm weather in transit?", a: "The box does not keep truffles cool on its own. In warm months ship with cold packs in an insulated outer, and do not leave boxes in a hot delivery van. Truffles that soften even slightly will take on the shape of anything they touch, which is another reason to leave headroom." },
      { q: "Can truffle boxes be used as hotel amenity gifts?", a: "They are a common choice for turndown gifts and welcome amenities. A two or four piece box sits neatly on a pillow or a tray. Hotels often want their own name on the lid, so plan a design that works with a small debossed mark and a simple colored wrap." },
      { q: "What size truffle boxes do I need for four and nine pieces?", a: "About 4 by 4 by 1¼ inches for four pieces and 5 by 5 by 1¼ inches for nine, depending on truffle size and the gap you leave between them. A small gap between cavities stops pieces touching when the box tilts. Measure your actual truffles before choosing." },
      { q: "Should truffle boxes have a window?", a: "Rarely. Truffles are a gift, and part of the pleasure is lifting the lid to see them. A window also lets light reach the chocolate and can show any bloom. Put a small menu card inside the lid instead, so the person opening it knows which piece is which." },
    ],
    guide: [
      {
        h: "Why truffles get marked, and where",
        body: [
          "Truffles mark from above more often than from the side. The common fault is a lid set very close for a premium feel, which then touches the tops when the box is carried, tilted or stacked. A thumbprint in the cocoa dust is enough for a gift to come back.",
          "Treat the space above the piece as carefully as the cavity under it. The table sets out the usual problems and what fixes them.",
        ],
        table: {
          head: ["What the customer sees", "Likely cause", "Fix on the specification"],
          rows: [
            ["Flat spot on the top of the truffle", "Lid sitting on the pieces", "Taller wall or a lower cavity insert"],
            ["Scuffed sides and loose cocoa dust", "Cavity too big, piece rattling", "Cavity sized to each shape, paper cups"],
            ["Imprint of the cavity edge", "Hard insert edge on a soft coating", "Rounded cavity edges or a softer liner"],
            ["Pieces touching each other", "Too little gap between cavities", "Wider spacing in the insert layout"],
          ],
        },
        link: { before: "If you are designing the tray separately, ", text: "chocolate box inserts with set headroom", href: "/chocolate-box-inserts/", after: " are built around the same rule of leaving space above each piece." },
      },
      {
        h: "Finishing a small rigid box",
        body: [
          "A truffle box is small, so every finish is seen up close. Choose one or two that fit your brand and leave the rest. Too many finishes on a 4 inch lid start to look crowded.",
          "Think about how the box feels in the hand as well as how it looks. A box handed over as a gift is touched before it is opened.",
        ],
        list: {
          items: [
            "Debossed logo on the lid, which reads better than small foil",
            "Soft-touch or linen-finish wrap for a pleasant feel in the hand",
            "A thin foil border or line if you want some shine",
            "A printed or plain colored lining under the lid for the reveal",
            "A ribbon or belly band for gift orders",
          ],
        },
      },
      {
        h: "Planning a truffle box order",
        body: [
          "Rigid boxes arrive assembled, so plan storage space before you order. They nest where the design allows, but they still take more room than flat cartons.",
        ],
        list: {
          ordered: true,
          items: [
            "Measure each truffle shape, including any decoration on top.",
            "Choose the piece counts you will sell, for example two, four and nine.",
            "Decide on the insert material and whether you want paper cups.",
            "Pick one finish for the logo and one wrap paper.",
            "Fill a plain sample, carry it tilted for a while, and check the tops.",
            "Approve the proof, then allow 3 to 5 business days for production.",
          ],
        },
      },
    ],
  },
  'wings-boxes': {
    asks: [
      { q: "Why do wings boxes fail at the corners first?", a: "Sauce runs to the lowest corner when the box tilts, and it sits there against the glued seam. That one spot gets the most liquid for the longest time, so it softens and opens before anywhere else. A well-glued base corner and a coated inner surface are what hold it." },
      { q: "How deep should wings boxes be?", a: "Deep relative to the footprint, starting around 6 by 5 by 3 inches. Depth gives sauce somewhere to pool without reaching the lid, and wings piled a little higher keep more heat. A shallow wide box spreads the sauce across the base and leaves wings sitting in it." },
      { q: "Can wings boxes hold sauce-tossed and dry rub wings the same way?", a: "Dry rub wings ask much less of the box, mostly grease resistance. Wet sauced wings bring sauce volume, which is harder. If you sell both, spec the box for the wettest order. A box that handles buffalo sauce will handle lemon pepper easily; the reverse is not true." },
      { q: "Where do celery and dip cups go in wings boxes?", a: "In a separate bay or on the side of the box, away from the sauce. Celery and carrot sticks get soggy sitting in buffalo sauce, and ranch cups tip over in a loose box. A die-cut divider or a small side compartment keeps them clean and upright." },
      { q: "How many wings fit in wings boxes?", a: "It depends on wing size and whether you sell flats, drums or whole wings. Count by weight rather than pieces, then pack a real order loosely and measure. A box sized for ten wings will not hold twenty just because it looks large enough when empty." },
      { q: "Should wings boxes have vents?", a: "Small vents help crispy wings stay crisp, letting steam out so the skin does not go soft. Fully sauced wings are less affected by steam, and vents near the base can let sauce out, so keep them high on the walls or in the lid. Put vents where sauce cannot reach." },
      { q: "What color should wings boxes be printed?", a: "Dark backgrounds are a good choice here. Sauce smears are almost unavoidable on a wings box, and a black, red or dark brown panel hides them far better than white. A light panel with orange stains on it looks messy even when the food inside is fine." },
      { q: "Can wings boxes go into a sports bar delivery bag with pizza?", a: "Yes, but put them on top, not under a stack of pizza boxes. Wings boxes are deeper and narrower and carry wet food; weight on the lid pushes sauce toward the seams. Packing them upright beside the pizzas or on top keeps the base level." },
      { q: "Do wings boxes keep wings hot during delivery?", a: "The board holds some heat, a closed lid helps, and a deeper pile keeps warmth better than a single layer. For longer trips the delivery bag does most of the work. Avoid over-venting, which cools the wings faster, unless crispness matters more to you than heat." },
      { q: "Can wings boxes be used for boneless wings and tenders too?", a: "Yes. Boneless pieces and tenders carry the same sauces, so the same coating and glued corners apply. They pack more densely than bone-in wings, so you may need a smaller box for the same weight. One design in two sizes covers most menus." },
    ],
    guide: [
      {
        h: "Sauce volume versus grease",
        body: [
          "Most buyers ask for a grease-resistant box and stop there. Grease is the easier problem. Fried wings give off oil that a coated board handles well. Sauce is different: it is wet, it flows, and in a tilted delivery bag it all ends up in one corner.",
          "Look at your menu and find the order with the most sauce. That order should set the specification, because it is the one that will leak if anything does.",
        ],
        table: {
          head: ["Order type", "What the box faces", "Specification to ask for"],
          rows: [
            ["Dry rub or plain fried", "Grease, some steam", "Coated board, side vents"],
            ["Lightly sauced, tossed", "Grease and a thin film of sauce", "Coated board, well-glued base"],
            ["Heavily sauced, extra sauce", "Pooled sauce in one corner", "Deeper box, coated inside, strong corner glue"],
            ["Large party tray order", "Weight and sauce over a wide base", "Larger box, heavier board, extra base support"],
            ["Wings with sides and dips", "Sauce reaching vegetables", "Divided box with a separate bay"],
          ],
        },
      },
      {
        h: "Testing a sample the honest way",
        body: [
          "Do not test with dry wings on a counter. Use your saucier order, close the box, put it in a delivery bag at an angle and leave it for twenty minutes or the length of your longest trip.",
          "Then open the bag and look under the box before you look inside it. The base and the corners tell you whether the board and glue are right.",
        ],
        list: {
          items: [
            "Base corners for dark patches or softening",
            "The glued seam for any lifting",
            "Outside of the box for sauce strike-through",
            "Celery and dip cups for sauce contamination",
            "How the lid closes and whether it holds when squeezed",
          ],
        },
        link: { before: "The ", text: "advice on sampling food packaging", href: "/resources/packaging-sampling-guide/", after: " explains why the hottest, wettest item on the menu is the one to test with." },
      },
      {
        h: "Specifying wings boxes step by step",
        body: [
          "Bring your own orders to the specification. A box chosen from a supplier's photo rarely matches your sauce volume or portion size.",
        ],
        list: {
          ordered: true,
          items: [
            "Weigh your common order sizes, for example 6, 10 and 20 wings.",
            "Pack each loosely and measure the height of the pile.",
            "Note your saucier flavor and whether extra sauce is offered.",
            "Decide if sides and dips share the box or ride separately.",
            "Choose a dark print panel and check the sample with a real saucy order.",
          ],
        },
      },
    ],
  },
  'bakery-cardboard-trays': {
    asks: [
      { q: "How much weight can bakery cardboard trays carry before they bow?", a: "It depends on the board caliper, the size of the tray and whether it has a returned lip. A tray of croissants is light, while a full tray of sourdough loaves or brownies is heavy. Weigh a full load of your densest product and send that figure, not just the tray size, so we choose a board that stays flat." },
      { q: "What does a returned lip do on bakery cardboard trays?", a: "The lip is folded back on itself, giving the edge a double thickness. That doubled edge acts like a frame, stopping the tray bowing and keeping the lip standing up when you lift it. Without it, a long tray can sag in the middle and the edge folds outward under weight." },
      { q: "Can bakery cardboard trays go straight under a display case light?", a: "Yes, and a matte finish suits that light better than gloss. Bright display lights reflect off gloss and cause glare across the tray, which hides the product. Matte board looks calmer and lets the bakes stand out, and it also shows fewer finger marks after a day of handling." },
      { q: "Are bakery cardboard trays safe for unwrapped pastries?", a: "Unwrapped food sits directly on the board, so ask for a food-contact grade with a grease-resistant coating. Butter-rich pastries leave oily marks on uncoated board quickly. If your products are wrapped, you have more freedom in the board choice." },
      { q: "Do bakery cardboard trays stack in a bakery rack?", a: "They stack when empty and nest neatly if they are formed trays. Loaded trays usually go on shelves or in a rack, not stacked directly on top of each other, because the product would be crushed. Check your rack spacing before choosing the lip height." },
      { q: "How do I size bakery cardboard trays to my display case?", a: "Commonly from about 12 by 8 inches up to 18 by 12 inches, with a ½ to 1 inch lip. Size the tray to your display case shelf and the number of items you want on show. A tray that fits the shelf exactly looks tidy and is easier for staff to swap in and out." },
      { q: "Can bakery cardboard trays be used to send a customer home with an order?", a: "A tray is built for display, so for a takeout order of several pastries you will want a box or a lidded tray. Some bakeries put a dozen cookies on a tray and slide it into a bag. That works for short trips, but a box is better if the order is going in a car." },
      { q: "How often should bakery cardboard trays be replaced?", a: "When they bow, stain or lose their lip, which in a busy bakery can be every few days or every day. Trays that are restocked several times a day take a lot of handling. Many bakeries use a fresh tray each morning and keep a stock by the bench." },
      { q: "Can bakery cardboard trays have the bakery name printed on them?", a: "Yes, on the lip or the base. Print on the base is seen when the tray is empty or partly sold, which is when shoppers look closely at the display. Keep the design simple and in one or two colors so it does not compete with the baked goods." },
      { q: "Is kraft or white board better for bakery cardboard trays?", a: "Kraft gives an artisan look that suits bread and rustic bakes, and it hides crumbs and marks. White board makes colorful cakes and pastries look brighter. Both come with a grease-resistant surface. Choose by the look of your counter and the main products on it." },
    ],
    guide: [
      {
        h: "Judging a tray by its full load",
        body: [
          "Bakery trays are often ordered by area: how big is the shelf, how many items should fit. The weight of a full tray gets forgotten, and bread and pastry are denser than they look. A tray that is fine with eight croissants can bow under eight loaves.",
          "Before ordering, load your current tray with your heaviest product and lift it by the ends. If it sags, the new one needs a heavier board or a returned lip.",
        ],
        table: {
          head: ["Product on the tray", "Load feel", "Tray build we suggest"],
          rows: [
            ["Croissants and light pastries", "Light, oily", "Standard caliper with grease-resistant coating"],
            ["Cookies and shortbread", "Light to medium", "Standard caliper with a returned lip"],
            ["Brownies and bars", "Dense, heavy for the size", "Heavier caliper across the span"],
            ["Sourdough and rye loaves", "Heavy, concentrated weight", "Heavy caliper or E-flute with a returned lip"],
            ["Iced cakes and cupcakes", "Medium, delicate tops", "Taller lip so pieces do not slide off"],
          ],
        },
      },
      {
        h: "A good display tray, point by point",
        body: [
          "A bakery tray is handled all day. Staff take it out, refill it, wipe around it and put it back, and customers lean over it. These are the details that keep it working through that.",
        ],
        list: {
          items: [
            "Returned lip along all four sides",
            "Board heavy enough to stay flat when lifted by one end",
            "Grease-resistant surface for butter and icing",
            "Matte finish to reduce glare under display lights",
            "Size matched to the display shelf, with a little room for fingers",
            "Simple print on the lip that does not distract from the food",
          ],
        },
        link: { before: "For loaves and pastries that leave the counter, ", text: "printed bakery bags in matching colors", href: "/bakery-bags/", after: " carry the same look from the display to the customer's kitchen." },
      },
      {
        h: "Ordering trays for a counter",
        body: [
          "Measure the case before the product. A tray that fits the shelf comes first; then choose the board for the load.",
          "Order enough to replace trays often. Display trays wear faster than people expect.",
        ],
        list: {
          ordered: true,
          items: [
            "Measure the inside of each display shelf and the space above it.",
            "Weigh a full tray of your heaviest product.",
            "Choose kraft or white board and decide on lip height.",
            "Send any logo for the lip or base on the free dieline.",
            "Load a plain sample, lift it by one end and check it stays flat.",
          ],
        },
      },
    ],
  },
  'cardboard-catering-trays': {
    asks: [
      { q: "Why do cardboard catering trays bend in the middle when lifted?", a: "Because a large shallow tray is carried from its ends, and the whole weight of the food hangs on the middle of the span. Board that looks stiff when empty flexes once it holds a few pounds of sandwiches or pasta. A corrugated or laminated base gives the middle the stiffness it needs." },
      { q: "What size cardboard catering trays suit an office lunch for ten?", a: "An 18 by 12 inch tray is a common size for a sandwich platter that feeds around ten, and 22 by 14 inches for larger spreads. Lay out a real order on a table first and measure it. Platters packed too tightly crush garnishes, and ones packed loosely slide around in the van." },
      { q: "Which dishes are a poor fit for cardboard catering trays?", a: "Deep, runny dishes such as lasagna, stews or curries in sauce. A shallow tray with a 1 to 2 inch wall is built for food laid out to be picked up, like sandwiches, pastries, cheese and cut fruit. Dishes eaten with a spoon belong in a deeper container set beside the tray." },
      { q: "Do cardboard catering trays come with lids?", a: "A lid or a clear cover is a good idea when the tray travels. It keeps food covered between the kitchen and the buffet table, and lets the tray stack in a van. Some caterers use a paper or film cover over the tray instead. Tell us how the food will be covered so the wall height suits it." },
      { q: "How should cardboard catering trays be carried to an event?", a: "Flat, supported underneath, and with nothing heavy on top. If one person carries a loaded tray by its ends over a distance, that is exactly when mid-span flex shows up. Slide trays onto a flat board or a delivery shelf in the van, and carry them with a hand under the middle." },
      { q: "Should cardboard catering trays be printed if they go on a buffet?", a: "If the tray is seen by guests, print is worth it, and a litho-laminated corrugated tray looks smart on a buffet table. If the tray only carries food from your kitchen to a serving platter, plain flexo or no print is fine. Decide by whether guests will see the tray." },
      { q: "Can cardboard catering trays be divided for different foods?", a: "Yes, with fold-up dividers or a separate insert. A divided tray stops dressing running into sandwiches or dips spreading into crackers. Keep divider height in mind when stacking trays with lids, as a tall divider needs a taller lid." },
      { q: "How many cardboard catering trays fit in a delivery van?", a: "That depends on the van shelving, the tray size and whether they have lids that stack. Measure your van shelves before choosing a tray size. A tray an inch too wide for a shelf means fewer trays per trip, which adds up across a busy week." },
      { q: "Are cardboard catering trays sturdy enough for fruit platters?", a: "Fruit is heavy and wet, which is a demanding mix. Use a corrugated base with a grease and moisture resistant surface, and keep juicy fruit from pooling by draining it first. A tray that is fine for sandwiches can soften under cut melon if it sits for a while." },
      { q: "Do cardboard catering trays get thrown away after the event?", a: "Usually, which is why many caterers prefer them to returnable platters that need collecting and washing. If the venue sorts recycling, a tray with food residue may need to go with food waste. Ask the venue how they handle it so you can tell clients what to do with them." },
    ],
    guide: [
      {
        h: "The weight problem at this size",
        body: [
          "A catering tray is the largest flat surface in most food packaging ranges. It is carried loaded, often by one person, from a kitchen to a van and from the van to a buffet table. The weak point is the middle of the span, and the failure shows up when the tray is lifted, not when it is sitting still.",
          "Buyers often check the tray empty and find it stiff enough. Then the first delivery bends in the middle and the food slides toward the fold. Test with a full load from your heaviest menu item.",
        ],
        table: {
          head: ["Menu", "Tray size", "Base build"],
          rows: [
            ["Sandwich and wrap platters", "18 by 12 in", "Corrugated base"],
            ["Large grazing or cheese spreads", "22 by 14 in", "Corrugated with a laminated top sheet"],
            ["Fruit platters", "18 by 12 in", "Corrugated, moisture-resistant surface"],
            ["Pastry and breakfast trays", "18 by 12 in", "Laminated base, grease-resistant coating"],
            ["Warm wraps and roasted sides", "Either size, deeper wall", "Corrugated with grease barrier, lidded"],
          ],
        },
      },
      {
        h: "What a catering tray needs to have",
        body: [
          "Caterers move trays more than anyone else. These features matter for that kind of use.",
          "Wall height deserves a mention of its own. A 1 to 2 inch wall keeps food from sliding off during a carry but stays low enough for guests to reach in.",
        ],
        list: {
          items: [
            "A base stiff enough to lift by one end without bending",
            "Locking corners that hold the shape when loaded",
            "A grease and moisture resistant food surface",
            "A wall of 1 to 2 inches for carrying and serving",
            "A lid or cover option for stacking in the van",
            "Print chosen by whether guests will see the tray",
          ],
        },
        link: { before: "If you go through several hundred trays a month, the ", text: "guide to ordering custom packaging in bulk", href: "/blog/how-to-order-custom-packaging-in-bulk/", after: " covers forecasting, storage and keeping repeat runs consistent." },
      },
      {
        h: "Setting up a tray order",
        body: [
          "Start from the food and the trip, not the tray. The specification is easy once you know your heaviest platter and how far it travels.",
        ],
        list: {
          ordered: true,
          items: [
            "Lay out your heaviest platter and measure its footprint and height.",
            "Weigh the full platter so the base can be specified to it.",
            "Measure the shelves in your delivery van.",
            "Decide if guests will see the tray, then choose litho-laminated print or plain flexo.",
            "Load a plain sample, carry it the length of a real delivery and check the middle.",
          ],
        },
      },
    ],
  },
  'cardboard-lunch-trays': {
    asks: [
      { q: "How high should the dividers be in cardboard lunch trays?", a: "High enough to hold back the wettest food on the menu, not the driest. A divider that keeps fries away from a burger is too low for beans or gravy. Look at the menu for the week, find the item with the most liquid and set the divider height for that." },
      { q: "How many compartments do cardboard lunch trays need?", a: "Two to four is the usual range. Three covers a main, a side and a vegetable for most school meals. A fourth compartment helps if you serve a dessert or fruit with every meal. More compartments mean smaller ones, so check that your main portion still fits." },
      { q: "Can cardboard lunch trays be used in a school canteen line?", a: "Yes. They are made for serving in volume, filled quickly by staff along a line and handed to students. A tray that stacks neatly before service and stays stiff when a student carries it with one hand is the target. Test it with the real portion sizes your kitchen serves." },
      { q: "Can cardboard lunch trays be filled ahead of a lunch period?", a: "Only a little ahead. Plating ten or fifteen minutes before the bell is fine, but trays filled an hour early sit with sauce against the dividers and steam under the food, and the board softens. Serve from the line as students arrive, or use a lidded container for meals that must be packed early." },
      { q: "Should cardboard lunch trays be printed?", a: "Usually not. Students look at the food, and the tray goes in the trash after one meal. Put the money into divider height and board weight instead. A small logo or a recycling note can be added if the school wants one, but plain trays are normal." },
      { q: "Will cardboard lunch trays fit on our serving line?", a: "A common size is around 9 by 7 inches with two to four compartments. Fit the tray to your portion sizes and to the space on your canteen tables and serving line. A tray that is too large for the line slows service and leaves food looking sparse." },
      { q: "Can cardboard lunch trays replace plastic or foam trays?", a: "Many schools and canteens switch for that reason. A board tray handles most school meals well if the dividers suit the menu. Check how your local waste service handles food-soiled board before you tell students how to dispose of them." },
      { q: "Why do cardboard lunch trays go limp in the kitchen store?", a: "In their cartons, flat or nested, in a dry room away from the dishwasher steam. Board takes in moisture from humid kitchen air and loses stiffness. Bring out only what you need for a service and keep the rest sealed." },
      { q: "Do cardboard lunch trays need a lid?", a: "Not for meals eaten in the canteen straight from the line. A lid is useful if meals travel, for example to classrooms, a hospital ward or another site. Tell us which meals go where so we can suggest a lidded and an open version with the same footprint." },
      { q: "Will cardboard lunch trays work for a hospital or care home?", a: "Yes, for meals served and eaten soon after plating. Care settings often serve softer, wetter food, such as purees and gravies, so divider height matters even more. Plan around the wettest dish on the menu and test before switching the whole service." },
    ],
    guide: [
      {
        h: "Planning compartments from the menu",
        body: [
          "A compartment tray only works if the food stays where it was put. Liquid crossing a low divider defeats the format, and it is the most common complaint once a tray goes into service. The fix is choosing divider height for the wettest dish, not the driest.",
          "Go through a full menu cycle, not just one day. The tray that is fine on pizza day may not be fine on curry day.",
        ],
        table: {
          head: ["Wettest item on the menu", "Divider height", "Compartment plan"],
          rows: [
            ["Dry sides such as fries or bread", "Low divider is enough", "Two or three compartments"],
            ["Saucy pasta or rice dishes", "Medium divider", "Three compartments, the largest for the main"],
            ["Beans, gravy or curry", "Tall divider", "Three compartments with the wet item on its own"],
            ["Soup or very liquid dishes", "Not suited to a tray", "Use a cup or bowl alongside the tray"],
            ["Fruit cups and yogurts", "Medium divider", "A fourth small compartment"],
          ],
        },
        link: { before: "Schools often ask what they can say about disposal, and the ", text: "guide to recycled, recyclable and compostable claims", href: "/resources/sustainable-packaging-guide/", after: " explains the difference between those three words." },
      },
      {
        h: "Checklist for a canteen tray",
        body: [
          "Institutional catering is about volume. The tray has to work for hundreds of meals a day with no fuss for staff or students.",
        ],
        list: {
          items: [
            "Divider height set by the wettest menu item",
            "A main compartment big enough for your largest portion",
            "Board stiff enough to carry one-handed when full",
            "Grease-resistant food surface",
            "Stacks or nests neatly before service",
            "Fits your serving line and table space",
          ],
        },
      },
      {
        h: "Moving a canteen over to new trays",
        body: [
          "Changing trays affects the whole kitchen. Try them on a normal service before you replace your old stock.",
          "Ask staff what they think after the trial. They will notice problems with filling and stacking that a sample on a desk will not show.",
        ],
        list: {
          ordered: true,
          items: [
            "Review the full menu cycle and pick the wettest dish.",
            "Choose the compartment count and divider height from the table.",
            "Run a plain sample through one full lunch service.",
            "Check the dividers after students have carried their trays to the tables.",
            "Set an order quantity for the semester and agree a reorder point.",
          ],
        },
      },
    ],
  },
  'custom-printed-food-trays': {
    asks: [
      { q: "Why does print scuff on custom printed food trays?", a: "Usually because a greasy load sits on a surface where the ink has not keyed well, or because the coating was left off. Oily food and the rubbing of the food on the tray wear the print away. Choosing the coating and ink together prevents most of this." },
      { q: "Does the coating change the color on custom printed food trays?", a: "Yes, noticeably. A grease-resistant coating changes how the board takes ink, and colors can look different on a coated tray than on an uncoated one. Ask for a printed sample on the actual coated board before approving a full run, especially if your brand color is important." },
      { q: "Can the inside of custom printed food trays carry a design?", a: "It can, and an inside print is seen when the food is eaten and in photos. Use food-contact inks and a coating on that surface. Keep the design light so it does not compete with the food, and remember it will be covered by food when the tray is full." },
      { q: "Can one design run across several custom printed food trays sizes?", a: "Yes, and most brands do this, from a single portion around 5 by 3 inches to a platter around 12 by 9 inches. The artwork is redrawn for each dieline so the logo stays the same size and in the same place on the wall. Scaling one file up and down usually puts the logo into a fold on some sizes." },
      { q: "Will my brand colors print true on kraft custom printed food trays?", a: "Not exactly. Kraft is brown, and ink printed on it takes on that brown, so colors come out darker and less vivid, and pale colors can almost vanish. Dark logos and one or two strong colors work well on kraft. If a brand color must match exactly, coated white board is the safer choice, checked on a printed sample." },
      { q: "How do I make custom printed food trays look good in customer photos?", a: "Customers often photograph food before eating. A logo on the rim or a pattern visible around the food shows up in those photos. A matte coating reduces glare from phone flash and overhead lights. Keep the logo where food will not cover it." },
      { q: "Do custom printed food trays need a grease barrier?", a: "For anything fried, buttery or sauced, yes. Without it, oil soaks into the board and shows through the print as dark patches. The barrier also protects the print from wear. Plan it from the start, because it changes how the ink sits on the board." },
      { q: "Can custom printed food trays be used for events and pop-ups?", a: "They are popular for events, food festivals and launches, where a branded tray turns every portion into a small advert. A short run of printed trays for one event is possible on digital print, with the same 100-unit minimum as any other run." },
      { q: "Where should the logo go on custom printed food trays?", a: "On the rim or walls, where the food will not cover it. A logo in the center of the base is hidden as soon as the tray is filled. Two logos on opposite walls means one is always facing the customer, however the tray is handed over." },
      { q: "How much ink coverage is sensible on custom printed food trays?", a: "Lighter coverage on the food surface, heavier on the outside walls. Heavy ink on the food surface can scuff under a greasy load. A full color outside and a simple pattern inside gives a strong look without putting heavy ink where the food sits." },
    ],
    guide: [
      {
        h: "Ink and coating are one decision",
        body: [
          "Printed trays fail in a way plain trays do not. The print scuffs, fades or shows grease, often because the print was designed before anyone decided on the coating. A grease-resistant surface changes how ink holds to the board, and some inks do not sit well on some coatings.",
          "Decide the food first, then the coating, then the print. The table shows how that works out for common foods.",
        ],
        table: {
          head: ["What goes on the tray", "Coating", "Print approach"],
          rows: [
            ["Fries, fried chicken, anything oily", "Grease-resistant coating", "Light print on the food surface, strong print outside"],
            ["Burgers and sandwiches", "Grease-resistant coating", "Logo on the walls, clear area in the center"],
            ["Desserts and pastries", "Grease-resistant coating", "Pattern on the base works well, as it is shown off"],
            ["Dry snacks and popcorn", "Light coating or none", "Full coverage is possible"],
            ["Saucy dishes", "Heavier grease and moisture barrier", "Minimal ink on the food surface"],
          ],
        },
        link: { before: "For short event runs versus long menu runs, ", text: "digital and offset printing compared side by side", href: "/blog/digital-printing-vs-offset-printing-for-packaging/", after: " shows where the crossover usually sits." },
      },
      {
        h: "Setting up the artwork",
        body: [
          "A tray is a three-dimensional shape printed flat. The walls fold up and the corners lock, so artwork near the folds moves and can crack.",
          "Plan where food will sit and where people will look. The walls carry the brand, and the base carries pattern if anything.",
        ],
        list: {
          items: [
            "Logo on the walls, not the center of the base",
            "Text kept back from the folds and locking corners",
            "Lighter ink on the food surface than on the outside",
            "Brand colors checked on the coated board",
            "A matte coating to reduce glare in photos",
          ],
        },
        link: { before: "Before sending files, check the ", text: "packaging file requirements and export settings", href: "/resources/packaging-file-requirements/", after: " so the artwork is ready for prepress." },
      },
      {
        h: "From idea to printed tray",
        body: [
          "A printed tray takes a little more planning than a plain one. The extra steps are about color and the coating.",
        ],
        list: {
          ordered: true,
          items: [
            "Name the foods that go on the tray and pick the coating that suits them.",
            "Choose sizes, ideally a family of two or three with one design.",
            "Place your artwork on the free dieline, keeping it off the folds.",
            "Ask for a printed sample on the coated board to check color.",
            "Fill a sample with your oiliest food and rub it to check scuffing.",
            "Approve the proof; production then takes 3 to 5 business days.",
          ],
        },
      },
    ],
  },
}
