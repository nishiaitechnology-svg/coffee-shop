export const CAFE_INFO = {
  brandName: 'KŌRI MATCHA',
  assistantName: 'KŌRI Assistant',
  tagline: 'Slow down. Sip deeper. Experience the art of matcha.',
  location: '428 Mercer Alley, SoHo, New York, NY 10013',
  hours: {
    weekdays: 'Mon – Fri: 8:00 AM – 8:00 PM',
    weekends: 'Sat – Sun: 9:00 AM – 9:00 PM',
  },
  contact: {
    email: 'concierge@korimatcha.com',
    phone: '+1 (212) 555-0194',
  },
  bestSellerId: 'vanilla-cloud',
  origin: 'First-harvest ceremonial-grade tencha stone-milled in Uji, Kyoto.',
};

export const SIGNATURE_DRINKS = [
  {
    id: 'classic-iced',
    name: 'Classic Iced Matcha',
    shortName: 'Classic',
    price: '$7.50',
    profile: 'classic',
    tagline: 'Pure, earthy, and balanced.',
    description: 'Rich green ceremonial-grade Uji matcha whisked to order and poured over crystal ice with velvety fresh milk.',
    tastingNotes: ['Umami', 'Toasted Nori', 'Silky Finish'],
    ingredients: ['First-harvest Uji matcha', 'Cold-filtered water', 'Fresh organic milk', 'Hand-carved ice'],
    accentColor: '#9BAA78',
    secondaryColor: '#66734D',
    gradientBg: 'radial-gradient(circle at 52% 48%, rgba(155, 170, 120, 0.16) 0%, rgba(56, 35, 27, 0.45) 38%, rgba(33, 19, 15, 0.92) 70%, #100906 100%)',
    image: `${import.meta.env.BASE_URL}images/classic-matcha.png`,
    liquidTop: '#6E8250',
    liquidBottom: '#D8CEBE',
    floatingTags: ['Uji Matcha Powder', 'Crystal Ice', 'Fresh Milk', 'Tea Leaves', 'Bamboo Whisk'],
  },
  {
    id: 'strawberry-matcha',
    name: 'Strawberry Matcha',
    shortName: 'Strawberry',
    price: '$8.50',
    profile: 'fruity',
    tagline: 'Bright berry sweetness meets deep umami.',
    description: 'Vibrant ceremonial matcha layered delicately over house-macerated strawberry compote and chilled milk.',
    tastingNotes: ['Ripe Strawberry', 'Velvet Cream', 'Earthy Matcha'],
    ingredients: ['Ceremonial Uji matcha', 'House strawberry compote', 'Chilled milk', 'Crystal ice'],
    accentColor: '#C47D7D',
    secondaryColor: '#9BAA78',
    gradientBg: 'radial-gradient(circle at 52% 48%, rgba(196, 125, 125, 0.16) 0%, rgba(56, 35, 27, 0.5) 38%, rgba(33, 19, 15, 0.92) 70%, #100906 100%)',
    image: `${import.meta.env.BASE_URL}images/strawberry-matcha.png`,
    liquidTop: '#6E8250',
    liquidBottom: '#C98A8A',
    floatingTags: ['Macerated Berry', 'Uji Matcha', 'Milk Swirl', 'Crystal Ice', 'Tea Leaves'],
  },
  {
    id: 'vanilla-cloud',
    name: 'Vanilla Cloud Matcha',
    shortName: 'Vanilla Cloud',
    price: '$8.75',
    profile: 'creamy',
    tagline: 'Our signature best seller. Luxuriously smooth.',
    description: 'Creamy Madagascar vanilla bean cold foam floating atop earthy, stone-milled Uji matcha and chilled milk.',
    tastingNotes: ['Madagascar Vanilla', 'Sweet Cream', 'Rich Umami'],
    ingredients: ['Ceremonial Uji matcha', 'Madagascar vanilla bean foam', 'Fresh milk', 'Crystal ice'],
    accentColor: '#D6C3A5',
    secondaryColor: '#9BAA78',
    gradientBg: 'radial-gradient(circle at 52% 48%, rgba(214, 195, 165, 0.15) 0%, rgba(56, 35, 27, 0.48) 38%, rgba(33, 19, 15, 0.94) 70%, #100906 100%)',
    image: `${import.meta.env.BASE_URL}images/vanilla-cloud-matcha.png`,
    liquidTop: '#EFE6D8',
    liquidBottom: '#6E8250',
    floatingTags: ['Vanilla Bean Foam', 'Uji Matcha', 'Milk Cloud', 'Crystal Ice', 'Bamboo Whisk'],
  },
  {
    id: 'coconut-matcha',
    name: 'Coconut Matcha',
    shortName: 'Coconut',
    price: '$8.25',
    profile: 'refreshing',
    tagline: 'Crisp, botanical, and effortlessly light.',
    description: 'Refreshing pressed coconut milk and light coconut water paired with vibrant, hand-whisked ceremonial matcha.',
    tastingNotes: ['Toasted Coconut', 'Crisp Botanical', 'Clean Finish'],
    ingredients: ['Ceremonial Uji matcha', 'Pressed coconut milk', 'Chilled coconut water', 'Crystal ice'],
    accentColor: '#8FA893',
    secondaryColor: '#D6C3A5',
    gradientBg: 'radial-gradient(circle at 52% 48%, rgba(143, 168, 147, 0.16) 0%, rgba(56, 35, 27, 0.45) 38%, rgba(33, 19, 15, 0.94) 70%, #100906 100%)',
    image: `${import.meta.env.BASE_URL}images/coconut-matcha.png`,
    liquidTop: '#6E8250',
    liquidBottom: '#E3DED3',
    floatingTags: ['Pressed Coconut', 'Uji Matcha', 'Tea Leaves', 'Crystal Ice', 'Bamboo Whisk'],
  },
];

export const NAV_LINKS = [
  { label: 'HOME', targetId: 'home' },
  { label: 'OUR MENU', targetId: 'menu' },
  { label: 'OUR STORY', targetId: 'story' },
  { label: 'CONTACT', targetId: 'contact' },
];

export function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }
  return false;
}
