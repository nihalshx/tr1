// All site content lives here. Edit this file to change destinations, prices and articles.

export const destinations = [
  {
    id: 'santorini', name: 'Santorini', country: 'Greece', region: 'Europe', style: 'Islands',
    price: 1890, nights: 6, months: 'May to October', img: 'santorini',
    blurb: 'Whitewashed lanes, caldera sunsets and long lunches by the water.',
    about: 'Stay in a cave suite cut into the cliff at Oia, sail the caldera on a small catamaran and eat grilled octopus at a harbour table in Ammoudi. We book the sunset spots before you land.',
    highlights: ['Cave suite with a caldera view', 'Half-day catamaran sail with lunch', 'Winery tasting in Pyrgos', 'Private transfer from the port'],
    days: ['Arrive in Oia, sunset from the castle walls', 'Caldera sail and hot springs swim', 'Fira to Oia cliff walk, dinner in Ammoudi'],
  },
  {
    id: 'paris', name: 'Paris', country: 'France', region: 'Europe', style: 'Cities',
    price: 1420, nights: 4, months: 'April to June, September', img: 'paris',
    blurb: 'Morning markets, river walks and a table booked for every evening.',
    about: 'A small hotel in the Marais, timed tickets so you never queue, and a list of bakeries your planner actually eats at. Four nights is enough to feel like you live there.',
    highlights: ['Boutique hotel in the Marais', 'Skip-the-line museum entry', 'Evening cruise on the Seine', 'Day trip to Versailles by train'],
    days: ['Marais walk and a long dinner', 'Louvre in the morning, Seine at dusk', 'Versailles gardens by bike'],
  },
  {
    id: 'dubai', name: 'Dubai', country: 'UAE', region: 'Middle East & Africa', style: 'Cities',
    price: 1650, nights: 5, months: 'November to March', img: 'dubai',
    blurb: 'Skyline views, desert dunes and warm sea in the middle of winter.',
    about: 'Split your stay between a downtown tower and a beach resort. We arrange the observation deck at sunrise, a dune drive with dinner under the stars, and a guide for the old souks.',
    highlights: ['Sunrise at the top of the tallest tower', 'Desert drive and camp dinner', 'Old town and spice souk tour', 'Beach club day pass'],
    days: ['Downtown fountains and skyline dinner', 'Creek crossing by abra, souks, dunes at dusk', 'Beach morning, marina by night'],
  },
  {
    id: 'kyoto', name: 'Kyoto', country: 'Japan', region: 'Asia', style: 'Culture',
    price: 2380, nights: 7, months: 'March to May, October to November', img: 'kyoto',
    blurb: 'Temple mornings, tea houses and quiet lanes lined with wooden machiya.',
    about: 'Sleep in a restored townhouse, walk the bamboo grove before the crowds, and sit for a tea ceremony with a host who has done it for forty years. Bullet train tickets included.',
    highlights: ['Machiya townhouse stay', 'Private tea ceremony', 'Rail pass and seat reservations', 'Day trip to the deer park in Nara'],
    days: ['Gion at lantern hour', 'Arashiyama bamboo grove at dawn', 'Fushimi shrine gates, sake district'],
  },
  {
    id: 'bali', name: 'Bali', country: 'Indonesia', region: 'Asia', style: 'Nature',
    price: 1560, nights: 8, months: 'April to October', img: 'bali',
    blurb: 'Rice terraces, jungle villas and surf that suits every level.',
    about: 'Four nights in the hills above Ubud, four on the coast. A driver stays with you the whole trip, so temples, waterfalls and warungs are all on your schedule.',
    highlights: ['Jungle villa with a private pool', 'Sunrise trek on the volcano', 'Surf lesson in Canggu', 'Driver for the full stay'],
    days: ['Tegallalang terraces and a cooking class', 'Waterfall morning, temple at sunset', 'Move to the coast, beach dinner'],
  },
  {
    id: 'amalfi', name: 'Amalfi Coast', country: 'Italy', region: 'Europe', style: 'Coast',
    price: 2140, nights: 6, months: 'May to September', img: 'amalfi',
    blurb: 'Lemon groves, cliff roads and swims off a wooden boat.',
    about: 'Base yourself in Positano and let the ferries do the driving. We book a skipper for a day around Capri and a table on a terrace you would never find alone.',
    highlights: ['Sea-view room in Positano', 'Private boat day to Capri', 'Path of the Gods guided hike', 'Ferry passes included'],
    days: ['Positano beach and aperitivo', 'Boat to Capri and the grottoes', 'Ravello gardens, lemon farm lunch'],
  },
  {
    id: 'maldives', name: 'Maldives', country: 'Maldives', region: 'Asia', style: 'Islands',
    price: 3250, nights: 7, months: 'November to April', img: 'maldives',
    blurb: 'An overwater villa, a house reef and nothing on the calendar.',
    about: 'We match you to an island by what you want from it: diving, food, or silence. Seaplane transfers, full board and a reef guide are arranged before you fly.',
    highlights: ['Overwater villa with reef access', 'Seaplane transfers', 'Snorkel trip with a marine guide', 'Sandbank dinner for two'],
    days: ['Seaplane in, lagoon swim', 'House reef snorkel, sunset dhoni cruise', 'Sandbank picnic and stargazing'],
  },
  {
    id: 'alps', name: 'Swiss Alps', country: 'Switzerland', region: 'Europe', style: 'Mountains',
    price: 2690, nights: 6, months: 'December to March, June to September', img: 'alps',
    blurb: 'Car-free villages, cog railways and peaks that turn pink at dawn.',
    about: 'A chalet hotel in a village without cars, lift passes sorted, and a scenic rail journey in a panorama carriage. Summer hiking or winter skiing, the plan bends to the season.',
    highlights: ['Chalet hotel with a peak view', 'Panorama train journey', 'Lift or hiking pass', 'Fondue night in a mountain hut'],
    days: ['Arrive by train, village walk', 'Glacier viewpoint by cog railway', 'Lake trail and hut lunch'],
  },
  {
    id: 'marrakech', name: 'Marrakech', country: 'Morocco', region: 'Middle East & Africa', style: 'Culture',
    price: 1280, nights: 5, months: 'March to May, September to November', img: 'marrakech',
    blurb: 'Riad courtyards, rooftop dinners and a night under desert stars.',
    about: 'Three nights in a riad inside the medina and one in a desert camp. A local guide walks you through the souks on day one, so the rest of the week you know your way.',
    highlights: ['Riad stay in the medina', 'Guided souk and palace walk', 'Night at a desert camp', 'Hammam and rooftop dinner'],
    days: ['Medina walk with a guide', 'Gardens, hammam, rooftop at sunset', 'Drive to the Agafay desert camp'],
  },
  {
    id: 'capetown', name: 'Cape Town', country: 'South Africa', region: 'Middle East & Africa', style: 'Coast',
    price: 1980, nights: 7, months: 'November to March', img: 'capetown',
    blurb: 'A mountain over the city, penguins on the beach, vineyards an hour away.',
    about: 'Stay by the water in Camps Bay, drive the peninsula with a guide and spend two days eating through the winelands. Cable car tickets are booked for the clearest morning.',
    highlights: ['Sea-facing guesthouse', 'Cape Peninsula day with a guide', 'Winelands tasting day', 'Cable car to the summit'],
    days: ['Camps Bay sunset', 'Peninsula drive and penguin beach', 'Stellenbosch cellars and lunch'],
  },
  {
    id: 'iceland', name: 'Iceland', country: 'Iceland', region: 'Europe', style: 'Nature',
    price: 2460, nights: 6, months: 'June to August, February to March', img: 'iceland',
    blurb: 'Waterfalls, black sand and hot pools along the south coast road.',
    about: 'A self-drive loop with the cabins and the car arranged, and a route that puts you at each waterfall before the tour buses. In winter we add aurora wake-up calls.',
    highlights: ['4x4 rental and full insurance', 'Glacier lagoon boat trip', 'Geothermal lagoon entry', 'Cabins along the south coast'],
    days: ['Golden Circle and a hot river', 'South coast falls and black beach', 'Glacier lagoon and ice cave'],
  },
  {
    id: 'patagonia', name: 'Patagonia', country: 'Argentina', region: 'Americas', style: 'Mountains',
    price: 2980, nights: 9, months: 'November to March', img: 'patagonia',
    blurb: 'Granite towers, glacier lakes and trails that start at the hotel door.',
    about: 'Based in El Chaltén with guided day hikes, then south to walk on a glacier. We handle the internal flights and the long transfers, you handle the views.',
    highlights: ['Guided hike to the base of the towers', 'Glacier walk with crampons', 'Internal flights included', 'Lodge stays with half board'],
    days: ['Fly south, settle in El Chaltén', 'Dawn hike to the lagoon viewpoint', 'Glacier trek and boat crossing'],
  },
];

export const posts = [
  {
    slug: 'overwater-villa-worth-it', title: 'Is an overwater villa worth the money?', img: 'blog-bungalow',
    date: '2026-12-12', read: 6, tag: 'Islands',
    excerpt: 'We priced the same week three ways. Here is where the extra money goes, and when a beach villa is the better choice.',
    body: [
      'An overwater villa costs between 30 and 60 percent more than a beach villa on the same island. For that you get a ladder into the lagoon, more privacy, and a deck that faces nothing but water.',
      'It is worth it when the house reef is good and you plan to swim several times a day. It is less worth it on islands with a shallow, sandy lagoon, where the beach is the real attraction.',
      'Our usual advice is to split the stay. Book the beach villa for the first nights while you recover from the flight, then move over the water for the last three. You pay less and you end on the high point.',
    ],
  },
  {
    slug: 'alpine-lakes-by-train', title: 'Five alpine lakes you can reach by train', img: 'blog-lake',
    date: '2026-11-28', read: 5, tag: 'Mountains',
    excerpt: 'No car, no parking, no problem. These lakes are a short walk from a station platform.',
    body: [
      'Mountain rail networks were built to move people to water. Many of the clearest lakes in the Alps sit within twenty minutes of a platform, and the walk from the station is often the best part.',
      'Go early. The first train of the day puts you at the shore before the wind picks up, when the surface is still flat enough to mirror the peaks.',
      'Pack a swimsuit even if the forecast looks cold. Most of these lakes have a wooden jetty and a kiosk that sells coffee, which is all you need for a ten-minute dip.',
    ],
  },
  {
    slug: 'old-town-without-the-crowds', title: 'How to see an old town without the crowds', img: 'blog-lane',
    date: '2026-11-09', read: 4, tag: 'Cities',
    excerpt: 'The same three streets are packed by eleven. Shift your day by two hours and the lanes are yours.',
    body: [
      'Cruise passengers and day tours arrive around ten and leave by five. Everything before and after belongs to the people who stayed the night.',
      'Walk the famous lanes at eight with a coffee, take a long lunch somewhere outside the walls, and come back at six when the light turns warm and the shutters open again.',
      'Staying inside the old town costs more per night, but it buys you those two empty hours at each end of the day. We think that is the best money you can spend on a short trip.',
    ],
  },
  {
    slug: 'night-market-guide', title: 'A first-timer’s guide to night markets', img: 'blog-market',
    date: '2026-10-21', read: 7, tag: 'Food',
    excerpt: 'How to choose a stall, what to order first, and why the longest queue is usually right.',
    body: [
      'Start with a slow lap before you buy anything. Look for stalls that cook one dish, have a queue of locals, and turn their ingredients over fast.',
      'Order small and share. Three or four plates between two people lets you try most of a market in one evening without committing to a single meal.',
      'Carry small notes, bring your own tissues, and sit where the stall owner points. The plastic stool by the wok is the best seat in the house.',
    ],
  },
  {
    slug: 'pack-for-ten-days-in-a-carry-on', title: 'Pack for ten days in a carry-on', img: 'blog-packing',
    date: '2026-10-02', read: 5, tag: 'Planning',
    excerpt: 'A list we have tested on real trips: fourteen pieces, one bag, no checked luggage fees.',
    body: [
      'Pick two colours and make everything match. Fourteen pieces that all work together give you more outfits than thirty that do not.',
      'Wear your heaviest shoes and your jacket on the plane. Roll soft clothes, fold structured ones, and fill your shoes with socks and chargers.',
      'Plan one laundry stop in the middle of the trip. Most hotels will wash a small bag overnight, and it halves what you need to carry.',
    ],
  },
  {
    slug: 'scenic-trains-worth-the-ticket', title: 'Scenic trains that are worth the ticket', img: 'blog-train',
    date: '2026-09-15', read: 6, tag: 'Rail',
    excerpt: 'Panorama carriages cost more than the regular service on the same track. Sometimes the regular train is the smarter seat.',
    body: [
      'Panorama trains have glass that curves into the roof and a seat reservation fee on top of the fare. The view is the same track the local service uses an hour later.',
      'Book the panorama carriage when the route is long and you want lunch served at your seat. Take the local train when you want to open a window for photographs.',
      'Sit on the side the valley falls away from. Your planner will tell you which side that is for each leg, because it changes at every pass.',
    ],
  },
];

export const quotes = [
  { text: 'They moved our whole route by a day when a ferry strike was announced, before we had even heard about it.', who: 'Priya and Arjun', trip: 'Amalfi Coast, 6 nights' },
  { text: 'I sent one message with a budget and a month. Three days later I had a plan I did not want to change.', who: 'Daniel', trip: 'Kyoto, 7 nights' },
  { text: 'The driver, the villa, the sunrise trek. Every piece was where they said it would be, when they said it would be.', who: 'Meera', trip: 'Bali, 8 nights' },
];

export const faqs = [
  { q: 'How much does planning cost?', a: 'Planning is free. You pay for the trip itself, and the price we quote includes our fee. If you find the same trip for less within 48 hours of booking, we match it.' },
  { q: 'Can I change dates after I book?', a: 'Yes. Most trips can be moved up to 30 days before departure with no fee from us. Airline and hotel change fees depend on the fare, and we tell you those before you pay.' },
  { q: 'Do you book flights as well?', a: 'We do. Flights, stays, transfers and activities go on one itinerary with one payment, and one person to call if anything changes.' },
  { q: 'What happens if something goes wrong on the trip?', a: 'Call or message the number on your itinerary at any hour. A planner picks up, not a call centre, and they can rebook on the spot.' },
];
