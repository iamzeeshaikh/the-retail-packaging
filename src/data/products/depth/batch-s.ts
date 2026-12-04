import type { DepthMap } from './index'

export const depthS: DepthMap = {
  'soap-bar-labels': {
    asks: [
      { q: "Do soap bar labels stick better on a cured bar than a fresh one?", a: "Yes, noticeably. A bar straight off the cutting table is still sweating moisture and the surface shifts slightly as it hardens, so any label laid on it is fighting a moving target. After a full cure the face is drier and more stable. If you must label fresh bars for a market date, use a band that wraps the bar instead of a spot label glued to the face." },
      { q: "How wide should a band style soap bar label be?", a: "Wide enough to carry your name and the legally needed copy on the front, and narrow enough to leave most of the bar on show, since the bare soap is the reason for this format. On a typical rectangular bar that usually means a band covering roughly the middle third. Send the bar dimensions and we will set the band width and overlap on the dieline." },
      { q: "Where should the seam go on a wraparound soap bar label?", a: "On the back or the underside, never on the front face. The overlap is where the band is glued to itself, and it is the one place a customer sees a join. Placing it on the base also means the bar sits on it, which helps hold the band closed while the bar is on a shelf or in a basket." },
      { q: "Can soap bar labels go on a round or oval bar?", a: "A spot label on a curved bar is the hardest version of this job, because the face is both oily and domed and the label edges try to lift. A narrow band that circles a round bar works better, or a flat label on the one flat face if the bar has one. Tell us the shape and we will say which holds." },
      { q: "Will an embossed or stamped soap bar take a label?", a: "Only around the stamp, not on it. A label laid over a pressed logo bridges the dips and lifts within days. Most makers with a stamped bar want the stamp seen anyway, so a band that runs below or beside it is the usual answer. Measure the flat area left over and size the label to that, not to the whole face." },
      { q: "What adhesive do soap bar labels need if they go straight on the soap?", a: "A high-tack permanent adhesive, and even then the result depends on the bar. Oily, high superfat bars and bars with a lot of butter are the hardest surfaces to hold. Wipe the face with a dry cloth before applying, press the label down firmly with a squeegee or thumb, and leave the bars to sit before packing them." },
      { q: "Can customers remove soap bar labels before use without a mess?", a: "A paper band slides off cleanly, which is one reason makers prefer it. An adhesive label stuck to the soap tends to tear and leave a patch of glue that the customer then washes off in the first use. If the bar is sold naked and the customer will peel the label, a band is the kinder choice." },
      { q: "Should soap bar labels be paper or film?", a: "For a band, uncoated or textured paper suits the handmade look and holds a glue line well. For a label stuck on the bar face, film handles the oily surface and any moisture from a damp shelf better than paper does. Film also resists the glycerin that some bars draw out of the air in humid rooms, which would stain paper." },
      { q: "Do soap bar labels survive a humid bathroom shelf?", a: "That depends on the bar more than the label. Handmade soap is rich in glycerin and pulls moisture from humid air, so a bar in a steamy room can feel tacky and wet the label from below. Film faces and laminated paper cope far better than plain paper. For bars sold in spa or bathroom displays, ask for a film face." },
      { q: "How small can soap bar labels go on guest or sample bars?", a: "Small guest bars are a common use, and there the label is often just a logo and a scent name. A tiny spot label on a little bar has very little glue area to hold with, so a slim band is again the safer build. Keep type at a size that reads at arm's length, which limits how much copy fits." },
    ],
    guide: [
      {
        h: "Band, spot label or wrap on an unwrapped bar",
        body: [
          "If you sell soap mostly naked, you are choosing between three ways of putting your name on it. A spot label glues to the bar face. A band circles the bar and glues to itself. A wrap covers most or all of the bar. The first looks the cleanest in a photo and gives the most trouble in practice, because the adhesive is fighting an oily surface that is still changing shape.",
          "Our honest preference for this format is the band. It never relies on the soap as a gluing surface, it carries more print than a spot label of the same width, and it slides off cleanly when the customer is ready to use the bar.",
        ],
        table: {
          head: ["Option", "How it holds", "Where it makes sense", "Main drawback"],
          rows: [
            ["Spot label on the bar face", "Adhesive on soap", "Fully cured, low oil bars with one flat face", "Edge lift as the bar sweats or shrinks"],
            ["Paper band around the bar", "Glued to itself at an overlap", "Most naked bars, including fresh ones", "Can slide if the band is cut too loose"],
            ["Film band", "Glued to itself, film face", "Humid shops, spa shelves, bath displays", "Less of a handmade feel than paper"],
            ["Small spot label on a guest bar", "Adhesive on soap", "Hotel and sample bars with logo only", "Very little glue area to hold with"],
            ["Full wrap", "Folded paper, often taped", "Bars that travel or are gifted", "Hides most of the soap"],
          ],
        },
      },
      {
        h: "Getting a label to hold on the soap itself",
        body: [
          "Some brands want the label on the soap and nothing else, and that can work if you treat application as part of the job. Most early failures come from labeling too soon and from pressing the label down too lightly.",
          "These are the points we would check before a first run of direct-to-bar labels.",
        ],
        list: { items: [
          "Cure the bars fully before labeling, and label a test handful from each new recipe first.",
          "Wipe the face dry and free of soda ash or powder before the label goes on.",
          "Keep the label on a flat area, clear of bevels, stamps and rounded edges.",
          "Choose a film face with a high-tack permanent adhesive rather than paper.",
          "Round the label corners, since square corners are where lifting starts.",
          "Press the whole label down firmly, then leave bars to rest a day before packing.",
          "Store labeled bars in a dry room, away from steam and direct sun.",
        ] },
        link: { before: "For a plain account of face stock, glue and liner, see our explainer on ", text: "how pressure-sensitive labels actually work", href: "/blog/how-pressure-sensitive-labels-work/", after: ", which covers why some surfaces refuse to hold." },
      },
      {
        h: "Sizing a band to your bar",
        body: [
          "A band that is too loose slides off the end of the bar in a basket. One that is too tight tears at the seam or bows the paper. Getting the length right takes a few minutes with real bars and a strip of paper.",
          "Handmade bars vary from batch to batch, so measure several rather than one.",
        ],
        list: { ordered: true, items: [
          "Pick five bars from different batches and measure the distance around each one at the point the band will sit.",
          "Take the largest of those figures, not the average, so every bar in the run fits.",
          "Add an overlap for the glue line, enough that the join holds without bulging.",
          "Decide the band width and mark where your logo and scent name fall on the front face.",
          "Send us the bar measurements and the overlap, and we return a dieline with the seam marked.",
          "Wrap a printed or plain sample round real bars before approving the full run.",
        ] },
      },
    ],
  },
  'soap-labels': {
    asks: [
      { q: "How long should handmade bars cure before soap labels go on?", a: "Cold process bars are usually cured for several weeks, and the label goes on best at the end of that time, when the surface has stopped sweating. Melt and pour bars can be labeled much sooner because they do not cure the same way. If your launch date falls mid-cure, label the wrap or box instead of the bar and leave the soap to finish." },
      { q: "What information do soap labels usually need to carry?", a: "At least the product name, net weight and your business name and address. If the bar is marketed with claims such as moisturizing or deodorizing, US rules can treat it as a cosmetic, and then a full ingredient list applies. Check which side of that line your copy falls on before the artwork is final, because it changes how much space you need." },
      { q: "Can one set of soap labels cover several fragrances?", a: "Yes, and for small makers it is often the sensible route. Print one base label with your brand, then add the scent name with a small second sticker, a stamp or a write-on panel. That keeps one design in stock instead of six. The catch is that ingredients usually differ by fragrance, so the ingredient copy then has to live on the variable part." },
      { q: "Should soap labels go on the bar or on its wrap?", a: "On the wrap whenever there is one. Paper, card or film is a far better surface for adhesive than soap, and it keeps the label clear of the moisture the bar gives off while it finishes curing. Labels on the bar itself suit naked soap only, and they need a stronger adhesive and more care at application." },
      { q: "Do soap labels need a laminate if the bar is wrapped in shrink film?", a: "Usually not. The film already protects the print from wet hands and from glycerin sweat on the bar, so an unlaminated paper label inside or on top of the film holds up well. Lamination earns its place when the label sits on a paper wrap that customers handle a lot, such as bars sold loose in a basket at a market stall." },
      { q: "How do I show batch numbers on soap labels without reprinting each time?", a: "Leave a blank box in the design and stamp or write the batch code in it as you label. That keeps traceability without ordering a new label for every batch. If you prefer printed codes, digital printing can change the number across a run, but for most small soap makers a stamp and a clear blank panel is the practical answer." },
      { q: "Will essential oils stain soap labels?", a: "They can. Some essential oils and fragrance oils migrate to the surface of the bar and leave translucent marks on uncoated paper, the same way butter marks a paper bag. Citrus and spice oils are common culprits. A film face, a laminated paper or a varnish holds back the staining. Test a few labels on bars of your strongest scent first." },
      { q: "What size should soap labels be for a wrapped rectangular bar?", a: "Size the label to the face it sits on, then step in from each edge so it never runs over a fold. Handmade bars vary in size from batch to batch, which moves the folds of a wrap, so allow a margin on both sides. Measure a finished wrapped bar, not the raw soap, and send us that face size." },
      { q: "Is textured paper a good choice for soap labels?", a: "It suits the handmade look and takes a stamp or handwriting well, which helps if you add batch codes by hand. It marks more easily than film, though, and shows oil stains. For bars sold in shops where they get picked up and put back many times, a film face with a matte finish gives a similar look and lasts longer." },
      { q: "Why do my soap labels curl at the corners?", a: "Usually one of three reasons: the label wraps round a corner of the bar or box it was not cut for, the surface is damp or oily, or the paper is reacting to humidity. Rounded corners on the die help a lot, as does labeling dry bars on a flat face. Paper that curls in a humid room is a sign to try a film face." },
    ],
    guide: [
      {
        h: "When to label in the soap making cycle",
        body: [
          "Lifting labels in this category are almost always a timing problem rather than a print problem. A cold process bar keeps giving off water for weeks after it is cut, and that moisture works under whatever adhesive sits on it. Most makers solve it by labeling at the end of the cure, or by labeling the wrap instead of the bar.",
          "The table sets out the common points in the cycle and what label build suits each.",
        ],
        table: {
          head: ["When you label", "Surface the label meets", "Build we would suggest"],
          rows: [
            ["Straight after cutting", "Wet, soft soap", "Label the wrap or box, not the bar"],
            ["Part way through cure", "Soap still sweating", "Film face with a moisture-tolerant adhesive"],
            ["After a full cure", "Dry, stable bar face", "Paper or film, standard permanent adhesive"],
            ["Melt and pour, once set", "Smooth glycerin base", "Film face, since glycerin draws damp from the air"],
            ["At packing, on a paper wrap", "Dry paper", "Any face stock you like the look of"],
          ],
        },
      },
      {
        h: "Planning the copy before the design",
        body: [
          "Ingredient and fragrance information sells soap, and in many cases it has to be there anyway. Buyers read the scent name first and the ingredients second, often while holding the bar to their nose. Plan the space for that copy before anyone starts on the logo, so it does not get squeezed into an unreadable corner at the end.",
          "A working checklist for the copy on a soap label looks like this.",
        ],
        list: { items: [
          "Product name and scent, large enough to read from a shelf.",
          "Net weight, given as the cured weight you can actually stand behind.",
          "Ingredient list, if your claims make the bar a cosmetic rather than plain soap.",
          "Business name and a contact or web address.",
          "A space for the batch code, printed or stamped.",
          "Any warning lines you choose to include, such as for strong essential oils.",
        ] },
        link: { before: "If you are checking type sizes and panel space, our ", text: "retail packaging design checklist for brands", href: "/blog/custom-retail-packaging-design-checklist/", after: " walks through the points that most often get missed." },
      },
      {
        h: "Ordering a first run of soap labels",
        body: [
          "A first order is the time to find out how the label behaves on your own bars, not on a sample bar from someone else. A short run lets you test the glue, the finish and the copy before committing to a bigger quantity.",
        ],
        list: { ordered: true, items: [
          "Decide whether the label goes on the bar, the wrap or a box, since that sets the face stock.",
          "Measure a finished, wrapped or cured bar and note the flat area available.",
          "Write the copy, including ingredients and weight, and count the lines.",
          "Tell us the scent oils you use most, so we can suggest a stain-resistant face if needed.",
          "Approve the proof, then apply the first labels to bars from more than one batch.",
          "Leave those test bars for a week in the room you store stock in and check the edges.",
        ] },
      },
    ],
  },
  'soap-labels-and-packaging': {
    asks: [
      { q: "Can soap labels and packaging be printed on the same stock?", a: "Rarely, and it is usually a mistake to try. A label wants a thin, flexible face with an adhesive back, while a box wants a stiff paperboard that folds and stands on a shelf. We quote both in one order but choose each material for its own job, and only share a press run where the two genuinely need the same process." },
      { q: "How do I keep colors consistent across soap labels and packaging?", a: "Accept that a color will look slightly different on label film and on paperboard, because the surfaces take ink differently. Pick your key brand color, ask for it to be matched on both, and judge the printed proofs side by side under the same light. Matching each item to a screen separately is how labels and boxes end up two shades apart." },
      { q: "Where should the label sit on the box in a soap labels and packaging order?", a: "Decide that first, before either is designed. Many makers use a plain or simply printed box and let the label carry the scent and ingredients, so one box design works for every fragrance. Mark the label position on the box dieline, so the box artwork leaves a clear space and nothing important ends up hidden under the label." },
      { q: "Is it better to print scent details on the box or on the label in a soap labels and packaging set?", a: "On the label, if you sell more than two or three scents. A box with the scent printed on it means a separate box design for every fragrance, and a pile of stock for each. Printing the brand on the box and the scent on a label keeps box stock in one design and moves the variation to the cheaper part." },
      { q: "Do soap labels and packaging have to arrive together?", a: "They are bought in one order, but they are different items with different production steps. If you want them to land as one delivery, say so at quoting. If you need the labels earlier, for example to start labeling wraps while boxes are still being made, say that instead, and the quote will set out the timing for each item." },
      { q: "Should the soap wrap or the box carry the ingredients in soap labels and packaging?", a: "Whichever layer the customer reads before buying. If bars are sold boxed, the box or the label on it carries the list. If the box is opened in store to show the soap, put the ingredients on the wrap or bar label too, so the information stays with the product after the box is gone." },
      { q: "Can I order soap labels and packaging in different quantities?", a: "Yes, and it often makes sense. You might need more labels than boxes because some bars sell naked at markets and boxed online. Each item has its own 100 unit minimum, and the quantities do not have to match. Tell us how your sales split between boxed and loose so the numbers fit how you actually sell." },
      { q: "Which item should I prototype first in soap labels and packaging?", a: "The box, because its size controls everything else. Once a plain box sample fits your bars, you know the panel the label sits on and can size the label to it. Designing the label first and then trying to find a box it fits on is how labels end up wrapping over a fold or a tuck flap." },
      { q: "Does a soap labels and packaging order need two sets of artwork?", a: "Yes. Each item has its own dieline, its own bleed and its own safe area, and the label artwork has to be supplied to the label template rather than placed on the box file. We send both templates together so the designer can work on them side by side and keep the two looking like a set." },
      { q: "Can soap labels and packaging use different finishes?", a: "They usually should. A matte or soft finish on the box gives the shelf look, while the label may need a laminate or a film face to cope with handling and oils. Using one finish everywhere for neatness can leave the label underprotected or the box looking glossy and cheap. Choose each finish for the part it covers." },
    ],
    guide: [
      {
        h: "Splitting the job between label, wrap and box",
        body: [
          "Buying all your soap packaging in one go saves a lot of back and forth, but it does not mean one specification. Each layer has a different job, and the first decision is which layer carries which information. Get that right and the rest of the order follows.",
          "This is how we usually see the work divided for a soap range.",
        ],
        table: {
          head: ["Layer", "Typical material", "What it usually carries"],
          rows: [
            ["Box or carton", "Paperboard, printed and folded", "Brand, range name, shelf presence"],
            ["Wrap or sleeve", "Paper band or full wrap", "Brand and protection for the bar"],
            ["Label on box or wrap", "Paper or film face with adhesive", "Scent, ingredients, weight, batch code"],
            ["Label on the bar", "Film face, high-tack adhesive", "Logo or scent on naked bars"],
            ["Seal sticker", "Small round or shaped label", "Closing a wrap or box neatly"],
          ],
        },
        link: { before: "If the carton is the main shelf piece, compare the styles on our page for ", text: "printed paperboard soap boxes", href: "/soap-boxes/", after: " before you settle the label size." },
      },
      {
        h: "Designing the set so it looks like one range",
        body: [
          "The label sits on the carton, so the two must be designed together even though they are made separately. When a designer does the box one month and the label the next, the result is often two good pieces that clash when one is stuck on the other.",
          "Keep these points in front of whoever does the artwork.",
        ],
        list: { items: [
          "Mark the label position on the box dieline and keep that area free of key graphics.",
          "Use one type family across both items so the label reads as part of the box.",
          "Hold the brand color the same, and judge it on printed proofs, not screens.",
          "Let the box carry the brand and the label carry what changes between scents.",
          "Check the label does not hide anything the box needs to show, such as the weight.",
        ] },
      },
      {
        h: "Running the combined order",
        body: [
          "A combined order still moves as two production jobs, so the sequence matters. Lock the item that controls size first, and let the other follow it.",
        ],
        list: { ordered: true, items: [
          "Send bar dimensions and ask for a plain box sample to confirm the fit.",
          "Agree which layer carries scent, ingredients and batch codes.",
          "Receive both dielines and design the box and label together.",
          "Approve both proofs side by side, checking color and the label position.",
          "Confirm quantities for each item based on how you sell boxed and loose bars.",
          "Apply the first labels to finished boxes and check alignment before filling the rest.",
        ] },
      },
    ],
  },
  'bubble-mailers': {
    asks: [
      { q: "What kinds of products ship well in bubble mailers?", a: "Small, light items that need protecting from knocks and rubbing but will not be harmed by a bit of pressure: jewelry, cosmetics in sturdy containers, phone cases, cables, small electronics in their own retail box, enamel pins and similar. If the item would crack when someone leans on it, a padded envelope is the wrong outer and a box is the honest answer." },
      { q: "How do I measure a product for bubble mailers?", a: "Measure the item in whatever it ships in, such as a pouch or retail box, then add its thickness to both the width and the length. A flat envelope loses usable space as it fills, so a thick item needs a noticeably larger mailer than its face size suggests. We size to the usable interior, not the outside edge of the bag." },
      { q: "Should bubble mailers have a kraft or a poly outer?", a: "Kraft takes print better and has a paper look that many small brands like. Poly shrugs off rain, wet doorsteps and damp sorting areas. If parcels often sit outside or ship through wet weather, poly is the safer outer. If presentation and print matter more and parcels go into mailboxes, kraft is usually the better fit." },
      { q: "Can glass bottles go in bubble mailers?", a: "Small, thick glass jars sometimes survive, but we would not recommend it as a rule. The bubble layer helps with a single knock, yet a parcel at the bottom of a sack takes steady weight, and that can crack glass. For glass, use a box with an insert that stops the bottle touching the walls, or at least a rigid outer." },
      { q: "Do bubble mailers need extra wrapping inside?", a: "Most of the time, no. The bubble lining is the cushioning, and a well sized mailer holds the item still. Extra tissue is a presentation choice rather than a protection one. If you find you need wrap to stop the item sliding, the mailer is probably too big, and a smaller size will protect better and weigh less." },
      { q: "How should bubble mailers be stored before use?", a: "Flat, dry and away from heat. Stacking them under heavy cartons for months can flatten the bubbles before they are ever used, which is the same failure that happens in transit, only earlier. Keep the seal strips covered and avoid hot rooms, because warm conditions can soften the self-seal adhesive and make the liners hard to peel." },
      { q: "Can bubble mailers be sent through a letter slot?", a: "Thin ones often can, which is one reason sellers use them for small items. It depends on the thickness of the filled mailer, not the empty one, so measure a packed sample. If customers are often out, a mailer that fits through the door avoids a missed delivery card, which is a real advantage over a small box." },
      { q: "Are bubble mailers enough for items shipped overseas?", a: "For tough, small items, yes. International parcels pass through more handling points, so the risk of crushing under other parcels goes up. Things that survive domestic shipping in a padded envelope usually survive abroad too, but anything borderline is worth moving to a rigid outer when it is going to the UK, Canada or Australia from the US." },
      { q: "What closes bubble mailers, and is it secure?", a: "A peel and seal strip under the flap, which bonds the flap to the body when pressed. It is secure for normal use and shows if someone has opened it, because the paper or film tears. Some sellers add a tear strip so customers can open it cleanly. A second seal strip lets the same mailer be used for a return." },
      { q: "Why did my item arrive damaged in bubble mailers?", a: "Usually because the item was crushable, or the mailer was much bigger than the item and let it slide and gather speed in every knock. Check whether the damage looks like pressure, such as a crushed box corner, or impact, such as a chip. Pressure means you need a rigid outer. Impact usually means a snugger size." },
    ],
    guide: [
      {
        h: "What bubble padding does and does not protect against",
        body: [
          "A bubble lining spreads out sharp knocks and stops an item rubbing against the outer or against other parcels. That makes it very good for scratches, scuffs and the odd drop. It does very little against steady weight. A full sack of parcels presses the bubbles flat, and once they are flat they stay that way.",
          "So the right question is not how fragile the item is, but which kind of damage it is likely to suffer. The table puts common products against that.",
        ],
        table: {
          head: ["Product", "Main risk in transit", "Bubble mailer suitable?"],
          rows: [
            ["Jewelry in a pouch", "Scratching and tangling", "Yes, a good match"],
            ["Lipstick or compact in a carton", "Knocks and rubbing", "Yes"],
            ["Phone case or cable", "Scuffing", "Yes"],
            ["Small electronics in a retail box", "Knocks, some pressure", "Yes, if the box is sturdy"],
            ["Glass bottle or jar", "Crushing and impact", "No, use a box with an insert"],
            ["Prints or photos", "Bending", "No, use a rigid mailer"],
          ],
        },
        link: { before: "For flat items that must not bend, our ", text: "rigid board mailers for prints and documents", href: "/rigid-mailers/", after: " are the better outer." },
      },
      {
        h: "Choosing the outer and the lining",
        body: [
          "Every bubble mailer is two parts: the outer that takes the handling and the print, and the bubble lining that does the cushioning. You are choosing the outer by where the parcel travels and how it should look, and the lining by how much padding the item needs.",
          "Run through these before asking for a quote.",
        ],
        list: { items: [
          "Kraft outer for a paper look and better print.",
          "Poly outer for wet weather and outdoor deliveries.",
          "Standard bubble lining for most small items.",
          "Paper-padded lining if you want to avoid a plastic layer inside.",
          "Peel and seal flap as standard, with a second strip if you accept returns.",
          "A tear strip if you want customers to open the mailer without scissors.",
        ] },
      },
      {
        h: "Working out the sizes you need",
        body: [
          "Most small sellers need one or two sizes, not five. Sort your products by their packed size and find the smallest number of mailers that holds them snugly. Because every run is made to your dimensions, you can size the mailer to your real products rather than the nearest stock size.",
        ],
        list: { ordered: true, items: [
          "List your products with their packed width, length and thickness.",
          "Group items that are close in size, and note which ones ship together.",
          "Add each item's thickness to its width and length to get the interior needed.",
          "Pick one size per group, using the largest item in that group.",
          "Ask for plain samples of those sizes and pack real orders into them.",
          "Order the run once the samples close without strain and nothing slides.",
        ] },
      },
    ],
  },
  'branded-bubble-mailers': {
    asks: [
      { q: "What artwork works best on branded bubble mailers?", a: "Repeating patterns, a strong logo and simple shapes. A mailer goes through sorting machines that rub and scuff it, and a pattern hides those marks while a large flat block of color shows every one. Fine lines and small type lose detail on the bubble surface, so keep detail for the logo and leave texture to the pattern." },
      { q: "Can branded bubble mailers be printed on both sides?", a: "Yes. The back is a good place for a short message, social handles or a return address, and it is seen when the customer turns the parcel over. Keep the front clear enough for the shipping label, because carriers need a flat, plain area to scan. We mark the label zone on the dieline so nothing important sits under it." },
      { q: "Where does the shipping label go on branded bubble mailers?", a: "Plan a clear panel for it on the front, sized for the label your carrier actually prints. If the design runs edge to edge with no space left, the label covers the logo, which defeats the purpose of printing the mailer. Measure your label and ask us to reserve a plain or lightly printed area of that size." },
      { q: "Do branded bubble mailers look good with a kraft outer?", a: "Very good for some brands. Ink sits on kraft paper well and holds up to handling, and the brown ground gives a natural, handmade feel. Colors print darker and less bright than on white, so a pale pastel brand color can look muddy. One or two strong colors on kraft often look better than a full color design." },
      { q: "Can the inside of branded bubble mailers be printed?", a: "Not in the usual way, because the inside face is the bubble lining, which is not a print surface. If you want a message inside, put it on a printed card, a sticker on the item or tissue paper. Those reach the customer at the moment of opening and cost far less than trying to print the lining." },
      { q: "Will metallic or neon colors work on branded bubble mailers?", a: "Bright inks can work on a white poly outer, and a metallic look is worth raising at quoting rather than assuming, since it changes the outer build. Both show scuffs, and neon inks fade if parcels sit in sunlight. If your brand leans on these, test a sample by posting one to yourself. Seeing how it arrives tells you more than any proof on a screen." },
      { q: "How many designs should I run on branded bubble mailers?", a: "Usually one. Each design is its own setup, and a single design across one or two sizes keeps stock simple. Brands sometimes want a seasonal or launch version, which is fine as a separate short run. Keep the core design for everyday orders so you are not left with half used piles of three versions." },
      { q: "Do branded bubble mailers need a different size from plain ones?", a: "No, the size is set by the product, not the print. The difference is that printing makes it worth standardizing on fewer sizes, since each size is its own printed run. If you currently use four plain sizes, see whether two printed ones can cover the same range with a little extra room in the smaller items." },
      { q: "Can branded bubble mailers carry a QR code or a promo code?", a: "A QR code prints fine if it is large enough and on a flat area away from the seal and edges. Test it from the printed proof with an ordinary phone. Avoid printing a code that will change soon, since the mailers may be used for months. A card inside is the better place for codes that change often." },
      { q: "Should branded bubble mailers have a matte or gloss outer?", a: "Matte hides scuffs and fingerprints better and gives a calmer, more expensive look. Gloss makes colors pop in photos but shows every scratch from the sorting belt. For a mailer that travels through the post, matte is our usual recommendation, unless the brand is built on a shiny, bright look." },
    ],
    guide: [
      {
        h: "Designing a print that survives the post",
        body: [
          "A printed mailer is seen twice: once on a doorstep and once in the customer's hands. Between the warehouse and the doorstep it is dragged across belts, dropped into sacks and stacked under other parcels. Designs that accept some wear look better on arrival than designs that need to stay perfect.",
          "Compare the common design approaches below.",
        ],
        table: {
          head: ["Design approach", "How it wears in transit", "Our view"],
          rows: [
            ["All over repeat pattern", "Scuffs disappear into the pattern", "The safest choice for most brands"],
            ["Single logo on a plain ground", "Small marks show on the plain area", "Clean, works well with a matte outer"],
            ["Full flood of one solid color", "Every scuff and crease shows", "Avoid unless the brand depends on it"],
            ["Photo or gradient", "Loses detail on the bubble texture", "Better kept for a card inside"],
            ["One color on kraft", "Ink holds well, rubs look natural", "Strong choice for a handmade feel"],
          ],
        },
        link: { before: "If you are deciding how the job should be printed, the guide to ", text: "digital versus offset printing for packaging", href: "/blog/digital-printing-vs-offset-printing-for-packaging/", after: " explains where each one makes sense." },
      },
      {
        h: "Choosing kraft or poly for printed mailers",
        body: [
          "This is the decision that matters most on a branded mailer. A kraft outer holds ink far better and handles the rub of sorting machines well. A poly outer resists moisture but the ink sits on a smooth plastic film and can wear. You are choosing which matters more to your parcels, because you do not get both in full.",
          "These checks help decide.",
        ],
        list: { items: [
          "How often parcels are left outside or delivered in rain.",
          "Whether the brand color depends on a bright white ground.",
          "How much of the design is solid color that will show wear.",
          "Whether the brand already uses kraft elsewhere, such as boxes or bags.",
          "How long mailers sit in stock before use.",
        ] },
      },
      {
        h: "From idea to printed run",
        body: [
          "Most of the cost of a printed mailer is in getting the first run right. Once the design and size are approved, repeat orders are simple.",
        ],
        list: { ordered: true, items: [
          "Confirm the size with plain samples packed with real products.",
          "Measure the shipping label you use and reserve that space in the design.",
          "Choose kraft or poly, then matte or gloss, based on how parcels travel.",
          "Design to our dieline, keeping artwork clear of the seal flap edge.",
          "Approve the proof and, if the design is bold, ask for a printed sample.",
          "Post a few finished mailers to yourself and look at how they arrive.",
        ] },
      },
    ],
  },
  '500-bubble-mailers': {
    asks: [
      { q: "How long will 500 bubble mailers last my shop?", a: "Divide 500 by the number of orders you ship each week in that size. A shop sending twenty small parcels a week has about half a year of stock, while one sending a hundred will be reordering in five weeks. That figure decides whether 500 is a sensible buy or whether a smaller or larger run fits better." },
      { q: "Which size should I choose for 500 bubble mailers?", a: "The one that holds the largest share of your orders snugly. List what you sold last month, note which items went out on their own, and find the size that covers most of them. Your odd large items can go in a box. Choosing a size that fits everything usually means most parcels ship loose and oversized." },
      { q: "Can 500 bubble mailers be split across two sizes?", a: "Yes, as two runs of 250, or any split you like above our 100 unit minimum per size. That suits shops with two clear product groups, such as a small accessory and a larger item. Splitting makes sense when both sizes will be used up at a steady pace; if one size barely moves, keep that quantity low." },
      { q: "Is it worth printing 500 bubble mailers?", a: "Often, yes, because digital print suits this run length well. There is no plate to pay for, and the design can change at the next reorder without wasting tooling. A simple logo print on 500 mailers turns a plain parcel into a branded one. If the brand is still changing, keep the design simple so a rebrand does not strand stock." },
      { q: "What should I test before ordering 500 bubble mailers?", a: "Pack your three most common orders into plain samples of the size you are considering. Check the flap closes flat, the item cannot slide far, and the filled mailer is not bulging at the seal. Post one to yourself or a friend. A size problem found on a sample costs nothing; found after delivery it lasts for months." },
      { q: "Can I change the design on my next order of 500 bubble mailers?", a: "Yes. Digital printing at this quantity means each run is set up from your file, so a new design is simply a new proof. Keep the size the same if you can, since that is the part tied to your products and packing routine. Changing artwork alone needs no new dieline." },
      { q: "Do 500 bubble mailers suit a shop that sells on marketplaces?", a: "Usually yes. Marketplace sellers often ship many small, similar items, which suits one standard mailer size bought in a case quantity. Check whether the marketplace has its own packaging rules for your category, and keep the shipping label area plain so the carrier label scans first time." },
      { q: "When should I reorder 500 bubble mailers?", a: "Before you open the last pile, not when it runs out. Allow for production of 3 to 5 business days after artwork approval and 5 to 7 business days in transit, plus a few days for proofing. Work out how many mailers you use in that time and reorder when you get down to that number plus a margin." },
      { q: "Is 500 bubble mailers too many for a new shop?", a: "It can be. If you have not yet sold enough to know your common order size, start nearer our 100 unit minimum and learn from those first orders. Five hundred of a size you later outgrow is a long time to live with the mistake. Once the size is proven, 500 is a comfortable case quantity." },
      { q: "Will 500 bubble mailers fit in a small home packing area?", a: "Usually, since this is a carton quantity rather than a pallet. Flat mailers stack neatly on a shelf. Keep them off the floor in a garage or basement, where damp can soften kraft outers and dust settles on the seal flaps. A sealed tote or a closed shelf is enough for most home packers." },
    ],
    guide: [
      {
        h: "Choosing the one size you will live with",
        body: [
          "At this quantity, the size choice matters more than the unit price. You will be using these mailers for months, so a size that is slightly off costs you on every parcel: extra space, a looser fit and more items arriving scuffed. The safest way to choose is from real order data, not from guessing.",
          "Look at a recent month of orders and sort them like this.",
        ],
        table: {
          head: ["What your orders look like", "Sensible way to split 500", "Why"],
          rows: [
            ["Nearly all single small items", "All 500 in one size", "One size keeps packing simple and stock in one pile"],
            ["Two clear product groups", "Two sizes, split by how fast each sells", "Each group gets a snug fit"],
            ["Mostly small, a few large items", "One size, large items in boxes", "The rare large item does not set the size"],
            ["Products still changing", "Start smaller, nearer 100 per size", "Learn the right size before committing"],
          ],
        },
        link: { before: "If you are working out run quantities across several items, our ", text: "guide to planning wholesale packaging orders", href: "/resources/wholesale-order-guide/", after: " shows how to forecast use and plan reorders." },
      },
      {
        h: "A quick check before you commit",
        body: [
          "Five minutes with a sample saves months of living with a poor fit. These are the things we would confirm before signing off a run of this size.",
        ],
        list: { items: [
          "Your most common item fits with a little room, not loose.",
          "The flap seals flat with the item inside, with no strain at the seal.",
          "The filled mailer fits through the letter slots your customers use, if that matters.",
          "The shipping label fits on the front without covering the print.",
          "You know roughly how many weeks 500 will last at your current sales.",
        ] },
      },
      {
        h: "Ordering and reordering at this volume",
        body: [
          "Once the size is right, buying in runs of 500 becomes a routine. The aim is to never run out and never sit on a year of stock.",
        ],
        list: { ordered: true, items: [
          "Confirm the size from samples and a month of order data.",
          "Decide on plain or printed, and keep any print simple if the brand may change.",
          "Approve the proof and note the specification for future orders.",
          "Mark a reorder point on the pile, based on weekly use and total lead time.",
          "Reorder at that mark, adjusting the quantity if your sales have grown.",
        ] },
      },
    ],
  },
  '1000-bubble-mailers': {
    asks: [
      { q: "How should I store 1000 bubble mailers?", a: "Flat, in their cartons, in a dry room off the floor. Do not stack heavy goods on top, since steady weight flattens the bubble lining before the mailers are used. Keep them out of hot spaces such as sunlit windows or lofts, because heat can soften the seal adhesive. Rotate older cartons to the front so they are used first." },
      { q: "Who usually buys 1000 bubble mailers at once?", a: "Shops and fulfillment teams that already know their main size and ship steadily every week. At this point the mailer is a settled part of the packing line, not an experiment. If you are still changing products or sizes, a smaller run is the better buy until things settle." },
      { q: "Should 1000 bubble mailers be one size or several?", a: "Usually one or two. The reason to buy at this volume is a size you use constantly. Splitting 1,000 across four or five sizes gives you small piles of each and loses the point of buying in volume. Keep the main size at volume and buy the occasional sizes in smaller runs as needed." },
      { q: "Does printing make sense on 1000 bubble mailers?", a: "This is roughly where it starts to. The setup for a printed run spreads across enough mailers that it stops dominating the cost of each one. If you have held off printing because it seemed poor value on small runs, 1,000 is a good quantity to reconsider. Ask for both plain and printed figures and compare." },
      { q: "How do I check I have space for 1000 bubble mailers?", a: "Ask for the carton count and carton size when you get your quote, then mark that footprint on the floor or shelf where they will go. People tend to picture a single box. A thousand mailers in a medium or large size fill several cartons, and finding that out on delivery day is the common mistake at this quantity." },
      { q: "Can 1000 bubble mailers sit in stock for a long time?", a: "For months, yes, if stored properly. The parts that age are the seal adhesive and, on kraft outers, the paper if it gets damp. Use stock in the order it arrived and keep it dry and cool. If you expect a run to last much more than a year, a smaller quantity is the wiser choice." },
      { q: "Do 1000 bubble mailers suit a fulfillment warehouse?", a: "Very well. A third party warehouse needs one clear specification, labeled cartons and enough stock between deliveries. Give them the mailer size, which products go in it and the reorder point. Clear carton labels with the size and print version stop the wrong mailer being picked when several are on the shelf." },
      { q: "What is the main risk of ordering 1000 bubble mailers?", a: "Locking in a size or design you later change. At this quantity you will be using the same mailer for a long time, so any change to products, branding or packing routine leaves stock behind. Order 1,000 only when the size and print are settled, and keep a smaller run for anything still under review." },
      { q: "Will packers find 1000 bubble mailers easier to work with in one size?", a: "Usually yes. Packers learn one fold and one fill quickly, and the pile at the bench never runs out halfway through a shift. With several sizes, someone has to choose for every order, and mistakes creep in. A single main size at volume speeds up packing and cuts errors." },
      { q: "How should cartons of 1000 bubble mailers be labeled?", a: "With the size, the outer type, the print version and the date received, on two sides of each carton. That lets anyone find the right stock and use the oldest first. It matters most when you hold more than one size or design, or when the stock sits in a shared storeroom with other packaging." },
    ],
    guide: [
      {
        h: "Planning space before the delivery arrives",
        body: [
          "Storage catches out more buyers at this quantity than anything to do with the mailers themselves. A thousand flat mailers sound small, but packed in cartons they take up a real stretch of shelving, more so in the larger sizes. Plan where every carton will go before you order.",
          "These are the places stock usually ends up, and how each one suits it.",
        ],
        table: {
          head: ["Storage spot", "Good for mailers?", "Watch out for"],
          rows: [
            ["Dry shelving near the packing bench", "Best", "Keep heavy cartons off the top"],
            ["Garage or basement floor", "Poor", "Damp and cold softening kraft and seals"],
            ["Loft or attic", "Poor", "Heat softening the seal adhesive"],
            ["Fulfillment warehouse racking", "Good", "Clear carton labels so the right size is picked"],
            ["Under other stock", "Avoid", "Weight flattens the bubble lining"],
          ],
        },
      },
      {
        h: "Is your size ready for this volume",
        body: [
          "One thousand units makes sense when the size is already proven. If any of the points below are still open, buy a smaller run now and come back to this quantity once they are settled.",
        ],
        list: { items: [
          "The size has been used on real orders for several weeks without problems.",
          "Products in that size are not about to change.",
          "Any printed design is settled and not due for a rebrand.",
          "You know your weekly use, so you can see how long 1,000 lasts.",
          "You have dry space for every carton.",
          "Packers have agreed the size works on the bench.",
        ] },
        link: { before: "Before you scale up, read about ", text: "ordering custom packaging in bulk sensibly", href: "/blog/how-to-order-custom-packaging-in-bulk/", after: ", including how to plan storage and reorders." },
      },
      {
        h: "Placing and receiving the order",
        body: [
          "A large run is mostly a planning job. Get the size, print and storage settled, and the order itself is simple.",
        ],
        list: { ordered: true, items: [
          "Confirm the size and outer from the mailers you already use.",
          "Ask for plain and printed figures, since print often makes sense at this quantity.",
          "Get the carton count and size, and clear the space for them.",
          "Approve the proof and keep a record of the specification.",
          "Label each carton on arrival and move older stock to the front.",
        ] },
      },
    ],
  },
  '9x12-poly-mailers': {
    asks: [
      { q: "What clothing fits in 9x12 poly mailers?", a: "One folded garment of light to medium weight: a t-shirt, a vest top, a pair of leggings, a thin knit, swimwear or a set of socks. Folded flat, these sit comfortably with room for the flap to seal. Heavy hoodies, jeans and anything with a bulky fold will press against the seal, and those are better in the next size up." },
      { q: "How should a t-shirt be folded for 9x12 poly mailers?", a: "Fold the sleeves in, fold the shirt in thirds lengthwise, then fold it in half or thirds from the hem up until it is a neat rectangle a little smaller than the mailer. A tissue wrap or a small card on top keeps it tidy. Rolling works too, but a flat fold looks better when the customer opens the parcel." },
      { q: "Are 9x12 poly mailers good for accessories as well as clothing?", a: "Yes, for soft accessories such as scarves, hats, hair ties and fabric bags. They also suit books with soft covers and small flat items that will not be damaged by bending. Anything rigid with sharp corners, such as a boxed gadget, can push through the film, so put those in a padded mailer or a box." },
      { q: "What thickness should 9x12 poly mailers be?", a: "2.5 mil is the usual choice for this size and a single soft garment. Step up to 3 mil if the clothing has zips, buckles or studs that could press through the film in sorting. Thicker film costs a little more and feels sturdier in the hand, which some brands like even for plain t-shirts." },
      { q: "How much print room is there on 9x12 poly mailers?", a: "Less than you might think once the shipping label goes on the front. A logo and a return address read well on this size. A full-coverage design often looks crowded and gets half covered by the label. Use the back for a short line or a pattern if you want more brand space." },
      { q: "Do 9x12 poly mailers work for a clothing subscription box?", a: "If each delivery is a single garment, yes, and they keep postage light. Subscriptions often add a card, a sticker or a small extra, so pack a full sample before deciding. If extras push the mailer past a comfortable fill, the next size up is safer than a strained seal on every parcel." },
      { q: "Can two pairs of leggings fit in 9x12 poly mailers?", a: "Two thin pairs folded tightly can, but the mailer will be full and the seal under strain, which is where problems start in transit. If two-item orders are common in your shop, keep a larger mailer for them rather than forcing them into this size. One garment is what this size does best." },
      { q: "Do 9x12 poly mailers need a return seal strip?", a: "If you sell clothing, returns are common enough that a second adhesive strip is worth considering. The customer opens along a tear line, then reuses the same mailer with the second strip to send the item back. That saves them finding packaging and makes returns quicker to process." },
      { q: "Are 9x12 poly mailers waterproof?", a: "The film itself keeps out rain, which is why clothing sellers like poly. The weak point is the seal, which keeps water out when properly closed but can let some in if the flap is creased or not pressed down. Press the seal firmly along its whole length before the parcel leaves the bench." },
      { q: "Why do 9x12 poly mailers split in transit?", a: "Nearly always from overfilling. When a mailer is packed past what this size comfortably holds, the seal and side welds carry the strain, and the first rough handling in the sorting system opens them. Lighter fill, a thicker film or the next size up for bulky orders are the fixes." },
    ],
    guide: [
      {
        h: "What fits a 9 by 12 inch mailer",
        body: [
          "This size is the workhorse of single-item clothing orders. Folded flat, most light garments sit inside with room to seal, and the parcel stays small and light. The trouble starts when shops use it for everything, including the orders it was never meant to take.",
          "Use this table to sort your range.",
        ],
        table: {
          head: ["Item", "Fits well?", "Notes"],
          rows: [
            ["T-shirt or vest top", "Yes", "Fold into a flat rectangle"],
            ["Leggings or swimwear", "Yes", "Light and easy to fold small"],
            ["Thin knit or long sleeve top", "Yes", "Fits snugly, leave room for the flap"],
            ["Hoodie or sweatshirt", "Tight", "Step up a size to protect the seal"],
            ["Jeans or two garments", "No", "Seal under strain, use a larger mailer"],
          ],
        },
      },
      {
        h: "Specifying the film and closure",
        body: [
          "For a single soft garment, the build is simple. The choices that make a difference are film thickness, the closures and the print.",
        ],
        list: { items: [
          "2.5 mil co-extruded polyethylene for plain soft garments.",
          "3 mil where clothing has zips, studs or buckles.",
          "A white or gray inner layer so contents cannot be seen through the film.",
          "A permanent seal strip, with a second strip if you accept returns.",
          "A tear line for clean opening.",
          "A simple logo print with space left for the shipping label.",
        ] },
        link: { before: "When orders grow to two items, the ", text: "larger 10x13 poly mailers for bulkier orders", href: "/10x13-poly-mailers-bags/", after: " are the natural second size." },
      },
      {
        h: "Packing a single-garment order well",
        body: [
          "A tidy pack makes the parcel look cared for, even in a simple mailer. These steps keep it neat and protect the seal.",
        ],
        list: { ordered: true, items: [
          "Fold the garment into a flat rectangle smaller than the mailer.",
          "Wrap it in tissue or a clear bag if you want it to look finished.",
          "Add any card or sticker on top, not underneath.",
          "Slide it in, push out excess air, and check the flap has room.",
          "Peel the liner and press the seal along its full length.",
          "Place the shipping label on the plain area on the front.",
        ] },
      },
    ],
  },
  '10x13-poly-mailers-bags': {
    asks: [
      { q: "What will fit in 10x13 poly mailers bags?", a: "Two folded light garments, or one bulkier piece such as a hoodie, a sweatshirt or a pair of jeans. It also suits a top and leggings sold as a set. A single thin t-shirt will fit but rattles around, which is why many shops use this size alongside a smaller one rather than as their only mailer." },
      { q: "Should 10x13 poly mailers bags be my only size?", a: "We would not recommend it for most clothing shops. If many of your orders are one light garment, they ship loose in this size and look careless. Pairing it with a smaller mailer for single items, and keeping this one for two items and heavier pieces, gives a snug fit across most orders." },
      { q: "How do I pack a hoodie in 10x13 poly mailers bags?", a: "Fold the sleeves across the back, fold the sides in so the hoodie is a little narrower than the mailer, then fold from the bottom up with the hood tucked inside. Press out the air as you seal. A thick hoodie may fill the mailer, so check the flap still closes flat before you peel the liner." },
      { q: "Is full-coverage print a good idea on 10x13 poly mailers bags?", a: "This is the size where it starts to work. There is enough room for a pattern or a large graphic, with space left for the shipping label. Plan the label area into the design, and keep bold colors as patterns rather than flat solid areas, since sorting belts rub the surface and solid colors show marks most." },
      { q: "How do I decide between 10x13 poly mailers bags and a box for two items?", a: "If both items are soft and can bend, a mailer is lighter and cheaper to ship. If one item is rigid, has a shape that must hold, or would be damaged by pressure, use a box. Mixed orders such as a t-shirt and a mug belong in a box, not in a mailer." },
      { q: "Do 10x13 poly mailers bags work for children's clothing?", a: "Very well. Children's garments are small, so this size can hold a full outfit or several pieces at once. For baby clothes sold one at a time, a smaller mailer fits better. Check the fill with your typical order, and use tissue to keep sets together." },
      { q: "What thickness is right for 10x13 poly mailers bags?", a: "2.5 mil handles two light garments well, and 3 mil is better when the contents are heavy, such as jeans, or have metal parts such as zips and rivets that could press through. If you notice small punctures in transit, stepping up the film thickness is usually the fix." },
      { q: "Do 10x13 poly mailers bags need to be full?", a: "Reasonably full, yes. A part-filled mailer of this size folds and creases in sorting, and the item slides to one end. If an order looks lost inside the mailer, it should go in the smaller size. Snug, not stuffed, is the right fill." },
      { q: "Can I use 10x13 poly mailers bags for returns as well?", a: "Yes, if you add a second adhesive strip. The customer opens the mailer, then reuses it with the second strip to send items back. Since this size often holds two items, returns of one item are common, and a reusable mailer makes them simpler for everyone." },
      { q: "Should 10x13 poly mailers bags have a matte or gloss finish?", a: "Matte gives a softer, more premium look and hides scuffs. Gloss makes colors brighter and the parcel look newer, but shows rubs from sorting more clearly. For a larger print area like this one, matte usually looks better on arrival." },
    ],
    guide: [
      {
        h: "The second size in a clothing set",
        body: [
          "Most clothing shops need two mailer sizes. A small one carries single light garments; this size takes the rest: two-piece orders, heavier pieces and sets. Planned that way, almost every order fits snugly and nothing ships half empty.",
          "This is how orders typically split between the two.",
        ],
        table: {
          head: ["Order", "Smaller mailer", "10 by 13 inch mailer"],
          rows: [
            ["One t-shirt", "Best fit", "Too loose"],
            ["Two t-shirts", "Seal strained", "Good fit"],
            ["Hoodie", "Too tight", "Good fit"],
            ["Jeans", "Too tight", "Good fit, thicker film helps"],
            ["Top and leggings set", "Tight", "Good fit"],
          ],
        },
        link: { before: "For single light garments, the ", text: "9x12 poly mailers for one garment", href: "/9x12-poly-mailers/", after: " make a sensible pair with this size." },
      },
      {
        h: "Using the bigger print area",
        body: [
          "This is the size where a full design starts to look intentional rather than squeezed. Use the space, but plan around the shipping label and the wear of sorting machines.",
        ],
        list: { items: [
          "Reserve a plain area on the front for the shipping label.",
          "Use patterns rather than large flat blocks of color.",
          "Keep key elements away from the seal flap and edges.",
          "Choose a matte finish to hide scuffs.",
          "Put a short message or handle on the back.",
        ] },
      },
      {
        h: "Setting up a two-size system",
        body: [
          "Adding a second size is a small change that cuts loose parcels and seal failures. The main cost is a little extra thought at the packing bench, which a simple rule removes.",
          "Keep the rule easy: one light garment goes small, anything more goes in this size. Packers then decide in a second, and nobody has to judge the fill order by order.",
        ],
        list: { ordered: true, items: [
          "Sort a month of orders into single light items and everything else.",
          "Pack a few of the larger orders into a plain 10 by 13 inch sample.",
          "Decide film thickness by the heaviest garment in the larger group.",
          "Order both sizes with the same print, so they look like one set.",
          "Tell packers which orders go in which size, with a simple chart at the bench.",
        ] },
      },
    ],
  },
  '19x24-poly-mailers': {
    asks: [
      { q: "What products are 19x24 poly mailers meant for?", a: "Large soft goods that can bend without harm: duvet covers, sheet sets, throws, winter coats, cushion covers and pillows, as well as multi-item clothing orders. If nothing in the order is rigid or breakable, this size ships bulky items far lighter than a box would, and takes less room in storage before use." },
      { q: "Can a winter coat ship in 19x24 poly mailers?", a: "Yes, it is one of the most common uses. Fold the coat with the sleeves inside and the front facing up, so the outer fabric is protected. Padded coats compress well; press the air out before sealing. Coats with large metal fastenings are better in a 3 mil or thicker film so buckles cannot punch through." },
      { q: "Will a pillow fit in 19x24 poly mailers?", a: "A standard bed pillow usually fits if it can be compressed a little, and many pillow sellers roll or fold them to suit. Firm memory foam pillows do not compress well and may need a box. Try one in a plain sample first, since fill type changes how much a pillow will give." },
      { q: "Why do 19x24 poly mailers need to be well filled?", a: "Because the film has no structure of its own. A large mailer holding one small item folds over itself in sorting machines, the item drifts to one corner, and it arrives creased. Fill it close to its capacity, or use a smaller mailer for small orders. Large mailers suit large loads only." },
      { q: "Should 19x24 poly mailers be thicker than smaller sizes?", a: "Yes. Across a span this wide, 2.5 mil film feels flimsy and tears more easily if snagged. We treat 3 mil as the minimum at this size, and heavier loads such as bedding sets with several pieces benefit from going thicker again. The extra weight of film is small next to the contents." },
      { q: "Where should print go on 19x24 poly mailers?", a: "Keep the important elements in the middle of the front and back. Large mailers are folded, bent and creased in transit, mostly at the edges and corners. A logo in the center stays readable; one placed near an edge often arrives folded in half. Leave a plain area for the shipping label too." },
      { q: "Are 19x24 poly mailers a good swap for boxes on bedding?", a: "For soft bedding, very often. A box adds weight and bulk, needs filler and has to be broken down by the customer. A mailer wraps the bedding closely, keeps it dry and is light to ship. The case for a box is presentation, such as a premium bedding set sold as a gift." },
      { q: "Can 19x24 poly mailers hold several clothing items at once?", a: "Yes, and multi-item orders are a big part of their use. Stack the folded items into one neat block, wrap the block in tissue or a bag if you want, and slide it in as one piece. Loose items shift around and leave the mailer lumpy, which looks careless on arrival." },
      { q: "How do I store 19x24 poly mailers?", a: "Flat, dry and away from direct sun. Their size means they bend easily, and a pile left leaning against a wall will crease. Keep them on a shelf or in their carton until use. Store them away from sharp objects, since a puncture made in storage only shows once the mailer is filled." },
      { q: "What is the most common mistake with 19x24 poly mailers?", a: "Using them for orders that are too small, because one big mailer seems a safe choice for anything. Small items arrive creased and lost in a mass of film. Keep this size for genuinely large orders, and use smaller mailers for the rest." },
    ],
    guide: [
      {
        h: "Large soft goods and how to pack them",
        body: [
          "At 19 by 24 inches, this is the size for bulky items that can bend. It is well suited to bedding and outerwear, and to orders with several pieces of clothing. It is poorly suited to anything small, since the film has no stiffness and needs the contents to give it shape.",
          "The table shows common loads and how to prepare them.",
        ],
        table: {
          head: ["Load", "How to prepare it", "Film thickness"],
          rows: [
            ["Duvet cover or sheet set", "Fold into a flat block, bag if needed", "3 mil"],
            ["Winter coat", "Sleeves in, outer facing up, air pressed out", "3 mil or thicker with metal fastenings"],
            ["Throw or blanket", "Fold to just under the mailer size", "3 mil"],
            ["Several garments", "Stack and wrap into one neat block", "3 mil"],
            ["Pillow", "Compress or roll if the fill allows", "3 mil, test first"],
          ],
        },
        link: { before: "When an order includes anything rigid, ", text: "corrugated shipping boxes for heavier orders", href: "/corrugated-shipping-boxes/", after: " protect it far better than a large film mailer." },
      },
      {
        h: "What to check before ordering this size",
        body: [
          "Large mailers are simple to specify, but small choices make a big difference to how they arrive.",
        ],
        list: { items: [
          "Film of 3 mil or more, never a thin film across this span.",
          "An opaque inner layer, so bedding and clothing cannot be seen.",
          "Main print elements kept to the center of each face.",
          "A plain area for the shipping label.",
          "A wide seal strip suited to bulky contents.",
          "A second strip if large items are often returned.",
        ] },
      },
      {
        h: "Packing a large mailer so it arrives neat",
        body: [
          "A large mailer looks good when it arrives full, flat and square. These steps help.",
          "If an order does not fill the mailer, switch to a smaller size rather than adding filler.",
        ],
        list: { ordered: true, items: [
          "Fold or stack the contents into one block close to the mailer size.",
          "Wrap that block in tissue or a bag if it has several pieces.",
          "Slide it in flat, with the best side facing the front.",
          "Press out the air from the bottom toward the flap.",
          "Seal along the full length and press firmly.",
          "Place the shipping label in the plain area near the center.",
        ] },
      },
    ],
  },
  'black-poly-mailers': {
    asks: [
      { q: "Why do brands choose black poly mailers?", a: "Two reasons. Black film hides the contents completely, which matters for lingerie, health products and anything a customer would rather the neighbors did not see. And black reads as smart and premium on a doorstep. The trade-off is that black shows scuffs and creases more than white." },
      { q: "Do black poly mailers show scratches?", a: "Yes, more than any light color. Sorting belts rub the surface and leave pale marks, and folds show as light lines. A matte black film hides these better than gloss, and a printed pattern hides them better again. Expect some wear and design with that in mind." },
      { q: "What ink colors work on black poly mailers?", a: "White, silver, gold and bright colors over a white base all read strongly on black. Dark colors such as navy or deep red disappear. Fine detail in light ink can fill in and look blurry, so keep lines bold and text reasonably large. A single white or metallic logo is often all a black mailer needs." },
      { q: "Is the inside of black poly mailers also black?", a: "Usually not. The common build is a black outer layer with a gray or white inner layer, made as one co-extruded film. This keeps the mailer fully opaque without needing heavy black pigment through every layer, and the lighter inside makes contents easier to see when packing." },
      { q: "Will a white label sticker look odd on black poly mailers?", a: "It can, if nothing else on the mailer is white. A bright rectangle slapped on a dark face draws the eye away from the logo. Printing the logo or a thin frame in white ties the label into the design, and some brands print a small white panel exactly where the label goes so the parcel still looks composed when it lands on a doorstep." },
      { q: "Are black poly mailers good for discreet shipping?", a: "Yes, that is one of their main uses. Nothing shows through, and a plain black mailer with only a return address says nothing about what is inside. For full discretion, keep the brand name off the outside, or use a neutral company name for the return address." },
      { q: "Do black poly mailers get hot in the sun?", a: "Black absorbs more sunlight than white, so a parcel left on a sunny doorstep warms up faster. For most clothing this does not matter. For products sensitive to heat, such as candles, chocolate or some cosmetics, a white mailer or a box is the safer outer in warm months." },
      { q: "Should black poly mailers be matte or gloss?", a: "Matte, in most cases. It looks more expensive, hides scuffs and fingerprints, and gives white or metallic print a clean contrast. Gloss black looks very sharp when new but shows every mark, and parcels rarely arrive new-looking after a trip through the post." },
      { q: "Do barcodes scan reliably on black poly mailers?", a: "Not if they are printed straight onto the black film. Scanners read dark bars against a light ground, so a barcode needs a white label or a printed white panel underneath it. Any return address or tracking element you print yourself should sit on a white area too. Test one parcel at your carrier counter before a large run goes out." },
      { q: "What products suit black poly mailers best?", a: "Clothing, especially fashion and athleisure brands with a dark or monochrome look, lingerie and swimwear, and any product where discretion matters. They suit premium soft goods where the parcel should look as smart as the product inside." },
    ],
    guide: [
      {
        h: "When black is the right color",
        body: [
          "Black poly mailers are chosen for discretion or for a premium look. Both reasons are good, but black comes with a cost that white does not: it shows handling. Before choosing black, think about whether your parcels will still look smart after the sorting system.",
          "This table compares black with white for common needs.",
        ],
        table: {
          head: ["Need", "Black mailer", "White mailer"],
          rows: [
            ["Hiding the contents", "Fully opaque", "Opaque with a gray inner layer"],
            ["Premium look on arrival", "Strong, if not scuffed", "Clean but plain"],
            ["Showing wear", "Shows scuffs and creases", "Hides most marks"],
            ["Heat on a sunny doorstep", "Warms up faster", "Stays cooler"],
            ["Print contrast", "White and metallic inks stand out", "Most colors read well"],
          ],
        },
      },
      {
        h: "Printing on a dark film",
        body: [
          "Printing on black is different from printing on white. Ink colors behave differently, and some designs that work on white fail on a dark ground.",
          "Keep these points in mind.",
        ],
        list: { items: [
          "Use white or metallic ink for the logo.",
          "Print a white base under bright colors so they do not look dull.",
          "Avoid fine lines and small type in light ink.",
          "Leave a plain area for the shipping label.",
          "Choose matte film to hide scuffs and fingerprints.",
          "Use a pattern if you want to disguise wear.",
        ] },
        link: { before: "To weigh up ", text: "matte, gloss and foil finishes side by side", href: "/resources/packaging-finishes-guide/", after: ", including where each one disappoints, read our finishes guide before you choose a film." },
      },
      {
        h: "Ordering black mailers",
        body: [
          "Ordering black mailers follows the same steps as any poly mailer, with a few extra checks for the color.",
          "The extra checks are about contrast and wear. A design that looked crisp on a monitor can turn gray and soft on dark film, so judge it on a physical proof, held at arm's length, the way a customer first sees it.",
        ],
        list: { ordered: true, items: [
          "Choose your sizes based on the products you ship.",
          "Decide whether discretion means no brand name on the outside.",
          "Pick matte or gloss film, and the color of the inner layer.",
          "Design with white or metallic ink and bold shapes.",
          "Approve the proof, and ask for a printed sample if the print is detailed.",
          "Send a few parcels through the post and check how they arrive.",
        ] },
      },
    ],
  },
  '7-inch-vinyl-mailers': {
    asks: [
      { q: "What are 7 inch vinyl mailers made from?", a: "Corrugated board, usually E-flute or the thinner F-flute, folded into a roll-end tuck-front mailer. The board is what stops the record bending. Despite the name, these are not vinyl film envelopes. A flexible envelope will not protect a record, and the rigid board is the reason this format exists." },
      { q: "How snug should 7 inch vinyl mailers be?", a: "As snug as the record and its sleeve allow while still sliding in easily. A 7 inch single in its sleeve measures a little over 7 inches square, and the mailer should be cut close to that. Extra room lets the record move and hit its corners, which is the damage collectors spot first." },
      { q: "Can 7 inch vinyl mailers hold more than one record?", a: "Yes, if sized for it. Tell us the number of records you plan to ship together, and we set the depth of the mailer to suit. One mailer depth for singles and one for two or three records is a common setup. Do not ship one record in a mailer sized for three, since it will slide." },
      { q: "Should the record come out of its sleeve in 7 inch vinyl mailers?", a: "Some sellers ship the record beside its picture sleeve rather than inside it, to stop the disc splitting the seam of the sleeve in transit. That is more common with heavier 12 inch records. For 7 inch singles in sturdy sleeves, most sellers keep the record inside. Ask your customers what they expect." },
      { q: "Do 7 inch vinyl mailers need extra pads inside?", a: "Corrugated pads, one on each side of the record, add stiffness and help against bending. They should not add slack. If the pads make the fit loose, the mailer is too big. A snug mailer with stiffening pads is the strongest setup; ask for pads at quoting so the mailer depth allows for them." },
      { q: "What causes corner damage in 7 inch vinyl mailers?", a: "Movement. When a record slides inside its mailer and the parcel is dropped, the corner of the sleeve hits the inside of the mailer. Repeat that a few times and the corner is dented or split. A tight fit stops the movement, and that protects better than any amount of padding." },
      { q: "Are 7 inch vinyl mailers suitable for CDs or cassettes?", a: "They can be for CDs in thin cases, but a jewel case needs a different depth and a smaller footprint. Cassettes are thicker and smaller still. Each format needs its own mailer size. Sending a CD in a mailer sized for a 7 inch record leaves far too much room." },
      { q: "Should 7 inch vinyl mailers be printed?", a: "Most are plain or carry a simple one-color mark, such as a logo and return address. The mailer is a protective outer, and collectors care about the record arriving flat and unmarked. If your label has a strong visual identity, a printed outer can work, but it is optional here." },
      { q: "How are 7 inch vinyl mailers closed?", a: "The roll-end tuck-front style folds and locks without tape, which makes packing quick. For the journey itself, a strip of tape across the tuck front and along the open edges stops the mailer springing open in a sorting machine. Avoid tape that touches the record sleeve, since some collectors keep the outer." },
      { q: "Can 7 inch vinyl mailers ship overseas?", a: "Yes, they ship to the UK, Canada and Australia as well as all US states. International parcels pass through more handling, so a snug fit and stiffening pads matter even more. Mark the parcel as fragile or do not bend if your carrier allows, but rely on the board, not the warning." },
    ],
    guide: [
      {
        h: "Why a rigid mailer, not an envelope",
        body: [
          "A 7 inch record looks tough, but it bends and warps if pressed, and its sleeve marks easily. A flexible envelope, even a padded one, cannot stop a parcel being folded in a sorting system. That is why record mailers are made from corrugated board.",
          "The table compares common ways sellers ship singles.",
        ],
        table: {
          head: ["Method", "Protects against bending?", "Protects corners?"],
          rows: [
            ["Padded or bubble envelope", "No", "Partly"],
            ["Board-backed envelope", "Somewhat", "Partly"],
            ["Snug corrugated record mailer", "Yes", "Yes, when fitted closely"],
            ["Loose corrugated mailer", "Yes", "No, the record moves"],
            ["Record mailer with stiffening pads", "Yes, best", "Yes"],
          ],
        },
        link: { before: "If your shop also sells books and zines, ", text: "wrap-around book mailers that guard corners", href: "/book-mailers/", after: " solve the same corner problem for thicker items." },
      },
      {
        h: "Getting the fit right",
        body: [
          "The fit decides how well a record mailer works. Measure the record in the sleeve it ships in, not the bare disc.",
          "These are the measurements we need.",
        ],
        list: { items: [
          "Width and height of the record in its sleeve.",
          "Thickness of one record, or of the stack you ship together.",
          "Whether you add stiffening pads, and their thickness.",
          "Whether inserts such as postcards or download cards travel inside.",
          "Board choice: E-flute for strength, F-flute for a slimmer mailer.",
        ] },
      },
      {
        h: "Packing a record for collectors",
        body: [
          "Collectors check corners and edges first, often before they look at the record itself. A careful pack keeps them happy and keeps your feedback clean.",
          "Set up a small packing station with mailers, pads and inserts within reach, so every record goes out the same way whoever is packing that day.",
        ],
        list: { ordered: true, items: [
          "Put the record in a clean outer sleeve if you use them.",
          "Place a stiffening pad on each side of the record.",
          "Slide the stack into the mailer and check it cannot move.",
          "Fold the tuck front closed and tape across it.",
          "Tape the edges if the parcel travels far.",
          "Label the front and keep the address clear of folds.",
        ] },
      },
    ],
  },
}
