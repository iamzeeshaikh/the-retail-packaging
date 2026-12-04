import type { DepthMap } from './index'

export const depthP: DepthMap = {
  'hot-dog-trays': {
    asks: [
      { q: "How much longer than the sausage should hot dog trays be?", a: "Measure the bun, not the sausage, then add room at each end for whatever slides out when someone bites. A footlong in a split-top bun needs a very different tray from a regular frank in a soft roll. Send us the bun length, the sausage length and your heaviest topping build, and the tray footprint is set from those three numbers rather than from the frank alone." },
      { q: "Should hot dog trays have raised ends or just a longer base?", a: "Either works, and they solve the same problem differently. A raised or angled end wall physically stops chili and onions running off the tip. A longer flat base gives toppings somewhere to land without changing how the tray nests. Raised ends suit loaded dogs eaten on the move; a longer base suits plain or lightly dressed dogs and stacks a little tighter in storage." },
      { q: "Can hot dog trays take chili and cheese without the base going soft?", a: "They can if the board has a grease-resistant coating and enough caliper to carry a wet load for the few minutes it is eaten. Chili brings both oil and water, and water is what softens a tray from underneath. Tell us if chili, slaw or sauerkraut is on the menu, because those wet toppings change the grade we suggest more than ketchup and mustard do." },
      { q: "Will two hot dogs fit side by side in one tray?", a: "Only if the tray is drawn for two. A double tray is wider rather than longer, and the center needs either a low rib or enough width that the buns do not lean on each other and squash. If your combo deal is two dogs, order a dedicated double size instead of handing out two singles nested together." },
      { q: "Do hot dog trays work for corn dogs and sausages on a stick?", a: "A corn dog sits differently: it is heavier at one end, has a stick hanging out, and carries a dip on the side. A plain long tray works, but a slightly wider footprint with space for a mustard cup is better. Tell us the stick length too, so the tray is not so short that the stick tips it over." },
      { q: "How do vendors carry stacks of filled hot dog trays to the window?", a: "Usually in a carrier or on a sheet pan, not in a hand stack. Open trays cannot be stacked once dressed, so the tray only has to survive being slid across a counter and lifted by one customer. That is why base stiffness matters more than wall height on this format." },
      { q: "Is it worth printing the inside floor of hot dog trays?", a: "Rarely. The floor is covered by the bun within seconds and stained by toppings soon after. Print the outer walls and the end panels, which are what a person sees while holding the tray at chest height in a crowd. If you want a pattern on the floor for photos, keep it light so grease marks do not stand out against it." },
      { q: "What tray shape works for a loaded dog with fries alongside?", a: "Move to a wider tray with the dog along one long edge and fries in the remaining space, or split it with a low divider so the fries do not sit in chili runoff. A single long hot dog tray is the wrong shape for a combo; the fries end up on top of the bun." },
      { q: "Can hot dog trays be pre-formed so staff do not fold them during service?", a: "Yes. They can ship flat for storage or pre-formed and nested, which saves folding time at a busy window. Pre-formed stock takes more shelf space, so many vendors keep a day of formed trays at the counter and the rest flat in back." },
      { q: "Do hot dog trays need a coating on the outside as well as the inside?", a: "The inside coating does the main job. An outer coating helps when trays are set down on wet counters, beer-soaked stadium ledges or picnic tables, because the base wicks moisture up from below. Outdoor vending is where we tend to suggest coating both faces." },
    ],
    guide: [
      { h: "Matching the tray to the dog you actually serve", body: [
        "Hot dog menus vary more than people expect, and each build puts different weight and runoff into the tray. A plain frank with mustard barely tests the board. A chili cheese dog dumps hot liquid at both ends within the first two bites. Sizing to the menu item rather than to a generic dog is the cheapest fix there is.",
        "Use the table below as a starting point, then send us your real dimensions so the footprint and end treatment can be drawn to them."],
        table: { head: ["Menu item", "What goes wrong", "Tray choice"], rows: [
          ["Classic frank, mustard and ketchup", "Very little; light drips only", "Standard long tray, flat ends, lighter grade"],
          ["Chili cheese dog", "Hot liquid runs off both tips", "Raised ends, coated board, heavier base"],
          ["Footlong in a split-top bun", "Base flexes when lifted from the middle", "Longer footprint with a stiffer grade"],
          ["Slaw or kraut topped dog", "Wet topping softens the floor", "Coated inside, consider coating outside too"],
          ["Two-dog combo", "Buns lean together and squash", "Dedicated double-width tray"],
          ["Corn dog with dip", "Uneven weight tips a narrow tray", "Wider base with room for a dip cup"]] } },
      { h: "A checklist before you send the size", body: [
        "Most reorders we see are fixing one of the same few oversights. Run through these before you ask for a dieline, and the first run is far more likely to be the last one you change."],
        list: { items: [
          "Bun length measured end to end, plus the overhang of the longest sausage you sell",
          "Your wettest topping named, so the coating is chosen for water as well as grease",
          "Whether trays are eaten standing, at a ledge, or carried back to a seat",
          "Shipped flat or pre-formed and nested, based on the space at your window",
          "Outer wall artwork kept above the area that sits in a hand",
          "A plan for combos: single tray, double tray, or a separate fry carton"] },
        link: { before: "If the menu includes a dog that travels in a bag rather than being handed over open, compare these with our ", text: "closed hot dog boxes for takeout", href: "/hot-dog-boxes/", after: ", which hold toppings in on the walk home." } },
      { h: "Getting a run ready for opening day", body: [
        "Stadium stands and street carts tend to order against a fixed first service, so it pays to work backward. Production is 3 to 5 business days after artwork approval and transit is 5 to 7 business days, so the proof is the date to protect.",
        "We would rather you test a plain tray with your actual chili than approve a beautiful print on a shape that leaks."],
        list: { ordered: true, items: [
          "Send the bun and sausage measurements for every dog on the menu, not just the bestseller.",
          "Ask for a plain sample and load it with your wettest build, then hold it for as long as a customer would.",
          "Pick the end treatment, raised or extended, from what that test showed.",
          "Place artwork on the free dieline template, keeping logos on the side walls.",
          "Approve the proof, and decide how many trays ship pre-formed for the first shifts.",
          "Store flat stock off the floor and away from fryer steam until it is needed."] } },
    ],
  },
  'kraft-trays': {
    asks: [
      { q: "Will kraft trays still look natural after a grease barrier is added?", a: "They can, if the barrier goes on the food side only. A coating on the outer face darkens and slightly glosses the brown fiber, which is exactly the rustic surface you picked kraft for. Ask for an internal-only coating and check a sample in daylight beside an uncoated sheet before you approve the run." },
      { q: "Why do oil spots look so much worse on kraft trays than on white trays?", a: "Unbleached kraft is a mid-tone brown, and oil turns it a deep translucent brown that reads as a dirty stain. On white board the same spot is paler and easier to overlook. So kraft actually needs better grease control than white board, even though people assume a rough brown tray will hide marks." },
      { q: "What foods suit uncoated kraft trays with no barrier at all?", a: "Dry, cool items: wrapped sandwiches, whole fruit, cookies on a parchment sheet, sealed snacks, baked goods that are not buttery. Anything hot, oily or saucy will mark it. If your menu changes through the day, a coated interior is safer than hoping the tray only ever meets the dry items." },
      { q: "How do printed colors look on kraft trays?", a: "Darker and warmer than on your screen, because the brown base shows through the ink. Black, dark green, deep red and navy read well. Pale colors, pastels and fine gray type tend to sink into the board. If a light color is essential to the brand, ask us whether a white underprint behind that element is possible on your run." },
      { q: "Do kraft trays hold up as well as white paperboard trays of the same thickness?", a: "Kraft fiber is long and tough, so it resists tearing well, but stiffness depends on the grade and caliper you pick rather than on the color. Compare trays by how they behave loaded and lifted by one end, not by the brown versus white question." },
      { q: "Can you add a window or a lid to kraft trays?", a: "Trays are open-top formats, so a lid is normally a separate piece or a sleeve. If you need the food covered for display, tell us how it will be closed and we will size the tray so a lid, film or band fits it rather than fighting it." },
      { q: "Is a kraft tray the right choice for a farmers market stall?", a: "Often, because the natural look matches what shoppers expect there and the trays are handed over to be eaten nearby. The catch is weather: open-air stalls see damp air and wet tables. Keep stock in a closed tub at the stall and consider a coating on the base if trays sit on wet surfaces." },
      { q: "Will kraft trays vary in shade from one run to the next?", a: "Some variation is normal with unbleached fiber, because the pulp is not bleached to a fixed white. If an exact shade matters for a shelf display, keep a retained sample from your first run and ask us to compare the next batch against it before printing." },
      { q: "What is the difference between kraft trays and a white tray printed brown?", a: "Real kraft has visible fiber and a matte, slightly uneven surface that customers can feel. A brown print on white board looks flat and uniform up close, and it shows white at any scuff or cut edge. Buyers who chose kraft for authenticity usually notice the difference immediately." },
      { q: "Do kraft trays suit hot food straight from the oven?", a: "With an internal coating and a sensible grade, yes. Steam and fat from roasted vegetables, flatbreads or baked pasta are the real test. Tell us the serving temperature and whether the tray sits under a heat lamp, as long holding times push us toward a heavier board." },
    ],
    guide: [
      { h: "Where the brown surface earns its place", body: [
        "Kraft trays make sense when the material itself is part of the message: bakeries with a handmade look, cafes leaning on simple ingredients, market stalls, and food brands whose whole identity is unfussy. In those settings a glossy white tray would feel wrong, and customers do notice.",
        "They make less sense for a fast service line where nobody looks at the tray before tipping it into a bin. There, the natural look adds nothing and you are paying in grease control for an effect that is never seen. Be honest about which of those you run."],
        table: { head: ["Setting", "Does kraft help?", "What to specify"], rows: [
          ["Artisan bakery counter", "Yes, it matches the product", "Internal coating only, light print"],
          ["Grain bowl or salad cafe", "Yes, signals plain ingredients", "Coated food side, dark ink colors"],
          ["Farmers market or outdoor stall", "Yes, with care for damp", "Coated base, closed storage on site"],
          ["High-speed fried food line", "Little benefit", "A white grease-resistant tray is simpler"],
          ["Catered event buffet", "Depends on the event style", "Match the rest of the tableware"]] },
        link: { before: "Before you print a green message on the tray, read our ", text: "guide to defensible packaging sustainability claims", href: "/resources/sustainable-packaging-guide/", after: " so the wording matches what the board can support." } },
      { h: "What to tell us so the kraft look survives", body: [
        "The aim with this format is a tray that looks uncoated from the outside and behaves like a coated one on the inside. Getting there depends on details people forget to mention."],
        list: { items: [
          "The oiliest item that will ever sit in it, not the typical one",
          "Whether the outside face must stay completely uncoated",
          "Your darkest and lightest brand colors, so we can flag ones that will sink",
          "Serving temperature and any heat lamp holding time",
          "Whether a separate lid, film or band will be added",
          "How long trays sit in stock, and whether the store room is humid"] } },
      { h: "Approving a kraft tray without surprises", body: [
        "Screen proofs are a poor guide to kraft. The brown base changes every color and the texture changes how fine lines hold. A short sequence of physical checks saves a disappointing first delivery."],
        list: { ordered: true, items: [
          "Ask for a plain sample with the internal coating and load it with your greasiest item.",
          "Leave it for the longest time food would realistically sit, then look at the outside face.",
          "Check printed colors on a kraft sample, not on a white paper print.",
          "Simplify artwork: thick type, solid shapes and one or two dark inks.",
          "Approve the proof on the dieline, noting any light element that may need a white underprint.",
          "Keep one retained tray from the run as your shade reference for reorders."] } },
    ],
  },
  'nacho-trays': {
    asks: [
      { q: "How deep should the cheese well be on nacho trays?", a: "Deep enough for the cheese portion while the tray is moving, not while it sits on the counter. A ladle of hot cheese sloshes when someone walks up stadium steps with a drink in the other hand. Send us the portion volume and we will draw a well with headroom above the fill line instead of one that is full to the rim." },
      { q: "Where should the dip well sit on nacho trays?", a: "At one end, against the side the customer holds, is usually steadiest, because the heavy liquid stays close to the hand and does not lever the tray downward. A well in the middle looks balanced but forces chips to be piled around it, and people knock it while reaching." },
      { q: "Can nacho trays hold jalapenos and salsa as well as cheese?", a: "Yes, with a second smaller well or by giving the chip area enough wall height to keep wet toppings in. Salsa is watery and will soak chips if it shares the main compartment. Tell us every topping you add so we can decide between one well, two wells, or a loaded-nacho layout with no separate well at all." },
      { q: "Do nacho trays work for loaded nachos with toppings poured over?", a: "That is a different product. Loaded nachos need a deeper single compartment with higher walls and a stronger base, because the whole load is wet. A tray with a dip well is designed for chips and cheese kept apart. Order the shape that matches how you actually serve." },
      { q: "How do you stop nacho trays bending in the middle when carried?", a: "Use enough caliper for the full load and keep the divider structural, so it stiffens the floor as well as separating the food. People pick these up from one end while holding a cup, which puts the tray under the worst possible bending load. Test a sample that way, not flat in both hands." },
      { q: "Will chips go soggy in nacho trays during a long game or film?", a: "Chips soften once cheese or salsa reaches them, so the divider height is what keeps them crisp. A low divider lets cheese creep across with every tilt. Keep the divider at least as high as the cheese surface plus some margin, and the chips stay dry until the customer dips them." },
      { q: "Can nacho trays fit in cinema cup holders or seat trays?", a: "Only if you design them to. Many venues have arm trays or ledges with fixed dimensions. Send us the ledge or holder size and we will keep the footprint inside it, which stops trays sliding off when the person next to you stands up." },
      { q: "Should the dip well on nacho trays be coated differently from the chip area?", a: "The whole food side is normally coated, but the well takes the hottest, wettest contact for the longest time. That is the area to check on a sample: fill it with hot cheese, wait, and see whether the board under it softens or the outside shows a mark." },
      { q: "Are nacho trays shipped flat or formed?", a: "Formed with the well in place is what most concession stands want, because folding a tray with a well during a rush is slow. Formed trays nest, so plan the storage space. If space is tight, ask about flat stock and a quick fold the team can do before doors open." },
      { q: "Can we print the cheese well area on nacho trays?", a: "You can, but it will be covered by cheese at the exact moment people look at it. Print the outer walls and the rim area instead, where a logo is visible when the tray is held up or set on a ledge. Keep any print inside the well simple so stains look less obvious." },
    ],
    guide: [
      { h: "One tray layout per way you serve nachos", body: [
        "Concession menus usually run two or three nacho items, and they rarely suit the same tray. Picking one layout for all of them is how you end up with cheese across the chips on half your orders.",
        "Here is how the common serving styles map to a tray layout. Bring your portion sizes and we will draw each one."],
        table: { head: ["Serving style", "Tray layout", "Watch for"], rows: [
          ["Chips with a cup of hot cheese", "Chip area plus one deep end well", "Well headroom when walking"],
          ["Chips, cheese and salsa", "Two wells of different sizes", "Salsa is watery, keep it separate"],
          ["Loaded nachos, all toppings poured on", "One deep compartment, higher walls", "Base strength under a wet load"],
          ["Kids or small portion", "Shorter footprint, smaller well", "Still needs divider height"],
          ["Shared platter for a group", "Larger tray with several wells", "Carried with two hands, test that way"]] } },
      { h: "Numbers we need for the well and divider", body: [
        "Well depth and divider height decide how this tray performs. The practical question is what to measure so we can set them. These are the figures that matter."],
        list: { items: [
          "Cheese portion volume per serving, measured with your own ladle",
          "Chip portion weight, and how high it piles",
          "Any second dip or topping that must stay separate",
          "Holder, ledge or seat-tray size where the tray will rest",
          "Typical walk from counter to seat, stairs included",
          "Whether the tray goes under a warmer before handover"] },
        link: { before: "Concessions planning a new layout can follow our ", text: "advice on sampling food service packaging", href: "/resources/packaging-sampling-guide/", after: " before committing to a full run." } },
      { h: "Testing a sample the way fans use it", body: [
        "A nacho tray that passes a desk check can still fail in a stadium aisle. Run a short real-world test before you approve, because a change to well depth after printing means a new run."],
        list: { ordered: true, items: [
          "Fill a plain sample with your real chip portion and a full hot cheese serving.",
          "Pick it up by one end with a drink in your other hand.",
          "Walk a flight of stairs and sit down, then check for cheese over the divider.",
          "Wait as long as a fan would before finishing, and look at the base for softening.",
          "Adjust well depth or divider height, then place artwork on the outer walls of the template.",
          "Approve the proof and order formed trays for the first event."] } },
    ],
  },
  'paper-food-trays': {
    asks: [
      { q: "How light can paper food trays go before they fail?", a: "That depends on your portion weight and how customers pick the tray up. A small scoop of fries in a 4 by 3 tray can sit on a light board. A loaded portion of mac and cheese on a 7 by 5 cannot. Tell us the heaviest serving and we will name the lightest grade that still holds when lifted by one edge." },
      { q: "Which foods suit the smallest paper food trays?", a: "Single-serve sides and tasters: fries, onion rings, a sample of pulled pork, fried dough bites, a cookie and a napkin. They work best where the food is eaten in under a few minutes, close to where it was handed over. A heavy or saucy dish belongs in a bigger, stiffer tray." },
      { q: "How many paper food trays should we order for a festival weekend?", a: "Count serving windows rather than visitors. Estimate the busiest hour for each stand, multiply out across the trading day, then add a margin for dropped trays, double-ups and staff meals. Running out on day two is far worse than storing a box of spares, which keep well if they stay dry." },
      { q: "Do paper food trays nest well for fast grabbing at the counter?", a: "Yes, which is one reason they suit high-volume service. Formed trays nest in tall stacks that staff can peel from one at a time. Ask for a slight flare on the walls if your team works with gloves, since a flare makes the trays easier to separate." },
      { q: "Should paper food trays be printed when thousands are thrown away each day?", a: "A simple one or two color logo is worth it for brand recognition across a crowded event site. Full coverage artwork is harder to justify on a tray used for a minute. Spend on the board grade first, then add print if the budget allows." },
      { q: "Do paper food trays need the grease-resistant coating for dry snacks?", a: "Not always. Pretzels, popcorn and wrapped items can go on uncoated board. Fried food, buttered items and anything with a sauce need it. If one tray size serves both, coat it, as staff will not keep two stocks apart during a rush." },
      { q: "What happens when paper food trays get wet at an outdoor event?", a: "Light board softens quickly in rain or on a wet table. Keep cartons under cover, off the ground, and only bring out what the next hour needs. If your events are often outdoors in damp weather, step up one grade or add a coating to the outer face as well." },
      { q: "Can paper food trays be used as a plate under another container?", a: "Yes, they work as a carrier under a cup of chili or a small bowl, catching drips. In that case size the tray to the base of the container plus a little margin, and check the grade can carry the container weight when held from the side." },
      { q: "Will paper food trays hold a portion while being carried through a crowd?", a: "If the grade is right for the weight, yes. The failure is almost always a customer gripping one long edge while a partner takes a photo, which folds an underspecified tray. A sample loaded and held that way tells you more than any grade number." },
      { q: "Is there a difference between paper food trays and paperboard food trays?", a: "On our range, paper food trays are the light, small, high-volume option where cost per unit matters most. Paperboard food trays are the mid-weight format for larger portions that must keep shape through a whole meal. Pick by the portion, not by the name." },
    ],
    guide: [
      { h: "Picking the lightest grade that still works", body: [
        "These trays exist to be cheap enough that nobody worries about how many are used. That makes it tempting to go as thin as possible. The trouble is that a tray only slightly too light fails in front of the customer, and a dropped portion usually gets replaced at the vendor's expense.",
        "Use the table as a rough guide to where the floor sits, then let us confirm it against your real portion."],
        table: { head: ["Portion", "Typical footprint", "Grade advice"], rows: [
          ["Taster or sample bite", "4 by 3 in", "Lightest board is usually fine"],
          ["Small fries or onion rings", "5 by 4 in", "Light board with grease coating"],
          ["Fried dough or funnel cake piece", "6 by 5 in", "Step up one grade, sugar and oil add weight"],
          ["Pulled meat side with sauce", "6 by 4 in", "Coated, mid grade, hold for the sauce"],
          ["Mac and cheese or loaded side", "7 by 5 in", "Consider a paperboard food tray instead"]] } },
      { h: "Running thousands a day without waste", body: [
        "Volume is the whole point of this format, so the logistics matter as much as the tray. Most problems we hear about come from storage and handling on site rather than from the tray itself."],
        list: { items: [
          "Store cartons raised off the ground and under cover at outdoor sites",
          "Open one carton per stand at a time so the rest stay dry",
          "Keep one tray size per menu item to stop staff overloading small ones",
          "Use a slight wall flare if trays are pulled from a stack with gloves",
          "Count spares for drops, staff meals and double-tray requests",
          "Decide early whether simple one-color print is worth it"] },
        link: { before: "Event caterers buying large quantities can plan storage and phased delivery with our ", text: "wholesale packaging order planning guide", href: "/resources/wholesale-order-guide/", after: ", which covers forecasting and keeping stock in good condition." } },
      { h: "Ordering for a new event season", body: [
        "Because these trays are used in huge numbers, small changes to size or grade multiply quickly. Settle the details on a sample first."],
        list: { ordered: true, items: [
          "List every menu item that will go in a tray and weigh a full portion of each.",
          "Group items into as few sizes as possible without overfilling the small ones.",
          "Test plain samples by lifting each loaded tray by one edge.",
          "Choose coated or uncoated per size, based on what goes in it.",
          "Add a simple logo to the dieline template if print is in the plan.",
          "Approve the proof and schedule delivery ahead of the first event date."] } },
    ],
  },
  'paperboard-food-trays': {
    asks: [
      { q: "Are the corners on paperboard food trays glued or locked?", a: "Both are possible, and it is worth asking before comparing quotes. A glued corner joins two panels with adhesive, so a heavy portion pushing outward cannot spring it open. A locked or folded corner relies on the crease and tabs alone. For a full plate of food that sits through a meal, glued corners are the safer choice." },
      { q: "What weight of meal can paperboard food trays carry?", a: "They are meant for real meals rather than snacks: a burger with sides, a rice plate, a stack of wings, a sandwich and salad. Send us the loaded weight of your heaviest plate and we will match the caliper and corner build to it instead of guessing from the footprint." },
      { q: "Why do paperboard food trays split at the corners after a few minutes?", a: "Heat and moisture soften the board along the creases, and the weight of the food then pulls the fold apart. It rarely happens at handover. It happens ten minutes later when someone lifts the tray to clear it. Glued corners and a grease-resistant coating at the crease line are the fix." },
      { q: "Can paperboard food trays go back to the table after reheating?", a: "If the tray carries food under a heat lamp or in a warming cabinet, say so. Long warm holding dries and weakens board in a way a short handover never does, so we would suggest a heavier grade and a coating that copes with sustained warmth rather than a quick hot serve." },
      { q: "Do paperboard food trays work for dine-in and takeaway at the same restaurant?", a: "They do, which is part of their appeal for casual restaurants. Dine-in customers eat from them at the table and takeaway customers carry them out, sometimes under a cover. If both happen, size for the takeaway case, because that is where the tray is lifted, tilted and stacked in a bag." },
      { q: "How deep should paperboard food trays be for saucy dishes?", a: "Two inches of wall is a common ceiling for this format, and it is plenty for curry over rice, barbecue with beans or wings with sauce. A shallow 1 and a half inch wall suits drier plates. Pick the depth from the runniest sauce on the menu, not from the plate that looks best." },
      { q: "Can paperboard food trays be compartmented?", a: "Yes. A divider separates a main from a side, which keeps fries out of coleslaw juice and rice away from a wet curry. A divider also stiffens the floor, which helps the larger sizes carry their load without bowing." },
      { q: "What is the best way to compare paperboard food trays from two suppliers?", a: "Load both with the same plate, lift each from one short end, and wait the length of a meal. Look at the corners and the base. Caliper numbers on a quote tell you little on their own if one tray has glued corners and the other is folded." },
      { q: "Should paperboard food trays be white or kraft for a casual restaurant?", a: "White shows the food color better and lets printed artwork stay true. Kraft suits a rustic look but shows grease marks more. Both come grease-resistant. For a burger and sides menu, many restaurants choose white with a bold logo on the wall." },
      { q: "Do paperboard food trays stack once they are filled?", a: "Not well, as they are open trays. For takeaway, a lid, a sleeve or a box over the top lets you stack them in a bag. If you plan to stack loaded trays in a catering run, tell us, since the walls then have to carry weight as well as hold food." },
    ],
    guide: [
      { h: "Glued or folded: deciding the corner build", body: [
        "Two trays can be cut from the same board and still behave completely differently once loaded, because of how the corners are made. This is the single detail buyers miss when they compare prices line by line.",
        "Folded corners are faster to assemble and ship flat. Glued corners usually ship pre-formed and take more storage space, but they stay square under a full plate."],
        table: { head: ["Corner build", "Holds best under", "Trade-off"], rows: [
          ["Glued corners", "Heavy, saucy meals held for a full sitting", "Ships formed, takes more storage space"],
          ["Locked tab corners", "Mid-weight plates eaten quickly", "Staff fold during setup"],
          ["Simple folded corners", "Light, dry items only", "Can spring open under heat and weight"],
          ["Glued with a divider", "Main plus wet side on one tray", "Slightly more board, much stiffer floor"]] },
        link: { before: "Anyone weighing board grades against each other will find our ", text: "explainer on paperboard grades and caliper", href: "/resources/packaging-material-guide/", after: " useful before choosing a stock." } },
      { h: "What a paperboard tray spec should state", body: [
        "A clear specification stops a reorder arriving on a lighter board or a different corner. When we quote, these are the lines we want agreed in writing."],
        list: { items: [
          "Footprint and wall height, inside dimensions",
          "Caliper of the board, matched to your heaviest plate",
          "Corner construction: glued, locked or folded",
          "Grease-resistant coating, and whether it covers the creases",
          "Divider position, if any",
          "Shipped flat or pre-formed and nested"] } },
      { h: "Setting up a new menu on these trays", body: [
        "Casual restaurants often launch a menu and its packaging together. A few steps in order keep the trays from being the thing that holds up opening."],
        list: { ordered: true, items: [
          "Weigh a full portion of every dish that will be served on a tray.",
          "Group dishes into two or three tray sizes by footprint and sauce level.",
          "Ask for plain samples with the corner build you intend to use.",
          "Load them, wait the length of a meal, then lift each from one end.",
          "Put artwork on the wall panels of the dieline template and approve the proof."] } },
    ],
  },
  'sushi-trays': {
    asks: [
      { q: "How do I measure piece height for sushi trays?", a: "Measure the tallest piece you put in the set, usually a nigiri with a thick slice of fish or a roll standing on end, and measure it as plated rather than as made. Send that figure and the tray depth is set just above it, so the lid sits close and nothing can slide or tip." },
      { q: "Why is a deeper sushi tray worse than a shallow one?", a: "Space above the pieces lets them move. A tray carried at an angle from chiller to checkout gives every roll room to slide into the next, and the careful arrangement turns into a pile. A tray matched to piece height keeps them pinned under the lid, which is why depth is the first number to agree." },
      { q: "Do sushi trays need compartments for each piece?", a: "Not always. A tight set of rolls packed edge to edge holds itself. Mixed sets with nigiri, rolls and a ginger and wasabi corner benefit from a low divider or a folded rib so each item stays put. Tell us the set layout and we will suggest where a divider earns its place." },
      { q: "What lid goes on paperboard sushi trays?", a: "Usually a clear lid or film, because shoppers choose sushi by looking at it. The tray has to be drawn to fit that lid exactly. Send us the lid you use, or tell us we are supplying the whole set, so the rim dimensions match and the lid clicks or seals instead of floating." },
      { q: "How do sushi trays cope with chiller condensation?", a: "Cold, damp display cases and the trip from kitchen to chiller both put moisture into board. A coated food side protects against wet rice and sauces, and a coated outer face helps when trays sit on a wet shelf. Ask for both if your display case is humid." },
      { q: "Can sushi trays carry soy sauce sachets and chopsticks?", a: "Yes, if you plan a space for them. A small side pocket or a corner beside the pieces stops a sachet sitting on the fish. Do not slide them under the lid on top of the pieces, which marks the arrangement the customer is judging." },
      { q: "What color works best for sushi trays on a chiller shelf?", a: "Dark trays, black or deep red, make rice and fish look bright under display lighting. White trays look clean but can wash out pale fish. Kraft gives a natural look. Print the rim and visible edges, as the floor is covered by the food." },
      { q: "Will one sushi tray size work for 6, 8 and 12 piece sets?", a: "Rarely well. Putting six pieces in a tray made for twelve leaves gaps for sliding, which is exactly the failure to avoid. Order a size per set, or design the smaller sets around a divider that closes the gap." },
      { q: "How long can sushi sit in sushi trays on display?", a: "That is a food safety question for your own process, not a packaging one. What the tray must do is hold its shape and keep the arrangement in place for the whole display time. Tell us the longest time a tray sits in the chiller so we can choose the board and coating for it." },
      { q: "Are sushi trays different from sushi boxes?", a: "Yes. A sushi tray is an open base that relies on a separate lid or film for closure and display. A sushi box is a closed format, often with its own window or lid. Supermarkets and grab-and-go chillers lean toward trays with clear lids; delivery leans toward boxes." },
    ],
    guide: [
      { h: "Sizing the tray to the set, not the set to the tray", body: [
        "Kitchens often buy a standard tray and then train staff to make pieces that fit it. That works until the menu changes, and it means the fish is cut to suit the packaging. Sizing the tray around the pieces you actually make is better, and every run here is cut to your dimensions anyway, with no stock sizes to fall back on.",
        "The table shows how different sets push the dimensions."],
        table: { head: ["Set type", "Height driver", "Layout tip"], rows: [
          ["Maki rolls only", "Roll diameter on its side", "Pack edge to edge, no divider needed"],
          ["Nigiri selection", "Thickest fish slice over rice", "Low rib to stop pieces toppling"],
          ["Mixed roll and nigiri", "Tallest nigiri", "Divider between the two types"],
          ["Uramaki with heavy topping", "Topping height, not the roll", "Allow for sauce and garnish"],
          ["Party platter", "Tallest single piece across many", "Several sections, two-hand carry"]] },
        link: { before: "If the set needs a closed carton for delivery instead of a lidded tray, look at our ", text: "lidded sushi boxes for delivery orders", href: "/sushi-boxes/", after: " and compare the two formats side by side." } },
      { h: "Chiller and display checklist", body: [
        "Sushi trays are judged through the lid, in cold and damp conditions, often under strong light. These are the details that decide how they look on day one of the display."],
        list: { items: [
          "Tray depth set a little above the tallest piece",
          "Rim drawn to fit your clear lid or film exactly",
          "Coated food side for wet rice, plus outer coating for a humid case",
          "Space set aside for ginger, wasabi and sachets",
          "Tray color chosen for how the fish reads under display lighting",
          "Front edge print visible when trays are stacked in rows"] } },
      { h: "Bringing a new sushi set into the chiller", body: [
        "A new set or a new store layout is the time to fix the tray. Test it in the actual case, because display conditions are what find the problems."],
        list: { ordered: true, items: [
          "Plate the set and measure its tallest piece and its full footprint.",
          "Ask for plain samples at that depth, with your lid if you use one.",
          "Fill a sample, close it, and carry it at an angle the way staff do.",
          "Leave it in the chiller for your longest display time and check the base.",
          "Approve artwork for the rim and walls on the dieline template, then the proof."] } },
    ],
  },
  'birthday-candle-packaging': {
    asks: [
      { q: "How do you keep thin candles straight in birthday candle packaging?", a: "With a simple tray, divider or slotted card inside the pack, so each candle sits parallel and supported along its length. A loose box lets them lean and press on each other, and wax that thin bends under very little pressure, especially in a warm stockroom. A bent candle will not stand in a cake, so the support is not optional." },
      { q: "Should birthday candle packaging have a window?", a: "Usually, yes. Shoppers pick candles by color and by count, and a window shows both without the pack being opened. Keep the window over the candles rather than the tray edge, and make sure the window board around it is stiff enough not to bow." },
      { q: "How do I size birthday candle packaging for a count of 24 versus 12?", a: "Length follows the candle and stays the same. The count changes the width, and sometimes the number of rows. Send the candle diameter and length and how many you pack, and we will lay out the rows so the pack is not wide and flimsy for a large count." },
      { q: "Can birthday candle packaging include holders or a number candle?", a: "Yes, but each extra item needs its own space. Plastic holders loose in the box rattle and scratch candles. A tray with a small well for holders, or a separate pocket for a number candle, keeps the pack tidy and stops the extras crushing the thin candles." },
      { q: "Will birthday candles soften or bend in summer storage?", a: "Thin wax is sensitive to heat. Packs left in a hot warehouse or a sunny shop window can let candles droop inside, even with support. A tray holding them straight helps a lot, but storage still matters. Keep stock cool and away from windows." },
      { q: "Does birthday candle packaging need to hang on a peg?", a: "Party supply stores often hang candles on peg hooks near the checkout or in the party aisle. If so, add a hang tab to the dieline. Tell us whether the pack hangs or stands, because a hanging pack must keep the candles from sliding down to one end." },
      { q: "What artwork works on small birthday candle packaging?", a: "Big, simple graphics: the count in large numerals, a strong color swatch matching the candles, and a short name. The pack is small and bought on impulse, so fine print and long copy are wasted. Leave room near the window for the count." },
      { q: "What board is used for birthday candle packaging?", a: "Typically 12pt to 14pt board, which is enough for a light pack, with the tray or divider doing the job of keeping the candles straight. A heavier outer board does not stop bending if the candles are loose inside." },
      { q: "Can birthday candle packaging be sold in a multipack or party bundle?", a: "Yes. A bundle with candles, holders and a cake topper can share one outer box with separate sections. Keep each section to its own content so the thin candles never share space with heavier items." },
      { q: "Do sparkler or spiral candles need different birthday candle packaging?", a: "Spiral and novelty candles are often thicker or shaped, and sparkler-style candles have a wire core. They need their own sizing. Send a sample of each type you sell, because one pack drawn for plain thin candles rarely fits the others well." },
    ],
    guide: [
      { h: "Inner supports for thin wax", body: [
        "Loose candles lean, so something inside the pack has to hold them. The choice is which kind. Each option suits a different pack size and a different way of being displayed.", "Our view: for most party shops a slotted card is enough up to a dozen candles, and anything larger deserves a folded tray. Spending on a heavier outer board instead of an inner support is the most common mistake we see, and it does nothing for a candle that is free to lean."],
        table: { head: ["Support type", "Best for", "Note"], rows: [
          ["Slotted card insert", "Single row of 12 or fewer", "Cheap, keeps spacing even"],
          ["Folded tray with ridges", "Two rows or larger counts", "Stops rows pressing together"],
          ["Sleeve around a card", "Hanging packs on a peg", "Holds candles at both ends"],
          ["Tray with a holder well", "Candles sold with holders", "Separates the plastic from the wax"]] },
        link: { before: "Retailers designing their first candle tray can read our ", text: "guide to choosing a packaging insert", href: "/resources/packaging-insert-guide/", after: " to compare card, folded and fitted options." } },
      { h: "What to send for a candle pack quote", body: [
        "Candle packs are small and fiddly, and a few millimeters change whether candles sit snug or roll. These are the facts that let us draw the right layout first time."],
        list: { items: [
          "Candle length and diameter, measured on a real candle",
          "Count per pack and any extras such as holders",
          "Hang on a peg or stand on a shelf",
          "Window position and size",
          "Where the pack is stored before it reaches the shop",
          "Any novelty or spiral candles that need their own size"] } },
      { h: "From first sample to party aisle", body: [
        "These packs are cheap items in large counts, so it is worth testing a plain sample before paying for print and finishes like spot UV or foil.", "Production runs 3 to 5 business days after artwork approval, with 5 to 7 business days in transit, so leave time for one round of sample changes before a store reset or a new party range goes on the shelf."],
        list: { ordered: true, items: [
          "Send candles of each type and the count for every pack.",
          "Check a plain sample with candles inside: shake it gently, then hang or stand it.",
          "Confirm the window shows both count and color clearly.",
          "Place the large count numeral and color swatch on the dieline template.",
          "Approve the proof, then store delivered stock somewhere cool."] } },
    ],
  },
  'birthday-cookie-boxes': {
    asks: [
      { q: "How much space above the icing do birthday cookie boxes need?", a: "Enough that the lid never touches the highest point of decoration, even if the box is tilted or pressed in a bag. Measure your tallest piped detail, such as a raised name or a sugar flower, then add a small clearance. Send us that height and the box depth is set from it, not from the cookie thickness." },
      { q: "Can birthday cookie boxes hold one large cookie and several small ones together?", a: "Yes, with an insert that gives each cookie its own space. A large center cookie with a name and smaller number or balloon cookies around it is a common birthday set. Loose in one tray, the small ones slide into the big one and chip its icing. Send us the layout and we will draw the cavities." },
      { q: "Do birthday cookie boxes need a window?", a: "Almost always. Decorated cookies are bought and gifted on looks, and a window lets the recipient see the name and design before opening. Place it over the main cookie rather than centered on the lid, so the window shows the decoration instead of an empty corner." },
      { q: "Will butter from the cookies mark birthday cookie boxes?", a: "Shortbread and butter-rich sugar cookies can leave oil marks on uncoated board over a day or two. A grease-resistant base, or a glassine or parchment sheet under the cookies, keeps the box clean. Tell us your recipe type and how long the boxes sit before they are given." },
      { q: "How do bakers ship birthday cookie boxes without breaking the cookies?", a: "Hold each cookie flat and still with an insert or a snug cavity, keep icing clear of the lid, then pack the cookie box inside a shipping carton with padding. The cookie box presents; the outer carton protects. Asking a decorated box to survive a courier alone is where breakage usually starts." },
      { q: "Can birthday cookie boxes be personalized for each child?", a: "The box can carry a generic birthday design with a space on the lid for a sticker or tag with the name. Most bakers find that more practical than printing each name, because the cookie inside is already personalized. Plan the label area on the dieline so it does not sit over the window." },
      { q: "What size birthday cookie boxes suit a single 4 inch cookie?", a: "Allow room for the cookie plus a small margin on every side so it can be lifted out without touching icing. Shallow and wide is the shape. Send the cookie diameter, the icing height and whether it sits on a card or in a cavity, because those change the inside dimensions." },
      { q: "Should birthday cookie boxes be heat sealed or taped?", a: "Many bakers heat seal each cookie in a clear bag first, then box it. That protects freshness and lets the box focus on presentation. If cookies go in unbagged, a tuck lid with a small seal sticker shows the box has not been opened." },
      { q: "Can party favors share birthday cookie boxes with the cookies?", a: "Small flat favors like a sticker sheet or a thank-you card can sit under the insert or in a side slot. Anything heavier should go elsewhere. Hard toys moving against royal icing will scratch it on the way home." },
      { q: "Do birthday cookie boxes work for cookie decorating kits?", a: "Yes, with a different layout. A kit holds plain cookies plus icing bags and sprinkles, so the height is set by the icing bags rather than by decoration. Tell us which version you sell, finished cookies or kits, because the inner layout is completely different." },
    ],
    guide: [
      { h: "Layouts for the common birthday sets", body: [
        "Decorated cookie bakers sell a handful of set types again and again. Each one needs a different inside, and most icing damage comes from forcing one layout to carry them all.",
        "Start from the set you sell most and order that size first."],
        table: { head: ["Cookie set", "Inside layout", "Depth set by"], rows: [
          ["Single large name cookie", "One flat bed, cookie centered under the window", "Raised lettering"],
          ["Name cookie with small companions", "Center cavity plus side cavities", "Tallest companion piece"],
          ["Dozen matching favor cookies", "Two or three rows with separators", "Piped details on each"],
          ["Age number set", "Cavities shaped to the numerals", "Thickest numeral with icing"],
          ["Decorating kit", "Plain cookies plus a channel for icing bags", "Icing bag diameter"]] } },
      { h: "Questions to settle before artwork", body: [
        "Clearance over the icing is the obvious one. This list covers the decisions people forget until the proof."],
        list: { items: [
          "Tallest decoration height, measured on your most elaborate cookie",
          "Bagged or unbagged cookies inside the box",
          "Window placement, centered over the main cookie",
          "A blank area for a name sticker or gift tag",
          "Grease-resistant base or a parchment sheet for butter-rich recipes",
          "Whether boxes ship by courier, which calls for an outer carton"] },
        link: { before: "Window size and placement affect both stiffness and display, so see the window section of our ", text: "guide to packaging finishes and windows", href: "/resources/packaging-finishes-guide/", after: " before you fix the lid design." } },
      { h: "Ordering for a birthday cookie business", body: [
        "Many cookie bakers sell through custom orders and party events, so the box often needs to work across many designs. A few steps make one box design last."],
        list: { ordered: true, items: [
          "Pick the two or three set layouts you sell most.",
          "Measure the tallest decoration across a full week of orders, not one cookie.",
          "Ask for plain samples and check the lid with your most elaborate design.",
          "Keep lid artwork generic enough to suit any birthday theme, with space for a name.",
          "Approve the proof and store flat stock somewhere dry, away from the oven."] } },
    ],
  },
  'birthday-gable-boxes': {
    asks: [
      { q: "How strong should the handle on birthday gable boxes be?", a: "Stronger than the contents suggest. A box of cupcakes or favors is light, but a child swings it, drags it, hangs it on a chair and hands it to a sibling. The handle die should be reinforced for that treatment. We suggest 16pt board with a reinforced handle as a starting point for this format." },
      { q: "What fits in a 6 by 4 by 4 inch birthday gable box?", a: "A cupcake with a small treat bag, a slice of cake in a wrapper, a handful of wrapped sweets with a small toy, or a sandwich and juice carton for a party lunch. Send what goes in your box and we will adjust the size, because a box that feels half empty disappoints a child more than an adult." },
      { q: "Do birthday gable boxes close securely without tape?", a: "A gable top locks by folding the two roof panels together through the handle, so it closes without tape. If the box will be carried around a venue, a small sticker across the lock stops curious hands opening it on the way home and losing the contents." },
      { q: "Can birthday gable boxes be filled ahead of the party?", a: "Yes, which is one of their advantages. Boxes can be built and filled the day before and set out in rows. Keep anything perishable out until the morning, and store filled boxes somewhere cool so chocolate does not melt and icing stays firm." },
      { q: "Can each child's name go on birthday gable boxes?", a: "The easiest way is a printed box with a clear name panel on the side, filled in with a marker or a sticker. Printing each name is rarely worth it for a party of twenty. A name panel also stops children arguing over whose box is whose." },
      { q: "What should change on birthday gable boxes for toddler parties?", a: "Mostly the contents and the handling. Toddlers drop, chew and sit on things, so keep small loose items out of the box and choose a lower box they can hold without dragging it. Tell us the age group and we can trim the height and keep the handle within reach of a small hand." },
      { q: "What artwork suits birthday gable boxes?", a: "Bright, high-contrast colors and bold shapes. Parents choose them and children judge them in a second. Put the main graphic on the two big side panels, which face out when the box is carried, and keep the roof simple because folds break up artwork there." },
      { q: "Can party venues order birthday gable boxes in their own branding?", a: "Yes. Soft play centers, bowling alleys and party venues often order a branded gable box used for every party they host. A neutral, colorful design with the venue name works across themes and keeps one stock rather than many." },
      { q: "Do birthday gable boxes ship flat?", a: "Yes, flat-packed and glued along one seam, then folded into shape on the day. Flat stock takes little room in a party supply store room. Folding a stack of gable boxes takes a few minutes, so leave time for it before guests arrive." },
      { q: "Can birthday gable boxes carry hot food at a party?", a: "They are best for cold or room temperature treats and favors. Hot, greasy food like chicken nuggets needs a grease-resistant board or a liner. For a hot party meal, a compartmented party food box usually works better than a gable box." },
    ],
    guide: [
      { h: "What goes in them, and how that changes the box", body: [
        "Gable boxes at a birthday do several different jobs: a goody bag replacement, a lunch carrier, a cake slice take-home. The contents change the height and whether you need a grease-resistant board, but the handle strength should stay high whatever the box holds.",
        "Here are the most common uses we see."],
        table: { head: ["Use", "Typical contents", "Specification point"], rows: [
          ["Goody box at the door", "Sweets, small toy, sticker sheet", "Strong handle, bright side panels"],
          ["Party lunch carrier", "Sandwich, fruit, juice carton", "Taller box for the juice, clean board"],
          ["Cake slice to take home", "Wrapped slice of birthday cake", "Flat base, grease-resistant inside"],
          ["Venue branded favor", "Venue treat plus a voucher", "One design across many party themes"]] },
        link: { before: "When the party menu is a full meal rather than treats, compare these with our ", text: "compartmented birthday party food boxes", href: "/birthday-party-food-boxes/", after: ", which keep wet and dry food apart." } },
      { h: "Handle and build checklist", body: [
        "Handles are where gable boxes fail at parties. These points decide whether the box makes it home in one piece.", "In our experience the handle tears at the corner of the cutout, where the board is weakest, so the shape of that cutout matters as much as the board weight. Rounded ends spread the pull; sharp square corners start a tear."],
        list: { items: [
          "Reinforced handle die rather than a plain cutout",
          "Board heavy enough for swinging, not just for the contents",
          "A roof lock that holds without tape",
          "A sticker or seal across the lock if contents could fall out",
          "Side panels kept for the main artwork",
          "Name panel on one side if boxes are personalized by hand"] } },
      { h: "Planning boxes for a party season", body: [
        "Party supply shops and venues often stock gable boxes for months at a time. A clear order sequence keeps one design serving many parties."],
        list: { ordered: true, items: [
          "List what goes into each box type you sell or hand out.",
          "Check the tallest item, often a juice carton or a cupcake with frosting.",
          "Test a plain sample by filling it and swinging it by the handle.",
          "Design bright side panels and a simple roof on the dieline template.",
          "Approve the proof and keep stock flat and dry until it is folded."] } },
    ],
  },
  'birthday-party-food-boxes': {
    asks: [
      { q: "How many compartments should birthday party food boxes have?", a: "Two or three is usually right for a child's party plate: a main like nuggets, a sandwich or a slice of pizza, a side like fruit or carrot sticks, and a small treat. More sections make each one too small for little hands to get food out of. Tell us the menu and we will place the dividers around it." },
      { q: "What size should birthday party food boxes be for young children?", a: "Smaller than an adult lunch box, sized to a child's portion. An oversized box looks empty and encourages overfilling, which is how you end up with half-eaten food everywhere. Send the menu and the age range, and we will size the box to what a child that age actually eats." },
      { q: "Do birthday party food boxes need a grease-resistant base?", a: "If anything fried or buttery goes in, yes. Nuggets, fries, sausage rolls and pizza all leave oil on board, and a stained box looks messy on a party table. Cold sandwiches and fruit alone do not need it. Most party menus include at least one fried item, so most boxes end up with the coated base." },
      { q: "Can birthday party food boxes be prepared hours before the party?", a: "Yes, that is the usual way. Venues and parents fill boxes in advance and set them out. Keep wet items like fruit and dips in their own section so they do not soak sandwiches over the waiting time, and keep filled boxes cool and covered." },
      { q: "How do venues stack filled birthday party food boxes?", a: "A box with a closing lid stacks cleanly, a few high, on a trolley or tray. Open boxes cannot be stacked once filled. If your kitchen prepares many boxes for back-to-back parties, ask for a lidded version so filled boxes can be stacked and wheeled out." },
      { q: "Can birthday party food boxes match a party theme?", a: "Themed artwork is what parents buy them for. A party venue running many themes can choose a bright, neutral design used for all parties, or several themed versions. Keep the theme on the outside walls and lid, where children see it when the boxes are handed out." },
      { q: "What drinks fit with birthday party food boxes?", a: "A juice carton or small bottle is usually handed out separately. If it must sit in the box, plan an upright slot for it, because a carton lying on its side leaks onto the food. That slot changes the box height, so mention it at the start." },
      { q: "Can allergen information go on birthday party food boxes?", a: "You can print a blank panel where staff write or tick allergen notes, or leave space for a sticker. Printing fixed allergen claims is risky when the menu changes. A writable panel lets the kitchen mark a nut-free or gluten-free box clearly for a specific guest." },
      { q: "Are birthday party food boxes suitable for adults at the same party?", a: "They are sized for children, so adults usually need a larger box or a plate. Some venues order one child size and one adult size in the same design. That keeps the table looking matched while giving adults a realistic portion." },
      { q: "Should birthday party food boxes have handles?", a: "A handle helps children carry their box to a seat, but a gable or handle box changes how food sits inside and makes compartments harder. For food eaten at the table, a flat tray-style box with a lid is easier to fill and to eat from." },
    ],
    guide: [
      { h: "Building the box around a party menu", body: [
        "Party menus mix wet and dry food in small quantities, which is exactly why the dividers matter. The table maps common menus to a sensible layout.",
        "Take your most popular package and start there. Venues with several packages often need two box layouts, not five.", "One more thing parents notice: a box that opens flat on the table works better for small children than one they have to dig into. Keep compartment walls low enough that a four year old can reach the bottom of every section."],
        table: { head: ["Party menu", "Compartments", "Base"], rows: [
          ["Nuggets, fries, fruit", "Three: main, fries, fruit", "Grease-resistant"],
          ["Sandwich, crisps, cookie", "Two: sandwich, snacks", "Plain board is fine"],
          ["Pizza slice and salad sticks", "Two, with a wide main section", "Grease-resistant"],
          ["Hot dog, corn, treat", "Three, long main section", "Grease-resistant"],
          ["Picnic style with a carton", "Two plus an upright drink slot", "Plain or coated by menu"]] },
        link: { before: "For older children or adult guests, a plainer option worth comparing is our range of ", text: "natural kraft lunch boxes with lids", href: "/kraft-lunch-boxes/", after: ", which carry larger portions." } },
      { h: "What venues and caterers should specify", body: [
        "Dividers come first on this format. These are the other details that make a party box practical on the day."],
        list: { items: [
          "Child-sized portions for the age group you cater to",
          "Divider layout matching each menu package",
          "Grease-resistant base if any fried food is served",
          "A lid if filled boxes are stacked or moved on trolleys",
          "Writable panel for names or allergen notes",
          "Theme artwork on the walls and lid, not the inside floor"] } },
      { h: "From menu to first party", body: [
        "Party venues usually launch new menus or themes on a fixed date. Work backward from it."],
        list: { ordered: true, items: [
          "Write down each menu package and the portion per child.",
          "Decide the compartment layout for each package and group them into as few box types as possible.",
          "Test a plain sample: fill it, wait the usual prep time, then check for soaking between sections.",
          "Add theme artwork and the writable panel to the dieline template.",
          "Approve the proof; production is 3 to 5 business days after approval, then 5 to 7 business days in transit."] } },
    ],
  },
  'christmas-boxes': {
    asks: [
      { q: "Why should seasonal gift boxes be one grade heavier than our usual boxes?", a: "Because peak shipping weeks are rougher on parcels. Carrier volumes climb and parcels get handled more roughly, so a box that survives the quiet months can crush or split at peak. Moving up one board grade for seasonal runs is a simple way to protect the gift without redesigning the box." },
      { q: "When should we order seasonal gift boxes for a busy retail period?", a: "Earlier than feels necessary. Printers fill up ahead of peak gifting periods, and artwork approval often takes longer than planned when marketing teams are busy. Production is 3 to 5 business days after approval with 5 to 7 business days in transit, so the approval date is the one to plan around." },
      { q: "Can seasonal gift boxes use the same dieline as our everyday boxes?", a: "Often, yes. Keeping the same structure and only changing the artwork and board grade saves time and keeps your packing process the same. Send the existing dieline or a sample box and we will quote the seasonal version against it." },
      { q: "What sizes of seasonal gift boxes sell most?", a: "Larger sizes tend to sell more in gifting periods, because people buy sets and bundles rather than single items. If you sell gift sets, plan a larger box for the bundle in addition to your everyday size, rather than squeezing several items into the small one." },
      { q: "Should seasonal gift boxes have a ribbon, tag or bow area?", a: "If the box is sold as ready to give, a tag area or a ribbon slot adds a lot. Leave a clear space on the lid for a gift tag, or ask for slots that hold a ribbon in place. Plan it on the dieline before artwork so the print does not sit under the tag." },
      { q: "Can seasonal gift boxes be used for corporate gifting too?", a: "Yes. Many businesses use the same printed box for staff gifts, client gifts and retail sales in the same period. Keep the design general enough to suit all three, or print a small run with a company logo alongside the retail version." },
      { q: "What finishes make seasonal gift boxes feel premium?", a: "Foil stamping and soft-touch lamination are the usual choices, with spot UV for contrast on a logo. Pick one or two. Heavy finishes on every panel add cost and can look busy. A single foil detail on the lid often does more than full coverage." },
      { q: "How do seasonal gift boxes survive being stacked in a warehouse?", a: "Seasonal stock is often stored in tall stacks for weeks before peak sales. A heavier board resists crushing, and so does keeping stock dry and stacking cartons on pallets rather than on the floor. Tell us the stack height so we can check the grade against it." },
      { q: "Can we order seasonal gift boxes in several designs in one run?", a: "Yes, several artwork versions on the same structure is common for seasonal ranges. Each version has its own proof. Keep the dieline the same across designs so your packing team does not have to switch box styles mid-shift." },
      { q: "What happens to leftover seasonal gift boxes after the period ends?", a: "Plan for it before you print. A design built around a color and pattern rather than a date or event can be sold the following year or reused for other gifting. A date-specific design is wasted stock once the moment passes." },
    ],
    guide: [
      { h: "Picking the grade for peak handling", body: [
        "The facts behind this product are simple: busy shipping weeks bring rougher handling, and the box should be built for that. What changes is how much heavier to go, which depends on what you ship and how.",
        "Use your current everyday box as the baseline and step up from there.", "If your everyday box already sits at the heavy end of the range, the better step is often a stronger outer shipper rather than an even heavier gift box, which keeps the retail box looking the same on the shelf."],
        table: { head: ["What you ship", "Everyday build", "Seasonal step up"], rows: [
          ["Light gift item, retail only", "Light folding carton", "Next board grade up"],
          ["Gift set with several items", "Mid-weight carton with insert", "Heavier board, fitted insert kept"],
          ["Gifts mailed direct to customers", "Carton inside a shipper", "Heavier carton and a stronger outer shipper"],
          ["Gifts stored for weeks before sale", "Standard grade", "Heavier grade to resist stacking"]] } },
      { h: "Design choices that work beyond one season", body: [
        "Seasonal ranges get printed in a hurry and then sit in storage. A few design decisions make the stock useful for longer and easier to handle."],
        list: { items: [
          "Patterns and colors rather than dates or event names",
          "One structure across all seasonal designs",
          "A clear tag area or ribbon slot on the lid",
          "One or two finishes, not every option at once",
          "A logo version for corporate orders printed in the same run",
          "Heavier board grade agreed before artwork starts"] },
        link: { before: "Retailers buying several designs at volume can plan storage and delivery stages with our ", text: "article on ordering custom packaging in bulk", href: "/blog/how-to-order-custom-packaging-in-bulk/", after: " before booking the run." } },
      { h: "Timeline for a seasonal gift range", body: [
        "Seasonal work fails on time more often than on quality. Lock the steps in order and start well before the date the boxes are needed on the shelf."],
        list: { ordered: true, items: [
          "Confirm the sizes, including a larger bundle size, and the heavier grade.",
          "Send existing dielines or samples so the structure stays familiar.",
          "Approve artwork for every design version, with tag areas marked.",
          "Sign off the proofs and allow 3 to 5 business days of production.",
          "Allow 5 to 7 business days of transit, then store stock dry and palletized."] } },
    ],
  },
  'corporate-gift-boxes': {
    asks: [
      { q: "How do corporate gift boxes handle a different name for each recipient?", a: "Send the recipient list early so the personalized area can be planned into the artwork and proof. The name usually sits on the lid or on a card inside. Keep the personalized area separate from foil or embossing, as those are set across the whole run while the name changes on each box." },
      { q: "What insert works best in corporate gift boxes holding several items?", a: "A fitted insert cut to the profile of each item, so a bottle, a notebook and a pen each sit in their own cavity. It stops items knocking together and makes the opening feel arranged. Send the actual items, not just their dimensions, because shapes like bottle necks and pen clips matter." },
      { q: "Can corporate gift boxes be shipped direct to remote employees?", a: "Yes, but a rigid gift box should travel inside a plain shipping carton. The gift box is the presentation; the outer carton takes the knocks. Sending rigid boxes alone through a courier risks dented corners on the one box that cannot be replaced from the run." },
      { q: "How do we handle late additions to a corporate gift boxes list?", a: "Order spares within the original run. People join the list late, addresses change, and one or two boxes get damaged. A few extra boxes from the same run look identical; a later short run may not match exactly and takes time you may not have before the send date." },
      { q: "Do corporate gift boxes need a magnetic closure?", a: "A magnetic flap gives a satisfying opening and lets the box be reused, which recipients appreciate. A lift-off lid with a ribbon pull is a classic alternative. Both are rigid box options; choose by the feel you want rather than by strength, since both hold well." },
      { q: "Should the company logo on corporate gift boxes be foil or printed?", a: "Foil or embossing reads as premium and works well on a dark or textured wrap. Printing suits full-color logos and gradients. Many companies foil a simple logo on the lid and keep color printing inside or on the card. One strong treatment usually beats several." },
      { q: "Can corporate gift boxes include a printed message card?", a: "Yes, and it is the easiest place for a personal note from leadership or a per-recipient message. Plan a slot in the insert so the card sits flat on top of the items and is the first thing seen when the lid lifts." },
      { q: "How are corporate gift boxes delivered for packing?", a: "Rigid boxes ship pre-assembled and nested where possible, so they take more space than flat cartons. Plan the room for packing day, and if the team is packing hundreds of boxes, ask us to deliver inserts and lids grouped so packing runs in one pass." },
      { q: "What wrap paper suits corporate gift boxes for a law firm or bank?", a: "Linen-finish or textured wraps in a dark, plain color with a small foil logo look reserved and expensive. Soft-touch laminated wraps feel modern. Bright full-color wraps suit tech and consumer brands better. Match the wrap to how the company presents itself to clients." },
      { q: "Can recipients reuse corporate gift boxes?", a: "A rigid box with a magnetic or lift-off lid is often kept for storage, which keeps your logo in their office long after the gift is used. Avoid putting the event name or year on the lid if you want the box kept and reused." },
    ],
    guide: [
      { h: "Matching the box to the kind of send", body: [
        "Corporate gifting covers very different occasions, from a welcome kit for new hires to a thank-you for top clients. The box, insert and finish should follow the occasion, not a default premium spec.",
        "The table shows how common sends tend to be built."],
        table: { head: ["Send", "Usual contents", "Box choice"], rows: [
          ["New hire welcome kit", "Notebook, bottle, pen, branded apparel", "Rigid box, multi-cavity insert, logo print"],
          ["Client thank-you", "Premium food or drink item and card", "Textured wrap, foil logo, magnetic flap"],
          ["Event speaker or award gift", "Single keepsake item", "Small rigid box, fitted insert, emboss"],
          ["Remote team gift", "Snacks and small branded items", "Rigid box inside a plain shipper"],
          ["Partner or board gift", "High-value item with a letter", "Lift-off lid, card slot, restrained design"]] },
        link: { before: "If you are deciding between foam, board and pulp for the cavities, our ", text: "article on how inserts protect products", href: "/blog/how-packaging-inserts-protect-and-present-products/", after: " walks through each option." } },
      { h: "Details to agree before the run", body: [
        "Corporate sends run against a fixed list and a fixed date. These are the details we want settled in writing, so nothing changes once the run starts."],
        list: { items: [
          "Final item list with a physical sample of each piece",
          "Recipient count plus agreed spares",
          "Personalization data and where the name appears",
          "Closure: magnetic flap, lift-off lid or ribbon pull",
          "Wrap paper and logo treatment",
          "Whether boxes ship to one office or go out direct in outer cartons"] } },
      { h: "Working back from the send date", body: [
        "The send date is fixed and the list is fixed, so the plan has to be too. Every rigid box is made to order and each step depends on the one before."],
        list: { ordered: true, items: [
          "Collect every item that goes in the box and send samples for the insert.",
          "Confirm the recipient list size and add spares for damage and late additions.",
          "Send personalization data early so the variable area is reserved on the artwork.",
          "Approve a prototype for finish and fit, then sign the proof.",
          "Allow 3 to 5 business days of production and 5 to 7 business days in transit.",
          "Pack in one pass with grouped inserts and lids, then ship in outer cartons."] } },
    ],
  },
}
