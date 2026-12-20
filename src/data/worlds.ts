export type WorldCategory = 'Simulator' | 'Tycoon';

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
  patchLog: { date: string; title: string; body: string }[];
  tags: string[];
  genre: string;
  minutes: string;
  playUrl: string;
};

export const worlds: World[] = [
  {
    slug: 'neon-racer-tycoon',
    title: 'Neon Racer Tycoon',
    category: 'Tycoon',
    status: 'Live on Roblox',
    image: '/images/neon-racer-tycoon.png',
    oneLiner: 'Build out your garage and turn every upgrade into a faster run.',
    description:
      'Build up your racing setup, stack upgrades, and unlock faster rides and lanes as you expand your garage.',
    players: 'Public server',
    loop: ['Build station', 'Earn cash', 'Upgrade rides', 'Expand track'],
    economy: [
      { label: 'Mode', value: 'Multiplayer Tycoon' },
      { label: 'Progression', value: 'Garages & Upgrades' },
      { label: 'Availability', value: 'Playable now' },
    ],
    patchLog: [
      {
        date: 'LIVE',
        title: 'Now live on Roblox',
        body: 'Jump in through the Play on Roblox button above to start building your garage.',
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
    image: '/images/snow-removal-simulator.png',
    oneLiner: 'Clear the drift, upgrade your gear, and keep the routes open.',
    description:
      'Clear snow, cash in your haul, and upgrade your equipment to tackle heavier areas and open up new zones faster.',
    players: 'Public server',
    loop: ['Clear snow', 'Cash out', 'Upgrade gear', 'Unlock next zone'],
    economy: [
      { label: 'Mode', value: 'Multiplayer Simulator' },
      { label: 'Progression', value: 'Tools & Zones' },
      { label: 'Availability', value: 'Playable now' },
    ],
    patchLog: [
      {
        date: 'LIVE',
        title: 'Now live on Roblox',
        body: 'Jump in through the Play on Roblox button above to start clearing snow and upgrading your gear.',
      },
    ],
    tags: ['live build', 'simulator', 'playable'],
    genre: 'Snow / Simulator',
    minutes: 'Playable now',
    playUrl:
      'https://www.roblox.com/share?code=162e8d82edb9414bb755d7654a08cf9a&type=ExperienceDetails&stamp=1797715642531',
  },
];

export const worldCategories: WorldCategory[] = ['Tycoon', 'Simulator'];
export const getWorld = (slug: string) => worlds.find((world) => world.slug === slug);
