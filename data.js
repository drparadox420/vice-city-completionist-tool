/*
 * Vice City Completionist Tool — Decoupled Data File (v0.1-alpha Restore Point: 2026-12-31)
 * Mirrors the exact 1:1 in-game ROBBERIES > ILLEGAL OPERATIONS 9-category order.
 */
window.VC_DATA = {
  version: "v0.1-alpha",
  patchBaseline: "PS5 1.003.001 / Xbox 1.0.3.1 (TU 930.087.001)",
  authorNote:
    "Guides and checklists prioritize maxing criminal rank gains and relationship bonuses, focusing primarily on stealth and non-lethal duo tactics. Where going loud and aggressive offers a useful shortcut or unique bonus, those tactics are highlighted too (LOUD PERK).",

  tagLegend: [
    { label: "Author's Preference", style: "green", desc: "Field-tested personal stealth route & staging." },
    { label: "GO HERE FIRST", style: "amber", desc: "Pre-raid intel/map unlocks safe codes ahead of time." },
    { label: "WATCH FOR", style: "amber", desc: "Missable item, trap, or tied random event." },
    { label: "BEWARE OF DOG", style: "red", desc: "Guard dog present on compound." },
    { label: "THREATEN FOR CODE", style: "red", desc: "Keep target alive—skip grenade/cop sweeps here." },
    { label: "LOUD PERK", style: "red", desc: "Unique shortcut, holdout spot, or bonus when going loud." }
  ],

  gangGroups: [
    { id: "kingfishers", name: "1 / 9 — Kingfishers" },
    { id: "kolt", name: "2 / 9 — Kolt & Associates" },
    { id: "m7", name: "3 / 9 — M7" },
    { id: "lpn", name: "4 / 9 — La Polilla Negra" },
    { id: "final_chapter", name: "5 / 9 — Final Chapter" },
    { id: "san4san", name: "6 / 9 — San4San" },
    { id: "ptt", name: "7 / 9 — PTT Youngin$" },
    { id: "guardia", name: "8 / 9 — The Guardia Brothers" },
    { id: "other_criminals", name: "9 / 9 — Other Criminals" }
  ],

  tipsAndTricks: [
    {
      id: "trunk-outfits",
      title: "5-Slot Trunk Outfit Optimization",
      bullets: [
        "Leave hats, glasses, and masks OFF saved outfits—keep them on the item wheel so outfit swaps never reset your Appearance slot.",
        "Slots 1–4: Distinct outfits with a removable jacket—equipping body armor automatically removes the jacket, triggering an outfit change.",
        "Slot 5: Gym gear as a dedicated throwaway outfit (change out anytime; DO NOT grab stray bank vests while wearing gym gear or it breaks on-foot removal).",
        "Remove body armor BEFORE swapping outfits at the trunk, and treat boats (scuba), beach bags (swimwear), and store racks as last-resort free field swaps."
      ]
    },
    {
      id: "underwater-panic",
      title: "Panic Reset Underwater",
      body: "In a panic, dive underwater until your minimap marker turns gray (out of sight), ditch your throwaway outfit underwater, and swim away before surfacing."
    },
    {
      id: "night-stealth",
      title: "Run Stealth at Night & Shoot Out Lights",
      bullets: [
        "Enemy vision shrinks at night; sleep at a safehouse to force nighttime before tough raids.",
        "Shoot out nearby lights to create dark cover or distract nearby guards out of position."
      ]
    },
    {
      id: "fast-getaway-prep",
      title: "Fast Getaway Prep (Engine, Trunk & Door Open)",
      body: "Double-tap Triangle to exit with the engine running and pop the trunk open; immediately run as you exit to leave the driver's door open too."
    },
    {
      id: "spawn-manipulation",
      title: "Vehicle Spawn Manipulation",
      body: "When summoning via Scooter Bros (Ch. 2+) or Joey (Ch. 1), turn your back toward the road where you want the car and look straight down to pull the spawn as close as possible."
    },
    {
      id: "pre-entry-tagging",
      title: "Pre-Entry Tagging (Outdoors vs. Indoors)",
      bullets: [
        "Outdoors / Hideouts: Walk the outer perimeter with binoculars and tag enemies before entering.",
        "Indoors / Banks & Shops: Walk in wearing plain clothes (no mask) and press L2 to tag guards, then exit, mask up, and hit the rear/side door."
      ]
    },
    {
      id: "safe-rush",
      title: "Safe-Rush for Undetected Bonus",
      body: "Cracking a safe while undetected locks in an extra stealth bonus immediately—great for grinding back up to Professional after loud runs."
    },
    {
      id: "fast-loud-clear",
      title: "Fast Loud Clear (Cop Sweep)",
      body: "Toss a grenade over the wall to pull police into clearing the gang for you—skip on THREATEN FOR CODE sites."
    },
    {
      id: "lethal-vs-nonlethal",
      title: "Lethal vs. Non-Lethal (Gang Enemies)",
      body: "Killing gang members won't tank your criminal rating like killing police, guards, or civilians—it only forfeits the non-lethal bonus. Use non-lethal takedowns or yellow weak-point shots for max gains."
    },
    {
      id: "fast-trunk",
      title: "Fast Trunk Access (Animation Skip)",
      body: "Slim jim the door, then immediately run away to cancel the get-in/get-out animation and pop the trunk directly. (On key-cloner cars, use the cloner straight at the trunk.)"
    },
    {
      id: "carry-first",
      title: "Carry First, Loot Second (Body-Pickup Bug)",
      body: "Looting triggers a cash-counter delay that cancels your first pickup attempt. Immediately hoist and move the body behind cover first, then loot."
    },
    {
      id: "fast-looting",
      title: "Hold Triangle to Loot & Jewelry Store Sweep",
      body: "Hold Triangle instead of mashing to loot faster without accidentally grabbing hostages. In jewelry stores, shoot all display cases with a silenced weapon first, then hold Triangle down the row."
    },
    {
      id: "never-skip-bathrooms",
      title: "Never Skip Bathrooms",
      bullets: [
        "Toilet Tanks: Pop Focus—hidden tank loot glows through the lid (lift quietly or shoot off with a silenced pistol).",
        "First Aid Kits: Often stocked with Zombex and Adrenalin.",
        "Sink: Wash your face to refill Focus."
      ]
    },
    {
      id: "protein-trash-buff",
      title: "3-Stat Protein Shake + Trash Bin Trick",
      body: "Drink a protein shake for Health + Stamina, then toss the empty bottle into a trash bin for a free Focus boost + Professional pop-up."
    },
    {
      id: "skim-coke",
      title: "Skim Cocaine Baggies (Emergency Stamina)",
      body: "Press X (PS5) / A (Xbox) on your stash bag in the weapon wheel to skim small baggies (~30s supercharged stamina at a health cost; cannot be fenced afterward)."
    },
    {
      id: "partner-exploits",
      title: "Leverage Both Characters (Deliveries, ATMs & Vaults)",
      bullets: [
        "Car Deliveries: Put partner in target car, switch to other character, use RideMe to fast-travel to drop-off—partner arrives unscratched.",
        "ATM Winch Towing: Hook ATM, put partner at the wheel, switch characters and tell partner to follow to skip chases.",
        "Bank Vaults: Fill Char 1's 2 bags → switch to Char 2 → order Char 1 to wait in car → fill Char 2's bags → switch to Char 1 and order Char 2 to distract the law as you drive off."
      ]
    },
    {
      id: "manure-carcass",
      title: "Manure Sprayer / Deer Carcass Clear (Small Shops)",
      body: "Dropping a deer carcass in the middle of a small shop clears civilians out just like the manure sprayer trick (smaller animals like chickens did not work on enemy clerks)."
    }
  ],

  glitches: [
    {
      id: "gl_thrax_lights",
      name: "Truffade Thrax — Sport Hood Lights Front Hitbox",
      status: "WORKING",
      verified: "Dec 27, 2026 (1.003.001)",
      summary: "Wasteland Off-Road → Bodywork → Lights → Front Lights → Sport Hood Lights ($1,050–$1,250). Creates an invisible front-center hitbox that shrugs off direct head-on crashes.",
      steps: [
        "Confirmed Thrax-only so far (side impacts and multi-car pileups still damage the car).",
        "Pair with Classic Muscle Wheel Kit (Capri Classic) → Extreme Off-Road tires (Wasteland Off-Road) → Roll Cage LAST (Euroform Automotive)."
      ]
    },
    {
      id: "gl_ladder_dupe",
      name: "Solo Ladder Stash Bag & Ghost Bag Glitch",
      status: "WORKING",
      verified: "Dec 27, 2026 (1.003.001)",
      summary: "Works at Crosstown Cutz tower ladder and Yasmani's Little Cuba ladder.",
      steps: [
        "Stand back-to-ladder, drop filled bag (Hold Circle), look down, tap Triangle, and spin to climb the ladder as the bag swings onto your shoulder.",
        "SAFE CAP: Stop duplicating each bag between $250,000 and $293,000—pushing past ~$300k–$325k rolls it back to ~$180k."
      ]
    },
    {
      id: "gl_sinfrontera",
      name: "Sinfrontera National Bank — Pickup Tailgate Entry",
      status: "WORKING",
      verified: "Dec 28, 2026 (1.003.001) — Elevator respawn CONFIRMED NOT WORKING",
      summary: "Reverse empty open-bed pickup (no front winch/rear tow hook) to glass side doors post-Cartel Heist, open tailgate to pin character, swap characters to clip inside.",
      steps: [
        "Confirmed Dec 28: All 4 main-floor safes (~$7.5k–$10k marked bills each) + drawers are lootable; use Snap Gun on interior doors.",
        "Confirmed Dec 28: Riding the elevator down to the locked vault and back up does NOT respawn the safes.",
        "Exit by reloading a manual save or using partner regroup."
      ]
    },
    {
      id: "gl_fleeca_vault",
      name: "Fleeca Bank (Ocean Beach) — Vault Handle Shot",
      status: "NEEDS TESTING",
      verified: "Reported Dec 30, 2026",
      summary: "Push against right wall and shoot bottom of vault handle with Vom Feuer VF5C (no armored truck needed). Reportedly nets $80k–$100k+.",
      steps: [
        "Test alarm timing, payout, and whether other SMGs/banks work."
      ]
    },
    {
      id: "gl_belpoint_bobcat",
      name: "Belpoint Flamingo Bobcat — Repeatable Trunk Loot",
      status: "WORKING",
      verified: "Dec 27, 2026 (REPEATABLE)",
      summary: "Red '84 Bobcat near Belpoint ranger station respawns trunk loot after driving to the pond turnaround and back (stack bags in boat at dock; survives leaving island)."
    },
    {
      id: "gl_cottonmouth_car",
      name: "Cottonmouth Lake Rusted Swamp Car",
      status: "WORKING",
      verified: "ONE-TIME ONLY — DO NOT LEAVE AREA",
      summary: "SE of Sunrise RV Park: 3 coke bricks ($1,200/trunk) refill while staying nearby, then lock permanently once you leave or reload. Hard save first and fill a 10-slot van before leaving."
    },
    {
      id: "gl_crouch_drop",
      name: "Old Crouch-Drop Stash Bag Duplication",
      status: "PATCHED",
      verified: "Patched Dec 8, 2026 (1.003.001)",
      summary: "Silently patched in Update 1.003.001. Use the Solo Ladder method instead."
    },
    {
      id: "gl_phone_clip",
      name: "Phone Wall-Clip (Early Andrew Node Thrax)",
      status: "PATCHED",
      verified: "Patched Dec 8, 2026 (TU 930.087.001)",
      summary: "Fixed in official patch notes."
    },
    {
      id: "gl_teddy_van",
      name: "Teddy Bear Van / Apollo Aggregates Warehouse Loop",
      status: "PATCHED",
      verified: "Patched late Nov 2026",
      summary: "No longer resets reliably on short drive-aways."
    }
  ],

  hideouts: [
    // 1. Kingfishers
    { id: "kf_manatee", group: "kingfishers", name: "Manatee Motel", subtitle: "Grassrivers (South of Hamlet)", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "TBD", bodies: "TBD", extras: ["Security: HIGH | Take: $2,800–$6,200"] },
    { id: "kf_sunrise", group: "kingfishers", name: "Sunrise RV Park", subtitle: "Grassrivers (North of Cottonmouth Lake)", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: { code: "6769", source: "Shack / welcome center drawers" }, park: "TBD", entry: "TBD", bodies: "TBD", extras: ["Scorpio Kingfishers Akulus scoped revolver in central trailer."] },
    { id: "kf_shacks", group: "kingfishers", name: "Fishing Shacks", subtitle: "Wetman Bay", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "TBD", bodies: "TBD", extras: [] },

    // 2. Kolt & Associates
    { id: "ka_kingpin", group: "kolt", name: "Kingpin Bowling", subtitle: "Southern Port Gellhorn", authorPreference: false, tags: [{ label: "GO HERE FIRST", style: "amber", detail: "Brooks Boatworks map" }], safeCode: { code: "0300", source: "Brooks Boatworks wall map" }, park: "TBD", entry: "TBD", bodies: "TBD", extras: ["Gutterball Moreland 850 shotgun, Crowex Octane 'Orca' watch. Stepping into front-right office spawns 4 guards behind you."] },
    { id: "ka_june", group: "kolt", name: "June Warehouse", subtitle: "Central Port Gellhorn", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "Gap in wire fence (south side)", bodies: "TBD", extras: ["Vapid Truth & Justice Caracara (#1 Strength truck — keep on Run 2!), Kolt & Associates Vatra SMG, no-code safe."] },
    { id: "ka_stash", group: "kolt", name: "Stash House", subtitle: "Northern Port Gellhorn", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "TBD", bodies: "TBD", extras: ["No-code safe, Kolt & Associates 556 rifle."] },
    { id: "ka_brooks", group: "kolt", name: "Brooks Boatworks", subtitle: "Northern Port Gellhorn", authorPreference: false, tags: [{ label: "GO HERE FIRST", style: "amber", detail: "3-Code Wall Map" }], safeCode: { code: "6823", source: "Small eastern shed wall map" }, park: "TBD", entry: "TBD", bodies: "TBD", extras: ["Wall map unlocks Brooks (6823), Kingpin Bowling (0300), and La Cascara Motel (6969). Clunker 556 rifle + Vapid Smuggler Caracara."] },
    { id: "ka_cascara", group: "kolt", name: "La Cascara Motel", subtitle: "Western Port Gellhorn", authorPreference: false, tags: [{ label: "GO HERE FIRST", style: "amber", detail: "Brooks Boatworks map" }], safeCode: { code: "6969", source: "Brooks Boatworks wall map" }, park: "TBD", entry: "TBD", bodies: "TBD", extras: ["Scrapper VF5C suppressed SMG + Vapid Firebug Dominator."] },

    // 3. M7
    {
      id: "m7_nova", group: "m7", name: "Nova Auto Junkyard", subtitle: "Hamlet", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }],
      safeCode: { code: "7777", source: "Car license plate / wall behind safe" },
      park: "SE corner gap between the two buildings (car hidden under bridge for clean escape).",
      entry: "Jump off parked car to roof → drop into SE building with the car (barbed-wire gaps along east wall as alt).",
      bodies: "Drop indoor guard, then whistle-lure enemies to the SE corner in full stealth.",
      extras: ["Unbreachable perimeter (climb-over only). Marabunta Grande KZ-59 + Albany Teniente Mañana."]
    },
    {
      id: "m7_weed", group: "m7", name: "Weed Grow", subtitle: "East of Lake Tallaloko (Lummox County)", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }, { label: "BREACHABLE FENCE", style: "cyan" }],
      safeCode: null,
      park: "SE corner — knock down fence with car and leave it open & running at the breach point.",
      entry: "SE corner vehicle breach (avoid SW corner — patrolling guards; barbed wire blocks car jump-overs).",
      bodies: "Pull guards toward SE breach corner.",
      extras: ["2 codeless safes (warehouse + caravan), Marabunta Grande Type 9 SMG, Albany Verdant Buccaneer, bonus contraband in open storage truck left of main warehouse."]
    },

    // 4. La Polilla Negra
    {
      id: "lpn_watson", group: "lpn", name: "Watson Bay Safehouse", subtitle: "Watson Bay", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }, { label: "WATCH FOR", style: "amber", detail: "Cowboy Hats" }],
      safeCode: { code: "1819", source: "Upstairs kitchen PC email" },
      park: "Roadside away from front gate (or water/dock approach).",
      entry: "Unbreachable wall (no barbed wire) — climb over blue tarp along waterside fence and head straight upstairs.",
      bodies: "Clear upstairs rooms first; drop down to lower garage for Canis Black Moth Kamacho.",
      extras: ["La Polilla Negra VF-G1 rifle, B&G Ark Royal Quantum watch, cowboy hats available to save to gear. No active CCTV."]
    },
    { id: "lpn_palmer", group: "lpn", name: "Palmer Fishing Warehouse", subtitle: "Bobcat Key / Watson Bay", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: { code: "1886", source: "Central ground-floor PC" }, park: "TBD", entry: "Hole in west fence", bodies: "TBD", extras: ["2nd-floor wall map marks underwater wreck X locations."] },

    // 5. Final Chapter
    { id: "fc_farmfix", group: "final_chapter", name: "Farm Fix Meth Lab", subtitle: "Belville (McKittrick Farm)", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: { code: "2121", source: "Notepad in Crystal lab" }, park: "TBD", entry: "TBD", bodies: "TBD", extras: ["Throttler Verro shotgun + Western Searing Zombie Bobber (confirmed two-stage completion when ridden outside boundary)."] },
    {
      id: "fc_biker", group: "final_chapter", name: "Biker Hideout (The Thirsty Wolf)", subtitle: "Belville / Ambrosia", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }, { label: "WATCH FOR", style: "amber", detail: "Unique Helmet + Tied Events" }],
      safeCode: { code: "1982", source: "Black Final Chapter flag in back room" },
      park: "Back or side under the trees (cops roll in from the front).",
      entry: "Walk inside bar to tag criminals first → circle to side gate → clear 2 gate guards.",
      bodies: "Whistle-lure everyone to open side gate; stack behind fence next to dumpsters under the trees.",
      extras: [
        "Van right next to side gate holds 3 bricks of cocaine.",
        "Final Chapter Biker Helmet on workbench behind purple LCC Monarch Avarus (shared permanent unlock for both chars).",
        "Tied Event (Likely One-Time): MC Stash Delivery (order drink at bar → courier drops stash bag).",
        "Exit via back road behind bar to trigger Jimmy Figg Robbery + Jimmy Figgs Seaplane Base simultaneously (2 stash bags)."
      ]
    },
    { id: "fc_hogstars", group: "final_chapter", name: "Hog Stars Garage", subtitle: "Central Ambrosia", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "East side guard → roof ladder → skylight drop", bodies: "TBD", extras: ["Bravado Devil's Rope Gauntlet (bulletproof glass, $8,500 reg, NO FULL KITS) + Final Chapter Shortstraw shotgun."] },
    { id: "fc_irons", group: "final_chapter", name: "Irons Building Supply", subtitle: "West Ambrosia", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "Gap in metal fence + fixed wall ladder to roof", bodies: "TBD", extras: ["Final Chapter KVGA-12 shotgun + safe (no vehicle)."] },

    // 6. San4San
    { id: "s4s_parlor", group: "san4san", name: "Parlor Apartments", subtitle: "Rockridge", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "East entrance into Apt 102", bodies: "TBD", extras: ["San4San Gorse 425 shotgun + codeless lounge safe. Parked car trunks outside farm rare hats."] },
    {
      id: "s4s_janjak", group: "san4san", name: "Janjak's Garage", subtitle: "La Perle", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }],
      safeCode: { code: "4444", source: "White kitchen fridge note or Tulip license plate" },
      park: "Gap between buildings on south side, backed up to gate (cops enter via east/west main gates).",
      entry: "South: Jump fence or break gate (won't alert right guard) → roof ladder. North: North building roof → ladder down into NW corner of yellow zone behind shipping container.",
      bodies: "South: Whistle-lure outside crew to roof & stack behind ACs. North: Lure & stack in NW corner behind shipping container.",
      extras: ["San4San KZ-59 in office; Declasse Pink Gin Tulip (plate 4444) in main bay; use east gate 3-light panel to exit."]
    },
    { id: "s4s_sneaker", group: "san4san", name: "Illegal Sneaker Trade", subtitle: "Drip Drops (Jules Mall, La Perle)", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: { code: "4124", source: "Note inside Drip Drops back safe" }, park: "TBD", entry: "Back alley double metal door", bodies: "TBD", extras: ["Codeless back-room safe → code 4124 opens Room 12 kitchen safe across the alley."] },
    { id: "s4s_trap", group: "san4san", name: "La Perle Trap House", subtitle: "NW La Perle", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "TBD", bodies: "TBD", extras: ["Pegassi Charred Toros (6-slot getaway, plate GNG 5TA) + Chromium W-10 suppressed SMG on bedroom bed."] },
    {
      id: "s4s_sound", group: "san4san", name: "Sound4Sound Studio", subtitle: "Stockyard", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }, { label: "WATCH FOR", style: "amber", detail: "Bulletproof Windsor" }],
      safeCode: null,
      park: "Rear alley away from front street.",
      entry: "Back door entry (no fence breach needed).",
      bodies: "Clear interior rooms quietly; watch workers cutting extra loot from tires.",
      extras: ["Buckingham Bourbon Windsor (bulletproof windows/tires — raise roof, NO FULL KITS). Confirmed full stealth Undetected run."]
    },

    // 7. PTT Youngin$
    {
      id: "ptt_illegal", group: "ptt", name: "Illegal Goods Store", subtitle: "Northern Southside (Ultimate Edition)", authorPreference: true, ultimateOnly: true,
      tags: [{ label: "Author's Preference", style: "green" }, { label: "ULTIMATE EDITION", style: "purple" }, { label: "WATCH FOR", style: "amber", detail: "Gas Station Event" }],
      safeCode: null,
      park: "Between Ron Stop 'N' Snack gas station and the encounter.",
      entry: "Roof hatch drop (ladder facing gas station) or side open gate — enemies are spread out.",
      bodies: "Pick off isolated guards quietly.",
      extras: [
        "Tied Random Event (Gas Station Lot): Video-shoot crew around car → cops chase them off → loot car for 3 bags narcotics + police cars for armor/weapons.",
        "Extra loot: Cash counters near ATM, weed on tables, office counting machine, jewelry. Vehicles inside only hold gray weapons/ammo.",
        "Getaway: Maibatsu Tropical Manchez motorcycle via front jump ramp."
      ]
    },
    { id: "ptt_kamar", group: "ptt", name: "Kamar Devon Community Center", subtitle: "Southside", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "TBD", bodies: "TBD", extras: [] },
    { id: "ptt_southside", group: "ptt", name: "Southside Trap House", subtitle: "Central Southside", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "TBD", bodies: "TBD", extras: ["B&G Ark Royal Ashore Watch on kitchen counter (no safe)."] },

    // 8. The Guardia Brothers
    {
      id: "gb_casa", group: "guardia", name: "Casa Guardia", subtitle: "Little Cuba", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }, { label: "GO HERE FIRST", style: "amber", detail: "Saber Facility map" }, { label: "LOUD PERK", style: "red" }],
      safeCode: { code: "1965", source: "Saber Shipping Facility wall map" },
      park: "West property → break rear fence → under rear bridge (or between rear motorcycle & fence to tag 4).",
      entry: "West gate (opens before yellow border) → SE ladder behind roof guard → back steps to window for safe guard.",
      bodies: "Downstairs behind blue tarp (just inside back door) — tag through hole, whistle-lure, and stack out of sight.",
      extras: [
        "Both roof hatches can spawn closed — use back steps/window instead.",
        "Guards will NOT climb ladder to roof; safe-corner whistle lures pull unwanted attention.",
        "LOUD PERK: Roof launcher funnels enemies up to roof; alerting forces guard to open safe.",
        "Orange Benefactor Nightlight Schafter in courtyard."
      ]
    },
    {
      id: "gb_yard", group: "guardia", name: "Saber Shipping Yard", subtitle: "Little Cuba (Waterside)", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }, { label: "GO HERE FIRST", style: "amber", detail: "Saber Facility map" }],
      safeCode: { code: "8046", source: "Saber Shipping Facility wall map" },
      park: "Under bridge behind pillars near homeless area (opposite main gates), car open & running.",
      entry: "Hole in fence right next to bridge parking spot (alt: waterside window entry; skip electrical-box blue roof mantle).",
      bodies: "Behind covered crates along perimeter fence or back office corner.",
      extras: [
        "Panic Escape (Water): See Panic Reset Underwater in Tips & Tricks.",
        "The Guardian ES18 pistol + Dundreary Cherry Bomb Chino (hit gate switch/laptop before driving out)."
      ]
    },
    {
      id: "gb_facility", group: "guardia", name: "Saber Shipping Facility", subtitle: "Balsero (Westbrook Dr)", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }, { label: "GO HERE FIRST", style: "amber", detail: "3-Code Wall Map" }],
      safeCode: { code: "1122", source: "Upstairs office wall map" },
      park: "Roof Route: Clear 2 SE gate guards → reverse through locked SW gate to yellow lift. Front Route: Right in front of front doors. Alt: U-shaped warehouse north of entrance.",
      entry: "Roof Route: Ride yellow lift to roof → office. Front Route: Walk in front doors → drop 2 TV guards.",
      bodies: "Roof Route: Whistle-lure downstairs crew up into cleared upstairs office. Front Route: Stack TV duo + downstairs crew behind front room bar.",
      extras: [
        "Wall map upstairs logs 1122 (Facility), 1965 (Casa Guardia), and 8046 (Yard). No Tuesday manifest exists.",
        "Keep gym gear in Trunk Slot 5 (no reliable scuba spawned on facility boats); Panic Reset Underwater works here.",
        "Hotwire locked transit vans outside shutters for bonus coke bricks."
      ]
    },

    // 9. Other Criminals
    { id: "oc_cigar", group: "other_criminals", name: "Cigar Import Front (Palmis Liquor)", subtitle: "South La Perle", authorPreference: false, tags: [{ label: "WATCH FOR", style: "amber", detail: "White-Shirt Door Code NPC" }], safeCode: { code: "1426", source: "Door code (wait for white-shirt NPC or threaten clerk); safe is Break Open" }, park: "TBD", entry: "Rear red-trimmed metal door (Break Open / Snap Gun)", bodies: "TBD", extras: ["Special hat spawns on couch inside; safe is codeless Break Open."] },
    {
      id: "oc_leonida", group: "other_criminals", name: "Leonida Carrier Warehouse", subtitle: "Balsero Industrial", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }],
      safeCode: { code: "9256", source: "Small office laptop email" },
      park: "Near rail tracks / back ladder (best with partner for double takedowns).",
      entry: "Rear Ladder / Roof Hatch Drop (or SW fence gap + shipping containers to clear yard first).",
      bodies: "Pull 2 office guards into hallway → stash in bathroom → clear safe (9256) → Kamacho room (3 guards) → weapons/ammo room (watch open garage door) → headphones guy last.",
      extras: ["Crowex Octane 'Midas' watch, GRX 556 rifle, Canis Gunrunner Kamacho, H-AT launcher in headphones guy's side room."]
    },
    {
      id: "oc_chatfield", group: "other_criminals", name: "Chatfield Storage & Logistics", subtitle: "NW Waxman Island", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }],
      safeCode: { code: "5800", source: "Laptop inside open red container" },
      park: "Behind Pay 'n' Spray.",
      entry: "Behind Pay 'n' Spray → unlocked gate at water's edge behind shipping containers.",
      bodies: "Drop gate guard → whistle-lure behind shipping containers → push north along water's edge to middle containers.",
      extras: [
        "Watch out for guard hiding inside the blue container next to the red code container.",
        "Upstairs office door cannot be Snap-Gunned — clear entire yard before kicking it in to keep full stealth.",
        "Quarter Mile ES9 (best silenced pistol) + Progen Purple Drank Emerus (use booth button for gate)."
      ]
    },
    {
      id: "oc_slator", group: "other_criminals", name: "Slator Towing Inc.", subtitle: "South Salton", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }, { label: "BEWARE OF DOG", style: "red" }, { label: "BREACHABLE FENCE", style: "cyan" }],
      safeCode: null,
      park: "North alley → drive through breakable fence → park behind small shed.",
      entry: "Jump onto small shed → north roof (use box truck to reach opposite roof for remaining guards).",
      bodies: "Whistle-lure up to north roof, knock out, and toss bodies over edge beside the shed.",
      extras: ["Codeless small safe + Imponte Bloodbath Phoenix."]
    },
    { id: "oc_vespucci", group: "other_criminals", name: "Vespucci Mansion", subtitle: "Vespucci Island", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "Low wall beside front gate", bodies: "TBD", extras: ["Progen Royal Ruby Emerus (stealable in Ch. 1, tracker-free)."] },
    { id: "oc_oceanlab", group: "other_criminals", name: "Ocean Beach Lab", subtitle: "Behind Gabriel Wexler Salon", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "West alley behind salon", bodies: "TBD", extras: ["Zodiac Nipper .38 pistol + codeless office safe."] },
    { id: "oc_gasmeth", group: "other_criminals", name: "Gas Station Meth Front", subtitle: "Emerald Springs", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "TBD", bodies: "TBD", extras: [] },
    {
      id: "oc_indweed", group: "other_criminals", name: "Industrial Weed Grow", subtitle: "North Mariana County", authorPreference: true,
      tags: [{ label: "Author's Preference", style: "green" }, { label: "SNIPER / RIFLE SPOT", style: "cyan" }],
      safeCode: null,
      park: "West side near smokestack / orange containers (testing east side).",
      entry: "Run at night & shoot out lights. Clear outside first, then work top-down inside (upper office is on west side by smokestack).",
      bodies: "Drop upper-catwalk guards first so they don't spot ground clears.",
      extras: [
        "Only hideout recommending a long-range rifle/sniper: Black Eagle Import M306 TMR (default) or GRX 556.",
        "Watch out for roaming patrol truck on the east side.",
        "Chronic Vatra SMG, Vapid Cultivator Sandking, codeless upstairs safe."
      ]
    },
    { id: "oc_mill", group: "other_criminals", name: "Mill Station Radar Base", subtitle: "Grassrivers", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "Rear brown shipping container → roof hatch", bodies: "TBD", extras: ["Hostile Super400 shotgun + codeless safe + permanent Health injection."] },
    { id: "oc_walker", group: "other_criminals", name: "Walker Farm", subtitle: "Frogswater", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "SE covered hay bales over fence behind silos", bodies: "TBD", extras: ["Codeless safe + shrooms in 3 rooms. Civilian worker test target."] },
    { id: "oc_backroom", group: "other_criminals", name: "Backroom Weed Front", subtitle: "Southern Port Gellhorn", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "TBD", bodies: "TBD", extras: [] },
    { id: "oc_exotic", group: "other_criminals", name: "Exotic Animals Front", subtitle: "Key Lento", authorPreference: false, tags: [{ label: "Route TBD", style: "muted" }], safeCode: null, park: "TBD", entry: "Back fence behind Three Sheets Liquor", bodies: "TBD", extras: ["Talk to parrot twice for one-time generator vent stash (~$1,366) + repeatable back-room safe."] },
    { id: "oc_carter", group: "other_criminals", name: "Carter Mining Boathouse", subtitle: "Bonanza (Lummox County)", authorPreference: false, tags: [{ label: "RANDOMIZED CODE", style: "amber" }], safeCode: null, park: "TBD", entry: "West exterior ladder to roof → drop onto dock container", bodies: "TBD", extras: ["Green sticky note on ground-floor left worktable gives session's randomized 4-digit safe code."] }
  ]
};
