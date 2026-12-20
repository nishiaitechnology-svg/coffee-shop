import { CAFE_INFO, SIGNATURE_DRINKS } from '../data/cafeData';

/**
 * Generates a structured response for KŌRI Assistant.
 * Designed with an async interface so an external LLM API (e.g. Gemini / OpenAI)
 * can be plugged in seamlessly in the future.
 *
 * @param {string} userInput
 * @returns {Promise<{ text: string, actions?: Array<{type: string, label: string, targetId?: string, drinkId?: string}>, quickReplies?: string[] }>}
 */
export async function generateKoriResponse(userInput) {
  const query = userInput.trim().toLowerCase();

  // 1. Recommendation flow: trigger question
  if (
    query === 'recommend a matcha' ||
    query.includes('recommend') ||
    query.includes('suggest') ||
    query.includes('which drink') ||
    query.includes('what should i get')
  ) {
    return {
      text: "I'd love to find your ideal pour. Which flavour profile speaks to you today — creamy, fruity, refreshing, or classic?",
      quickReplies: ['Creamy', 'Fruity', 'Refreshing', 'Classic'],
    };
  }

  // 2. Flavour preference matching
  if (query.includes('creamy') || query.includes('vanilla') || query.includes('sweet')) {
    const drink = SIGNATURE_DRINKS.find((d) => d.id === 'vanilla-cloud');
    return {
      text: `For something luxuriously creamy, I recommend our ${drink.name} (${drink.price}). It pairs stone-milled Uji matcha with velvety Madagascar vanilla bean cold foam.`,
      actions: [
        { type: 'select_drink', label: `Preview ${drink.shortName}`, drinkId: drink.id },
        { type: 'navigate', label: 'View in Menu', targetId: 'menu' },
      ],
      quickReplies: ['Explore the menu', "What's your best seller?", 'Where is your café?'],
    };
  }

  if (query.includes('fruity') || query.includes('strawberry') || query.includes('berry')) {
    const drink = SIGNATURE_DRINKS.find((d) => d.id === 'strawberry-matcha');
    return {
      text: `You'll love our ${drink.name} (${drink.price}). Ceremonial Uji matcha is layered over house-macerated strawberry compote and chilled milk for a bright, balanced sip.`,
      actions: [
        { type: 'select_drink', label: `Preview ${drink.shortName}`, drinkId: drink.id },
        { type: 'navigate', label: 'View in Menu', targetId: 'menu' },
      ],
      quickReplies: ['Explore the menu', 'Recommend a matcha', 'Opening hours'],
    };
  }

  if (query.includes('refreshing') || query.includes('coconut') || query.includes('light')) {
    const drink = SIGNATURE_DRINKS.find((d) => d.id === 'coconut-matcha');
    return {
      text: `For a crisp, botanical lift, try our ${drink.name} (${drink.price}) — pressed coconut milk and chilled coconut water topped with hand-whisked ceremonial matcha.`,
      actions: [
        { type: 'select_drink', label: `Preview ${drink.shortName}`, drinkId: drink.id },
        { type: 'navigate', label: 'View in Menu', targetId: 'menu' },
      ],
      quickReplies: ['Explore the menu', "What's your best seller?", 'Where is your café?'],
    };
  }

  if (query.includes('classic') || query.includes('pure') || query.includes('traditional') || query.includes('earthy')) {
    const drink = SIGNATURE_DRINKS.find((d) => d.id === 'classic-iced');
    return {
      text: `Our ${drink.name} (${drink.price}) is the purest expression of KŌRI: first-harvest Uji matcha whisked to order over crystal ice and fresh organic milk.`,
      actions: [
        { type: 'select_drink', label: `Preview ${drink.shortName}`, drinkId: drink.id },
        { type: 'navigate', label: 'View in Menu', targetId: 'menu' },
      ],
      quickReplies: ['Explore the menu', 'Our Story', 'Where is your café?'],
    };
  }

  // 3. Best seller
  if (query.includes('best seller') || query.includes('popular') || query.includes('favorite') || query.includes('favourite')) {
    const best = SIGNATURE_DRINKS.find((d) => d.id === CAFE_INFO.bestSellerId) || SIGNATURE_DRINKS[2];
    return {
      text: `Our guest favourite is the ${best.name} (${best.price}). ${best.description}`,
      actions: [
        { type: 'select_drink', label: `Preview ${best.shortName}`, drinkId: best.id },
        { type: 'navigate', label: 'Explore Our Menu', targetId: 'menu' },
      ],
      quickReplies: ['Recommend a matcha', 'Explore the menu', 'Where is your café?'],
    };
  }

  // 4. Menu & prices overview
  if (query.includes('menu') || query.includes('drinks') || query.includes('price') || query.includes('cost') || query.includes('difference')) {
    const summary = SIGNATURE_DRINKS.map((d) => `• ${d.name} (${d.price}) — ${d.tagline}`).join('\n');
    return {
      text: `We craft four signature iced matcha pours:\n\n${summary}\n\nWould you like me to recommend one based on your taste?`,
      actions: [{ type: 'navigate', label: 'Jump to Our Menu', targetId: 'menu' }],
      quickReplies: ['Recommend a matcha', "What's your best seller?", 'Opening hours'],
    };
  }

  // 5. Location & Hours
  if (query.includes('where') || query.includes('location') || query.includes('address') || query.includes('find')) {
    return {
      text: `You can find KŌRI MATCHA at ${CAFE_INFO.location}.\n\n${CAFE_INFO.hours.weekdays}\n${CAFE_INFO.hours.weekends}`,
      actions: [{ type: 'navigate', label: 'Go to Contact & Map', targetId: 'contact' }],
      quickReplies: ['Explore the menu', 'Recommend a matcha', 'Our Story'],
    };
  }

  if (query.includes('hour') || query.includes('open') || query.includes('time') || query.includes('close')) {
    return {
      text: `We welcome guests daily:\n• ${CAFE_INFO.hours.weekdays}\n• ${CAFE_INFO.hours.weekends}\n\nLocated at ${CAFE_INFO.location}.`,
      actions: [{ type: 'navigate', label: 'Visit & Contact', targetId: 'contact' }],
      quickReplies: ['Where is your café?', 'Explore the menu', 'Recommend a matcha'],
    };
  }

  // 6. Story / Philosophy / Origin
  if (query.includes('story') || query.includes('philosophy') || query.includes('origin') || query.includes('about') || query.includes('uji')) {
    return {
      text: `KŌRI is built around slow living and Japanese tea craftsmanship. We exclusively serve ${CAFE_INFO.origin}`,
      actions: [{ type: 'navigate', label: 'Read Our Story', targetId: 'story' }],
      quickReplies: ['Explore the menu', 'Recommend a matcha', 'Where is your café?'],
    };
  }

  // 7. Contact / Reservation
  if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('reserv')) {
    return {
      text: `You can reach our concierge at ${CAFE_INFO.contact.email} or ${CAFE_INFO.contact.phone}.`,
      actions: [{ type: 'navigate', label: 'Go to Contact', targetId: 'contact' }],
      quickReplies: ['Where is your café?', 'Opening hours', 'Explore the menu'],
    };
  }

  // 8. Honest fallback (never invent unavailable information)
  return {
    text: "I'm your KŌRI concierge — I can help you explore our four signature matcha drinks, recommend a pour to match your mood, or share our café hours and location. What would you like to discover?",
    actions: [
      { type: 'navigate', label: 'Our Menu', targetId: 'menu' },
      { type: 'navigate', label: 'Our Story', targetId: 'story' },
      { type: 'navigate', label: 'Contact', targetId: 'contact' },
    ],
    quickReplies: ['Explore the menu', 'Recommend a matcha', "What's your best seller?", 'Where is your café?'],
  };
}
