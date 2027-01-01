// 10 services. Public site shows NO unit prices (deliberate — see pricing
// strategy note in README): value language + written-quote funnel instead.
// `priceFrom` is the badge text on cards/pages.
export const services = [
  {
    slug: 'parking-lot-striping',
    name: 'Parking Lot Line Striping',
    short: 'Line Striping',
    priceFrom: 'Priced per stall — free written quote',
    blurb:
      'Crisp, bright, ADA-compliant lines laid with a Titan PowrLiner 2850 and Aexcel Gorilla acrylic traffic paint — fast-dry and open again the same day. Thermoplastic is available for high-wear markings. New layouts or re-stripes.',
    answer:
      'RemarkaPave stripes commercial parking lots across Ponca City, Kay County, and the Tulsa metro. Re-stripes are priced per stall and quoted in writing — ADA stalls, fire lanes, arrows, and stencils itemized — before work begins.',
    included: [
      'Standard & angled parking stalls',
      'ADA/handicap stalls and access aisles',
      'Fire lanes, loading zones & curb painting',
      'Directional arrows, crosswalks & numbered stalls',
      'New layout design for more capacity',
    ],
    faqs: [
      { q: 'How much does parking lot striping cost?', a: 'Striping is priced per stall, and every job gets a free written materials-and-labor quote before we start — most come back within one business day. Job minimums apply.' },
      { q: 'How often should I re-stripe my lot?', a: 'Most Oklahoma lots need re-striping every 18–24 months. High-traffic retail lots fade faster; we check line condition free during any visit.' },
      { q: 'What paint do you use?', a: 'Aexcel Gorilla traffic paint, applied at 15 mils wet through a Titan PowrLiner 2850, not box-store paint through a rented walk-behind. For high-wear markings like crosswalks, stop bars, and arrows, we also lay thermoplastic. Most lots reopen the same day.' },
      { q: 'Can you work around business hours?', a: 'Yes. We stripe from 6 AM to 10 PM, seven days a week, at our regular rate, or in phases so your lot never has to fully close. Overnight work outside those hours is quoted separately.' },
    ],
  },
  {
    slug: 'sealcoating',
    name: 'Asphalt Sealcoating',
    short: 'Sealcoating',
    priceFrom: 'Priced per sq ft — free written quote',
    blurb:
      'Protective coats that shield asphalt from UV, water, and chemicals — and restore that deep-black, brand-new look.',
    answer:
      'RemarkaPave sealcoats commercial asphalt across Ponca City and the Tulsa metro, priced per square foot and quoted in writing. Sealcoating every 2–3 years shields pavement from sun and water damage and can defer full repaving for years.',
    included: [
      'Surface cleaning & preparation',
      'Crack filling before sealing (sealer alone won’t fix cracks)',
      'Commercial-grade sealer at the right temperature & cure window',
      'Re-striping after cure for a finished lot',
    ],
    faqs: [
      { q: 'How often should I sealcoat my lot in Oklahoma?', a: 'Every 2–3 years. Oklahoma sun and freeze-thaw cycles dry asphalt out fast; a regular sealcoat cycle is the cheapest insurance a lot can have.' },
      { q: 'What does sealcoating cost?', a: 'It’s priced per square foot based on lot size and condition. You get a free written quote with materials and labor broken out — and it’s a fraction of what repaving costs.' },
      { q: 'When is sealcoating season?', a: 'Roughly April through October — we need dry pavement and daytime temps in the 50s°F or warmer for a proper cure.' },
    ],
  },
  {
    slug: 'crack-filling',
    name: 'Crack Filling & Routing',
    short: 'Crack Filling',
    priceFrom: 'Priced per linear foot',
    blurb:
      'Hot-applied crack treatment that stops water before it becomes a pothole — the highest-ROI repair in pavement maintenance.',
    answer:
      'RemarkaPave fills and routs asphalt cracks across Kay County and the Tulsa metro, priced per linear foot and quoted in writing. Sealing cracks early stops water intrusion — the root cause of potholes and base failure.',
    included: [
      'Crack cleaning & routing where needed',
      'Hot-applied commercial crack sealant',
      'Pre-sealcoat crack prep packages',
    ],
    faqs: [
      { q: 'Why do cracks matter if they’re small?', a: 'Water gets in, freezes, and expands. A small crack today is a pothole repair tomorrow and base failure after that. Early filling is the cheapest fix you’ll ever buy.' },
      { q: 'What does crack filling cost?', a: 'It’s priced per linear foot — we measure your lot and put the number in a written quote before any work starts.' },
    ],
  },
  {
    slug: 'pressure-washing',
    name: 'Commercial Pressure Washing',
    short: 'Pressure Washing',
    priceFrom: 'Priced per sq ft — free written quote',
    blurb:
      'Hot-water washing with a 20″ surface cleaner — heat lifts the oil, grease, and gum that cold-water rigs just push around.',
    answer:
      'RemarkaPave pressure washes commercial lots, sidewalks, storefronts, and drive-thrus across Oklahoma, priced per square foot. Our hot-water rig and 20-inch surface cleaner remove oil, gum, and grime without streaks or zebra striping.',
    included: [
      'Parking lots — oil, fluid stains & tire marks',
      'Sidewalks, entryways & storefronts',
      'Drive-thru lanes, dumpster pads & loading areas',
      'Pre-stripe / pre-sealcoat surface prep',
    ],
    faqs: [
      { q: 'Why hot water?', a: 'Heat breaks down oil, grease, and gum at the molecular level. Cold-water rigs push grime around; hot water lifts it out.' },
      { q: 'Will it streak?', a: 'No — a 20-inch surface cleaner with twin rotating nozzles delivers even, overlapping coverage. No wand stripes.' },
      { q: 'Is pressure washing seasonal?', a: 'No — unlike striping and sealing, washing isn’t weather-locked. We clean year-round.' },
    ],
  },
  {
    slug: 'pothole-repair',
    name: 'Infrared Pothole Repair',
    short: 'Pothole Repair',
    priceFrom: 'Priced per repair — free written quote',
    blurb:
      'Infrared asphalt repair reheats the pavement you already have, rakes in hot mix, and compacts it as one — a bonded patch with no cold seam for water to find, drivable in about an hour.',
    answer:
      'RemarkaPave repairs potholes across Ponca City, Kay County, and the Tulsa metro with infrared asphalt repair. Instead of dropping cold mix into a hole, an infrared heater reheats the existing asphalt to about 300°F, we rake in fresh hot mix, and we compact old and new together into a single bonded surface. There is no cold seam, so there is no joint for water to get under — and the repair is traffic-ready in about an hour.',
    included: [
      'Existing asphalt reheated in place to a workable temperature — no cut-out square left behind',
      'Fresh hot mix raked in and compacted with the reheated pavement as one bonded surface',
      'A finished patch with no cold seam, so water and freeze-thaw have no edge to work under',
      'Best for surface damage — potholes, settled spots, failed seams, trip hazards — over a solid base',
      'Honest call on base failure: alligator cracking, soft spots, and deep settlement get full-depth repair instead',
      'Traffic-ready in about an hour, scheduled around your business hours',
    ],
    faqs: [
      { q: 'What is infrared pothole repair?', a: 'An infrared heater warms the existing asphalt in place until it is workable at about 300°F. We rake fresh hot mix into the softened area and compact old and new together, so the repair bonds into one surface with no cold seam — the edge where ordinary patches fail.' },
      { q: 'Is infrared better than a cold-patch?', a: 'For a lasting fix, yes. A cold-patch leaves loose mix and a hard seam that water works under within a season. Infrared reheats and fuses the new mix to the existing asphalt, so there is no seam to open up.' },
      { q: 'How soon can I drive on the repair?', a: 'About an hour after compaction. We schedule around your hours so the lot never has to fully close.' },
      { q: 'What if the base under my pavement has failed?', a: 'Then infrared is the wrong fix and we will tell you. Alligator cracking, soft spongy spots, and wide settlement mean the base is gone and needs full-depth repair — saw-cut, remove, and rebuild — not a surface patch.' },
    ],
  },
  {
    slug: 'parking-lot-porter-service',
    name: 'Parking Lot Porter Service',
    short: 'Porter Service',
    priceFrom: 'Monthly membership or per-visit \u2014 free written quote',
    blurb:
      'Recurring walk-through litter pickup for the whole property \u2014 lot, landscape beds, curb lines, and entryways \u2014 so the place looks tended between the bigger jobs.',
    answer:
      'RemarkaPave provides recurring porter service for commercial properties across Ponca City, Kay County, and the Tulsa metro: hand-picked litter across the lot, landscape beds, curb lines, and entryways, plus trash-corral tidying. Sold as a monthly membership on a set schedule, or per-visit.',
    included: [
      'Hand-picked litter across the full lot, not just the drive lanes',
      'Landscape beds, curb lines, fence lines & storm-drain grates',
      'Entryways, patios & smoking-area cleanup',
      'Trash corral and dumpster-area tidying',
      'Cigarette butts, cups, and blown-in debris at building approaches',
      'Photo-documented visit log so you know it happened',
    ],
    faqs: [
      { q: 'What is the difference between porter service and sweeping?', a: 'Sweeping is a machine pass that pulls grit, sand, and small debris off the pavement. Porter service is a person walking the property picking up what a sweeper cannot get \u2014 cups, bags, cigarette butts, litter in landscape beds and along fence lines. Most properties want both: sweeping on a longer cycle, porter service more often.' },
      { q: 'How often should a property have porter service?', a: 'Retail, restaurant, and convenience properties usually want weekly or twice-weekly. Office, church, and light-industrial properties are usually fine monthly. High-traffic drive-thrus and anything near a highway on-ramp collect the fastest \u2014 those often justify more than once a week.' },
      { q: 'Can porter service be bundled into a membership?', a: 'Yes. Porter visits are the backbone of the Care Plan memberships, bundled with sidewalk and dumpster-pad cleaning so the property stays presentable between the bigger striping and sealcoat jobs. One monthly rate, a set schedule, no per-visit approvals.' },
      { q: 'Do you haul the trash away?', a: 'Collected litter goes into the property dumpster by default, which is what most owners want. If a property needs debris hauled off site instead, that is quoted separately since it carries disposal cost.' },
    ],
  },
  {
    slug: 'parking-lot-sweeping',
    name: 'Parking Lot Sweeping',
    short: 'Sweeping',
    priceFrom: 'Per-visit pricing — free quote',
    blurb: 'Scheduled sweeping that keeps your property looking managed — and protects the striping and sealcoat you’ve already paid for.',
    answer:
      'RemarkaPave provides scheduled parking lot sweeping across Ponca City and surrounding areas on weekly, monthly, or quarterly schedules, with per-visit pricing quoted in writing.',
    included: ['One-time cleanups', 'Weekly / monthly / quarterly schedules', 'Pre-event & post-construction sweeps'],
    faqs: [
      { q: 'How often should a commercial lot be swept?', a: 'Most retail lots do well monthly; high-traffic properties benefit from weekly service. Grit grinds down striping and sealcoat, so regular sweeping extends both.' },
    ],
  },
  {
    slug: 'oil-stain-removal',
    name: 'Oil Stain Removal',
    short: 'Oil Stains',
    priceFrom: 'Add-on friendly — bundle with any visit',
    blurb: 'Targeted hot-water treatment for the stains that make a clean lot look neglected.',
    answer:
      'RemarkaPave removes oil and fluid stains from commercial pavement using hot water and the right pre-treatment for each stain type — typically bundled with a wash, stripe, or sealcoat visit.',
    included: ['Oil & transmission fluid stains', 'Drive-thru grease', 'Pre-sealcoat stain priming'],
    faqs: [
      { q: 'Can every stain come out?', a: 'Old, deep-soaked stains may shadow even after treatment — we’ll tell you straight what to expect before we start, and prime stains properly if sealcoating is next.' },
    ],
  },
  {
    slug: 'ada-fire-lane-compliance',
    name: 'ADA & Fire Lane Compliance',
    short: 'ADA & Fire Lane',
    priceFrom: 'Itemized per stall & symbol',
    blurb:
      'Correct stall widths, van-accessible spaces, access aisles, signage layout, and fire-lane markings that pass inspection.',
    answer:
      'RemarkaPave brings parking lots into ADA and fire-code compliance across Oklahoma: van-accessible stalls, access aisles, blue-and-white symbol work, and fire-lane curbing — each itemized in a written quote.',
    included: [
      'ADA stall & access-aisle layout to current standards',
      'Van-accessible space placement',
      'Blue stall fill + white symbol stenciling',
      'Fire lane striping & curb painting',
    ],
    faqs: [
      { q: 'How many ADA stalls does my lot need?', a: 'It scales with lot size — 1 accessible stall per 25 total is the baseline, with at least one van-accessible. We check your count and layout free during any estimate.' },
      { q: 'What does non-compliance risk?', a: 'ADA complaints and lawsuits are filed against property owners, not painters. Correct striping is the cheapest compliance step a property can take.' },
    ],
  },
  {
    slug: 'curb-painting',
    name: 'Curb Painting & Fire Lane Curbs',
    short: 'Curb Painting',
    priceFrom: 'Priced per linear foot — free written quote',
    blurb:
      'Red fire lane curbs, yellow no-parking and loading zones, bollards and wheel stops — recoated with the striping visit, not as a second mobilization.',
    answer:
      'RemarkaPave paints fire lane curbs, no-parking curbs, loading zones, bollards, and wheel stops across Ponca City, Kay County, and the Tulsa metro. Curb face is priced per linear foot and bollards, wheel stops, and lettering per unit — itemized in a written quote so you can see what is compliance and what is cosmetic.',
    included: [
      'Red fire lane curbs with FIRE LANE / NO PARKING lettering',
      'Yellow no-parking, loading zone & hazard curbs',
      'Blue ADA access-aisle curbs & accessible route marking',
      'Bollard and post painting — safety yellow or to spec',
      'Wheel stop painting & refresh',
      'Surface cleaning and prep so the coating actually bonds',
    ],
    faqs: [
      { q: 'How often do fire lane curbs need repainting?', a: 'Most commercial red curbs need recoating every 12–24 months. Curbs weather faster than pavement striping because the face takes direct sun and gets scraped by tires — and unlike a faded stall, a faded fire lane is a citable condition. Anything that has gone chalky or pink instead of red is already past due.' },
      { q: 'Can you paint curbs at the same time as striping?', a: 'Yes, and it costs less that way. Curb painting shares mobilization, layout, and cure time with a striping visit, so bundling avoids paying twice to bring a crew to the property. Most customers add curbs to a scheduled re-stripe rather than booking it standalone.' },
      { q: 'Do you paint concrete curbs or just asphalt lots?', a: 'Concrete curbs, integral curb-and-gutter, extruded asphalt curbs, bollards, and precast wheel stops are all covered. Prep differs by surface — concrete needs cleaning and sometimes etching for the coating to bond — which is why curb work is quoted after a look at the surface rather than sight unseen.' },
      { q: 'My fire marshal cited us. How fast can you get out?', a: 'Compliance work gets scheduled ahead of cosmetic work. Bring the citation or inspection letter to the walk-through so the quote covers exactly what was cited, in writing — that is usually what the marshal wants to see at the re-inspection.' },
      { q: 'Why do repainted curbs peel so fast?', a: 'Almost always prep. Coating over dirt, chalking old paint, or a damp curb gives the new coat nothing to bond to, and it lifts within a season. Cleaning and dry time are priced into the job here rather than skipped to hit a lower number.' },
    ],
  },
  {
    slug: 'stencils-markings',
    name: 'Stencils & Markings',
    short: 'Stencils',
    priceFrom: 'Per-marking pricing',
    blurb: 'STOP bars, crosswalks, RESERVED, visitor, curb numbers, custom logos — sharp stencil work that finishes a lot.',
    answer:
      'RemarkaPave paints pavement stencils and markings across Oklahoma: directional arrows, STOP bars, crosswalks, RESERVED text, and custom stencils — priced per marking in a written quote.',
    included: ['Directional arrows', 'STOP bars & crosswalks', 'RESERVED / VISITOR / NO PARKING text', 'Custom stencils & logos'],
    faqs: [
      { q: 'Can you match our property’s existing markings?', a: 'Yes — we match layout, color, and lettering style, or recommend cleaner standards if yours have drifted over the years.' },
    ],
  },
  {
    slug: 'pavement-repair',
    name: 'Pavement Repair & Specialty Work',
    short: 'Repair & Specialty',
    priceFrom: 'Custom quote',
    blurb:
      'Infrared pothole repair, mill & overlay, wheel-stop installation, helipads, warehouse floor layouts — the jobs that need a real plan.',
    answer:
      'RemarkaPave handles pavement repair and specialty projects across Oklahoma — pothole repair, mill & overlay, wheel stops, helipads, and warehouse layouts — each scoped with a written custom quote.',
    included: ['Pothole repair (incl. infrared)', 'Mill & overlay', 'Wheel stop installation', 'Helipads & warehouse layouts'],
    faqs: [
      { q: 'Do you handle small repair jobs?', a: 'Yes — wheel stops, single potholes, and small patches are welcome as part of a service visit, and they’re often where we catch bigger problems early.' },
    ],
  },
  {
    slug: 'snow-removal',
    name: 'Commercial Snow Removal (Ponca City)',
    short: 'Snow Removal',
    priceFrom: 'Seasonal contract or per-push — free written quote',
    blurb:
      'Plowing and ice management for commercial lots inside Ponca City, from the same company that stripes them and knows where the wheel stops, drains and ADA aisles are.',
    answer:
      'RemarkaPave clears commercial parking lots, drive lanes, fire lanes and entrances in Ponca City only. Seasonal contracts run on a set trigger depth at a fixed rate you can budget; per-push is billed by the visit. We take a limited number of contract properties so each one gets cleared on time.',
    included: [
      'Parking lot plowing — drive lanes, stalls & fire lanes',
      'Entrance, sidewalk & building-approach clearing',
      'Ice management — pre-treatment and post-storm de-icing',
      'Snow stacking that keeps stalls and drains usable at melt',
      'ADA stalls and access aisles cleared, not buried',
      'Seasonal contracts with a defined trigger depth, or per-push',
    ],
    faqs: [
      { q: 'Do you offer seasonal contracts or per-push?', a: 'Both. A seasonal contract sets a trigger depth, commonly two inches, and we come out automatically whenever it is met, at a fixed rate you can budget. Per-push is billed by the visit. Contract properties get cleared first.' },
      { q: 'Will plowing damage my striping or wheel stops?', a: 'It is a real risk. Blades catch wheel stops, scrape paint, and chip curbs. Because we lay out and stripe these lots, we know where the wheel stops, ADA aisles, drains, and patched areas are before the first pass, and anything that does get scuffed gets corrected at the spring re-stripe.' },
      { q: 'How fast do you respond after a storm?', a: 'Contract properties are cleared first, in route order. Per-push calls are scheduled after contract properties are done. We keep the contract list small so the route can be finished on time.' },
      { q: 'Do you handle ice, or just snow?', a: 'Both. Pre-treating ahead of a forecast storm keeps ice from bonding to the pavement and makes clearing faster. Post-storm de-icing handles refreeze on shaded approaches and north-facing entrances.' },
      { q: 'Where do you plow?', a: 'Snow removal is offered inside Ponca City only. Our striping, sealcoating and repair work still covers Kay County, Bartlesville and the Tulsa metro.' },
    ],
  },
  {
    slug: 'remarkareport',
    name: 'The RemarkaReport™ — Pavement Assessment',
    short: 'RemarkaReport™',
    priceFrom: '$500 one time, or plans from $450 a year',
    blurb:
      'A photo-documented lot condition report with a PASER rating and a year-by-year maintenance plan.',
    answer:
      'The RemarkaReport™ is RemarkaPave’s one-time pavement condition report: a documented lot walk with dated photos, a PASER rating from 1 to 10 in plain English, and a phased 1–4 year maintenance plan. It’s $500 for most single lots, and the full fee comes off any job of $1,000 or more booked within 60 days. For an ongoing photo record, monthly, quarterly, and yearly plans start at $450 a year. Every free quote still comes with a shorter lot check.',
    included: [
      'Full lot walk with dated photos of every problem area',
      'PASER condition rating from 1 to 10, in plain English',
      'Measured paved area and stall count',
      'Cracks, potholes, failed base, drainage, curbs, and striping mapped',
      'Accessible (ADA) stall, aisle, and sign check',
      'Phased 1–4 year maintenance plan',
      'PDF report within 5 business days',
    ],
    faqs: [
      { q: 'Who is a RemarkaReport™ for?', a: 'Owners budgeting for next year, property managers reporting to an owner, buyers checking a lot before they close, and anyone documenting pavement damage for an insurance claim.' },
      { q: 'What does it cost?', a: '$500 for one lot up to about 60 stalls. Larger lots and multi-lot sites start at $750, quoted before the visit. Add $150 past 45 miles from Ponca City, or for delivery within 2 business days. Payment is due when you book.' },
      { q: 'What if I book work afterward?', a: 'The full report fee comes off any job of $1,000 or more booked with RemarkaPave within 60 days of the report date.' },
      { q: 'Do you offer ongoing photo updates?', a: 'Yes. RemarkaReport Yearly is $450 a year for one full report each year, with photos side by side against last year’s. RemarkaReport Quarterly is $225 a quarter for a full report and 3 photo check-ins. RemarkaReport Monthly is $135 a month for a full report and 11 photo check-ins. Each check-in brings dated photos of the same tracked spots, a one-page update with the current rating, and a same-day call if something is urgent. Plans run 12 months, need 30 days’ notice to cancel, and cover sites within 45 miles of Ponca City. Each plan year carries a $450 credit toward any job of $1,000 or more booked within 60 days of that year’s full report.' },
      { q: 'Is the quote still free?', a: 'Yes. Every free quote comes with a lot check: photos of the problems we find and what to fix first. The RemarkaReport™ is the full written report, for when you want it with or without work.' },
      { q: 'How does it work?', a: 'Book by phone, text, or email. Pick a date for the lot walk; you don’t need to be there. Todd walks, measures, and photographs the lot, then sends the PDF and goes over it with you on a short call if you want.' },
      { q: 'Can I use it for a purchase or an insurance claim?', a: 'You can use it as dated photo documentation of the lot’s condition. It’s a pavement contractor’s visual assessment, not an engineering study, a code inspection, or an insurance adjustment. RemarkaPave LLC is insured.' },
    ],
  },
];

export const coreServices = services.slice(0, 4); // striping, sealcoating, crack filling, pressure washing
export const jobMinimum = 600;
export const priceDisclaimer =
  'Every job gets a free written quote with materials and labor broken out. Job minimum: $500 — small services bundle into a visit so nothing goes to waste.';
