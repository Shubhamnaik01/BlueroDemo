// Centralised content data for easy editing in future rounds.
// Note: Menu combinations below are ILLUSTRATIVE CONCEPT EXAMPLES only.
// No official prices, outlet addresses, operating hours, or founder claims are included.

export const BRAND = {
  name: 'BLUERO',
  subName: 'Kumpir Co.',
  tagline: 'One Product. One Vision. Infinite Combinations.',
  city: 'Mumbai',
  heroHeadline: 'One potato. Infinite possibilities.',
  heroSubtext: 'Discover the world of Turkish Kumpir. Loaded your way.',
  logoSrc: '/assets/bluero-logo.png',
  heroBowlSrc: '/assets/bluero-bowl-hero.jpg',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Find Us', href: '#find-us' },
];

export const DISCOVER_STEPS = [
  {
    number: '01',
    title: 'Oven-Baked Whole',
    description:
      'A large jacket potato is baked slowly until the skin turns crisp and the centre turns steaming and fluffy.',
  },
  {
    number: '02',
    title: 'Split & Whipped',
    description:
      'The hot potato is opened and whipped together with rich butter and cheese into a silky, golden mash base.',
  },
  {
    number: '03',
    title: 'Loaded Your Way',
    description:
      'Sweetcorn, black olives, jalapeños, diced tomatoes, sauces, and crisp mix-ins are layered right into the bowl.',
  },
  {
    number: '04',
    title: 'Built to Crave',
    description:
      'Every bowl starts from the same humble foundation and finishes as a custom comfort meal made for you.',
  },
];

export const SIGNATURE_CATEGORIES = ['All', 'Classic', 'Spicy', 'Fresh'];

// Illustrative concept bowls only — replace with verified menu data in Round 4.
export const SIGNATURE_COMBOS = [
  {
    id: 'golden-melt',
    name: 'The Golden Melt',
    category: 'Classic',
    tag: 'Illustrative Concept',
    image: '/assets/kumpir-baked-topdown.jpg',
    imageAlt: 'Top-down view of a baked cheese loaded Kumpir bowl with sweetcorn, black olives, jalapeños, and diced tomatoes.',
    description:
      'Blistered golden cheese over fluffy whipped potato, paired with sweetcorn, black olives, jalapeños, and diced tomato.',
    ingredients: ['Melted Cheese', 'Sweetcorn', 'Black Olives', 'Jalapeños', 'Diced Tomato'],
  },
  {
    id: 'counter-classic',
    name: 'The Classic Loaded',
    category: 'Fresh',
    tag: 'Illustrative Concept',
    image: '/assets/bluero-bowl-hero.jpg',
    imageAlt: 'White Bluero takeaway bowl filled with loaded Kumpir, diced tomatoes, olives, sweetcorn, cheese, and sauces.',
    description:
      'A balanced takeaway bowl featuring bright tomato salsa, creamy sauce, sweetcorn, olives, and savoury cheese crumble.',
    ingredients: ['Tomato Salsa', 'Creamy Sauce', 'Black Olives', 'Sweetcorn', 'Cheese'],
  },
  {
    id: 'zesty-fiesta',
    name: 'Zesty Garden Bowl',
    category: 'Spicy',
    tag: 'Illustrative Concept',
    image: '/assets/kumpir-loaded-topdown.jpg',
    imageAlt: 'Overhead shot of a loaded Kumpir bowl showing layered cheese, olives, jalapeños, sweetcorn, and red toppings.',
    description:
      'Sharp pickled jalapeños meet sweet corn, black olives, tangy tomato mix, and a generous heap of grated cheese.',
    ingredients: ['Jalapeños', 'Sweetcorn', 'Black Olives', 'Tomato Mix', 'Grated Cheese'],
  },
  {
    id: 'oven-finished',
    name: 'Fresh From The Oven',
    category: 'Classic',
    tag: 'Illustrative Concept',
    image: '/assets/kumpir-oven-bake.jpg',
    imageAlt: 'Loaded Kumpir bowls baking inside a glowing deck oven.',
    description:
      'Finished in the oven so every layer softens, bubbles, and binds into one warm, scoopable bowl.',
    ingredients: ['Baked Base', 'Cheese Layer', 'Sweetcorn', 'Olives', 'Oven Finish'],
  },
];

// Preview toppings for the Round 1 Builder Teaser (upgraded to 3D state in Round 2–3).
export const TEASER_TOPPINGS = [
  { id: 'cheese', label: 'Melted Cheese', color: '#F5C451', note: 'Warm & stretchy' },
  { id: 'sweetcorn', label: 'Sweetcorn', color: '#F7C927', note: 'Crisp & sweet' },
  { id: 'olives', label: 'Black Olives', color: '#22242E', note: 'Briny bite' },
  { id: 'jalapenos', label: 'Jalapeños', color: '#4B8B3B', note: 'Bright heat' },
  { id: 'tomatoes', label: 'Diced Tomatoes', color: '#D94330', note: 'Fresh salsa' },
  { id: 'creamy-sauce', label: 'Creamy Drizzle', color: '#EAE6DA', note: 'Cool finish' },
];

export const STORY_PILLARS = [
  {
    label: 'One Product',
    text: 'Focused entirely on the craft of Turkish Kumpir—no bloated menu, just one hero canvas done right.',
  },
  {
    label: 'One Vision',
    text: 'Turn a humble baked potato into an unmistakable, bold, grab-and-go Mumbai comfort food experience.',
  },
  {
    label: 'Infinite Combinations',
    text: 'From cheesy classics to bright, spicy builds, every visitor leaves with a bowl tailored to their mood.',
  },
];

export const DREAM_PROMPTS = [
  'Extra crispy garlic butter + charred corn',
  'Peri-peri drizzle + jalapeño popper crunch',
  'Smoky olive tapenade + double cheese bake',
  'Herb yoghurt + roasted bell pepper medley',
];
