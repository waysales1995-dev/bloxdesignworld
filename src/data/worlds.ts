export type WorldCategory = 'Simulator' | 'Tycoon' | 'Prototype' | 'Archive';
export type World = {
  slug: string;
  title: string;
  category: WorldCategory;
  status: string;
  image: string;
  oneLiner: string;
  description: string;
  players: string;
  loop: string[];
  economy: { label: string; value: string }[];
  notes: string[];
  patchLog: { date: string; title: string; body: string }[];
  tags: string[];
  genre: string;
  minutes: string;
  playUrl?: string;
};

export const worlds: World[] = [
  {
    slug: 'neon-racer-tycoon',
    title: 'Neon Racer Tycoon',
    category: 'Tycoon',
    status: 'Live on Roblox',
    image: '/images/ember-foundry.png',
    oneLiner: 'Build out your garage and turn every upgrade into a faster run.',
    description:
      'A playable Roblox tycoon focused on building up a racing setup, stacking upgrades, and unlocking faster vehicles and lanes. Swap in your exact economy numbers and patch notes as you roll out updates.',
    players: 'Public server',
    loop: ['Build station', 'Earn cash', 'Upgrade rides', 'Expand track'],
    economy: [
      { label: 'Starting lane', value: 'Update with live value' },
      { label: 'First vehicle upgrade', value: 'Update with live value' },
      { label: 'Rebirth / boost', value: 'Update with live value' },
    ],
    notes: [
      'Swap the placeholder image for a real Neon Racer Tycoon thumbnail when ready.',
      'Use the rebirth payback calculator on /tools to double-check mid-game upgrade pacing.',
    ],
    patchLog: [
      {
        date: 'LIVE',
        title: 'Added to Blox Design World',
        body: 'Connected the live Neon Racer Tycoon Roblox experience link.',
      },
    ],
    tags: ['live build', 'tycoon', 'racing'],
    genre: 'Racing / Tycoon',
    minutes: 'Playable now',
    playUrl:
      'https://www.roblox.com/share?code=cf2467d27dd6d84eb799a357e2333758&type=ExperienceDetails&stamp=1797684770358',
  },
  {
    slug: 'snow-removal-simulator',
    title: 'Snow Removal Simulator',
    category: 'Simulator',
    status: 'Live on Roblox',
    image: '/images/orbit-garden.png',
    oneLiner: 'Clear the drift, upgrade your gear, and keep the routes open.',
    description:
      'A playable Roblox simulator built around clearing snow, cashing in your haul, and upgrading tools to handle heavier areas faster. Swap in your live progression numbers and update logs as new zones ship.',
    players: 'Public server',
    loop: ['Clear snow', 'Cash out', 'Upgrade gear', 'Unlock next zone'],
    economy: [
      { label: 'Starter tool', value: 'Update with live value' },
      { label: 'First upgrade', value: 'Update with live value' },
      { label: 'Next zone cost', value: 'Update with live value' },
    ],
    notes: [
      'Swap the placeholder image for a real Snow Removal Simulator thumbnail when ready.',
      'Keep first-minute tool upgrades close to spawn so new players feel the speed jump quickly.',
    ],
    patchLog: [
      {
        date: 'LIVE',
        title: 'Added to Blox Design World',
        body: 'Connected the live Snow Removal Simulator Roblox experience link.',
      },
    ],
    tags: ['live build', 'simulator', 'playable'],
    genre: 'Snow / Simulator',
    minutes: 'Playable now',
    playUrl:
      'https://www.roblox.com/share?code=162e8d82edb9414bb755d7654a08cf9a&type=ExperienceDetails&stamp=1797715642531',
  },
  {
    slug: 'skyline-salvage',
    title: 'Skyline Salvage',
    category: 'Simulator',
    status: 'Concept build',
    image: '/images/skyline-salvage.png',
    oneLiner: 'Turn rooftop scrap into a better route through the clouds.',
    description:
      'A rooftop salvage loop built around short runs, visible upgrades and a reason to come back to the same block. The draft version keeps the first lift close to spawn so a new player sees the loop before the first minute is gone.',
    players: '1–8 (draft target)',
    loop: ['Sort scrap', 'Run the lift', 'Cash out', 'Extend the route'],
    economy: [
      { label: 'Starting haul', value: '24 credits' },
      { label: 'Lift upgrade', value: '180 credits' },
      { label: 'Route bonus', value: '×1.6 draft' },
    ],
    notes: [
      'The first carry capacity upgrade should land before the first long walk back.',
      'Keep the cashout platform in view from the spawn roof.',
      'Test whether the lift saves enough time to feel like a purchase, not a toll.',
    ],
    patchLog: [
      {
        date: 'DRAFT / 01',
        title: 'Loop sketch',
        body: 'Four rooftop stations and one lift route. Distances and prices are placeholders.',
      },
      {
        date: 'NEXT PASS',
        title: 'Playtest needed',
        body: 'Measure the walk-to-cashout time with fresh players before tuning the first upgrade.',
      },
    ],
    tags: ['carry loop', 'vertical route', 'early economy'],
    genre: 'Skyline / Salvage',
    minutes: '4 min loop target',
  },
  {
    slug: 'ember-foundry',
    title: 'Ember Foundry',
    category: 'Tycoon',
    status: 'Concept build',
    image: '/images/ember-foundry.png',
    oneLiner: 'A small factory where each machine earns its floor space.',
    description:
      'A compact dropper-to-upgrade tycoon about laying out a clean production line. The point is the gap between a satisfying first machine and an overbuilt factory that only pays off at the end.',
    players: '1–6 (draft target)',
    loop: ['Buy a dropper', 'Route the ingots', 'Upgrade the press', 'Open the next bay'],
    economy: [
      { label: 'Dropper output', value: '8 ingots / min' },
      { label: 'Press cost', value: '640 credits' },
      { label: 'Bay 2 target', value: '3.2× return' },
    ],
    notes: [
      'Keep output and cashout feedback in the same sightline.',
      'A second conveyor bend adds texture but also hides the product; prototype both versions.',
      'The listed rate is a tuning placeholder, not a live server value.',
    ],
    patchLog: [
      {
        date: 'DRAFT / 01',
        title: 'Factory footprint',
        body: 'One machine chain laid out on a 5 × 9 stud bay for early readability.',
      },
      {
        date: 'NEXT PASS',
        title: 'Rate test',
        body: 'Compare a steady 8/min line against a bursty, upgrade-triggered line.',
      },
    ],
    tags: ['dropper math', 'factory layout', 'upgrade pacing'],
    genre: 'Factory / Tycoon',
    minutes: '6 min loop target',
  },
  {
    slug: 'orbit-garden',
    title: 'Orbit Garden',
    category: 'Simulator',
    status: 'Concept build',
    image: '/images/orbit-garden.png',
    oneLiner: 'Grow a pocket greenhouse and carry its seeds between tiny moons.',
    description:
      'A gentle harvest simulator with short return trips and a deliberately legible rebirth. The moon is small on purpose: every new bed should change the shape of the route, not just the number on the counter.',
    players: '1–10 (draft target)',
    loop: ['Plant a bed', 'Harvest pods', 'Trade for seeds', 'Rebuild with a boost'],
    economy: [
      { label: 'Starter harvest', value: '5 pods / bed' },
      { label: 'Seed packet', value: '90 pods' },
      { label: 'Rebirth gain', value: '+35% draft' },
    ],
    notes: [
      'If the first garden takes more than three harvests to reach the seed packet, cut a step.',
      'New beds need a visible silhouette change from the spawn ring.',
      'Rebirth gain is a placeholder; compare it against the time spent rebuilding.',
    ],
    patchLog: [
      {
        date: 'DRAFT / 02',
        title: 'Bed spacing pass',
        body: 'Garden paths widened in the concept map so planted rows stay readable on mobile.',
      },
      {
        date: 'NEXT PASS',
        title: 'Rebirth breakpoint',
        body: 'Check if the second seed tier is reached before a player wants to rebirth.',
      },
    ],
    tags: ['harvest loop', 'rebirth', 'mobile paths'],
    genre: 'Moon / Garden',
    minutes: '3 min loop target',
  },
  {
    slug: 'harbor-loop',
    title: 'Harbor Loop',
    category: 'Prototype',
    status: 'Greybox notes',
    image: '/images/harbor-loop.png',
    oneLiner: 'A tiny dock map for testing whether a route reads at a glance.',
    description:
      'This is a mechanics sandbox, not a finished place. Three floating docks test a single question: can players understand the conveyor-to-crane loop without a tutorial panel?',
    players: '2–4 (test target)',
    loop: ['Load the dock', 'Signal the crane', 'Send the ferry', 'Reset the route'],
    economy: [
      { label: 'Route length', value: '3 docks' },
      { label: 'Crane reach', value: '11 studs' },
      { label: 'Test target', value: '1 clear loop' },
    ],
    notes: [
      'The return ferry currently crosses the loading lane; that might create useful friction or just block the view.',
      'No progression curve yet. This scene exists to settle sightlines first.',
      'Do not treat the sample geometry as a released build.',
    ],
    patchLog: [
      {
        date: 'GREYBOX / 01',
        title: 'Dock path blockout',
        body: 'Three bays connected in a loop, with temporary crane reach markers.',
      },
      {
        date: 'NEXT PASS',
        title: 'Ferry conflict',
        body: 'Run a two-player test and check whether the return path interrupts loading.',
      },
    ],
    tags: ['greybox', 'route clarity', 'co-op test'],
    genre: 'Harbor / Prototype',
    minutes: '2 min test',
  },
  {
    slug: 'cloud-cartographers',
    title: 'Cloud Cartographers',
    category: 'Archive',
    status: 'Shelved prototype',
    image: '/images/cloud-cartographers.png',
    oneLiner: 'A quiet route-mapping idea that never earned a clear first objective.',
    description:
      'An archived world sketch about surveying bridges between drifting islands. The map art worked better than the first-minute loop, so the concept went back on the shelf before it became a playable place.',
    players: 'Solo test (old target)',
    loop: ['Survey a ledge', 'Place a marker', 'Trace the bridge', 'Return to the map table'],
    economy: [
      { label: 'Map markers', value: '3 draft types' },
      { label: 'Survey loop', value: '2 islands' },
      { label: 'Release status', value: 'Shelved' },
    ],
    notes: [
      'The first objective was hard to explain without a map overlay.',
      'A bridge should change the route, not just fill the gap between landmarks.',
      'No progression curve was completed before this was shelved.',
    ],
    patchLog: [
      {
        date: 'ARCHIVE / 01',
        title: 'Route sketch saved',
        body: 'Two island silhouettes and the map-table layout were kept for possible reuse.',
      },
      {
        date: 'SHELVED',
        title: 'Objective clarity test failed',
        body: 'New testers mapped the scenery but could not name the next useful action.',
      },
    ],
    tags: ['archived', 'route reading', 'prototype'],
    genre: 'Survey / Prototype',
    minutes: 'Not playable',
  },
];

export const worldCategories: WorldCategory[] = ['Simulator', 'Tycoon', 'Prototype', 'Archive'];
export const getWorld = (slug: string) => worlds.find((world) => world.slug === slug);
