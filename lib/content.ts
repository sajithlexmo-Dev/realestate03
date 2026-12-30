// All copy, prices and photos on the site live here. Everything is placeholder content.
const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;

export type Photo = { image: string; alt: string };

export const contact = {
  phone: "+1 (555) 0100",
  phoneHref: "tel:+15550100",
  email: "hello@homely.example",
  address: "12 Example Street, Alder Valley",
  hours: "Monday to Saturday, 9am to 6pm",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  title: ["We will help", "you to find your", "perfect home."],
  text: "Every dream starts with a passion and every living starts with a dream of a perfect life. Here, we are helping you to get your perfect home with best deals.",
  image: photo("1766603636700-e9d80473f40f"),
  alt: "Timber and glass house with a wide sloping roof above a green lawn",
};

const rooms = {
  roundTable: { image: photo("1629236714868-9e43db5bd7c3"), alt: "Round dining table beside a tall window" },
  chandelier: { image: photo("1673300881006-3bd384aa1949"), alt: "Black dining table under a brass chandelier" },
  nook: { image: photo("1646592491682-995c67393ef2"), alt: "White dining corner with a black pendant lamp" },
  forest: { image: photo("1785528266148-c5fe8a2470a4"), alt: "Wooden dining table with a forest picture on the wall" },
  kitchen: { image: photo("1764080582673-33a19f8788f2"), alt: "Dark kitchen with cane chairs and a warm pendant light" },
  arches: { image: photo("1774438663714-7f9150fb36a4"), alt: "White room with arched shelves and a glass door" },
  living: { image: photo("1771888703723-01d85da1dae1"), alt: "Living room with two rounded armchairs" },
  island: { image: photo("1781249144562-e15ab4c9f63c"), alt: "Kitchen with a stone island and open shelving" },
};

export type Property = Photo & {
  slug: string; name: string; place: string; type: "Cabin" | "House" | "Villa"; price: number;
  beds: number; baths: number; area: number; text: string; story: string[]; features: string[]; gallery: Photo[];
};

const blurb = "Every dream starts with a passion and every living starts with a dream of perfect life.";

export const properties: Property[] = [
  {
    slug: "cabin-house", name: "Cabin House", place: "Lofoten", type: "Cabin", price: 35040, beds: 2, baths: 1, area: 68, text: blurb,
    image: photo("1548795179-8bfc5c1ebb24"), alt: "Yellow cabin on a rocky, misty shore",
    story: ["A small yellow cabin standing right at the water’s edge. The rooms are compact and warm, with the main window placed so you can watch the weather come in over the fjord.", "The timber cladding was repainted last summer and the wood stove heats the whole house. It suits a couple, or a family looking for a weekend place."],
    features: ["Water on two sides", "Wood stove", "Repainted cladding", "Boat landing nearby"],
    gallery: [rooms.nook, rooms.forest, rooms.arches],
  },
  {
    slug: "gap-cove-house", name: "Gap Cove House", place: "Gap Cove", type: "House", price: 52000, beds: 4, baths: 2, area: 184, text: blurb,
    image: photo("1568605114967-8130f3a36994"), alt: "Gabled house with lit windows at dusk",
    story: ["Tall gables, a stone chimney and a front room that glows after dark. Gap Cove House was built for long evenings and a full table.", "Upstairs, four bedrooms sit under the roofline, each with its own dormer. The garden wraps around the house and backs onto woodland."],
    features: ["Stone chimney", "Double-height front room", "Wraparound garden", "Woodland behind"],
    gallery: [rooms.chandelier, rooms.living, rooms.kitchen],
  },
  {
    slug: "aliva-priva-jardin", name: "Aliva Priva Jardin", place: "Aliva", type: "Villa", price: 90029, beds: 5, baths: 3, area: 240, text: blurb,
    image: photo("1594540992254-0e2239661647"), alt: "Dark timber house with an angular roofline",
    story: ["An angular timber house raised above its garden, with a balcony running the full width of the first floor.", "The dark cladding is left to weather naturally, so there is very little upkeep. Inside, the living space is one open room that turns the corner to follow the view."],
    features: ["Full-width balcony", "Low-upkeep cladding", "Open living floor", "Planted slope"],
    gallery: [rooms.living, rooms.roundTable, rooms.island],
  },
  {
    slug: "suzhou-meadow-house", name: "Suzhou Meadow House", place: "Suzhou", type: "House", price: 68500, beds: 3, baths: 2, area: 156, text: blurb,
    image: photo("1724931420584-d360afc3e1f8"), alt: "Low house on a lawn beside a wooded hill",
    story: ["A long, low house on open lawn with a wooded hill behind it. The two wings keep the bedrooms quiet and well away from the kitchen.", "Morning light reaches the dining room and the terrace holds the sun until evening."],
    features: ["Separate bedroom wing", "Evening terrace", "Open lawn", "Quiet road"],
    gallery: [rooms.forest, rooms.kitchen, rooms.arches],
  },
  {
    slug: "pine-garden-lodge", name: "Pine Garden Lodge", place: "Alder Valley", type: "Cabin", price: 47300, beds: 2, baths: 1, area: 92, text: blurb,
    image: photo("1636680463293-7d7a81e24799"), alt: "Small wooden house among trees and clipped shrubs",
    story: ["A pine lodge in a mature garden, sheltered on every side by trees. The deep roof keeps the porch dry all year.", "The layout is simple: one large room at the front, two bedrooms at the back and a door to the garden from each."],
    features: ["Covered porch", "Mature garden", "Garden access from every room", "Pine interior"],
    gallery: [rooms.kitchen, rooms.nook, rooms.forest],
  },
  {
    slug: "terrace-pool-villa", name: "Terrace Pool Villa", place: "Costa Clara", type: "Villa", price: 124900, beds: 5, baths: 4, area: 310, text: blurb,
    image: photo("1580587771525-78b9dba3b914"), alt: "White two-storey villa with a pool",
    story: ["A white villa set above the coast, arranged around a long pool. The ground floor opens completely, so the terrace works as another room.", "All five bedrooms are upstairs, and the main one has its own balcony over the water."],
    features: ["Long pool", "Fold-back glass doors", "Balcony off the main bedroom", "Coast views"],
    gallery: [rooms.island, rooms.roundTable, rooms.living],
  },
];

export const claim = {
  title: ["Claim your", "best living", "with us!"],
  text: "With more than 10 years of experience, we will always bring you the best value out of our best property. So what are you waiting for? Let’s talk business.",
  image: photo("1728721529009-bfaab6fcc8e6"),
  alt: "Two-storey glass house glowing at dusk",
};

export type Article = Photo & { slug: string; title: string; date: string; minutes: number; text: string; body: { heading?: string; text: string }[] };

export const articles: Article[] = [
  {
    slug: "home-renovation-budget", title: "How to Set a Home Renovation Budget", date: "12 December 2026", minutes: 4,
    text: "Ready for a living room renovation? Anxious for a bathroom remodel? The easy part is knowing your goal for home remodeling, whether you’re trying to keep up with your growing family, add office space or increase the value of your home.",
    image: photo("1625585598750-3535fe40efb3"), alt: "Empty white room with a ladder and a wooden floor",
    body: [
      { text: "The harder part is the number. Most budgets go wrong before any work starts, because they are built from what a project should cost and not from what you can comfortably spend." },
      { heading: "Start with your limit", text: "Write down the most you are willing to spend in total. Everything else, including fees, furniture and a place to stay if you need one, has to fit inside it." },
      { heading: "Hold some back", text: "Set aside around fifteen percent for surprises. Older homes hide things behind walls, and you will make better decisions if a surprise does not mean stopping work." },
      { heading: "Get three written quotes", text: "Ask each builder to price the same list of work. Written quotes are easier to compare, and the gaps between them show you which parts of the job are uncertain." },
    ],
  },
  {
    slug: "home-office-that-works", title: "5 Ways to Make Your Home Office Work", date: "28 November 2026", minutes: 3,
    text: "Is a messy remote work environment ruining your day? A good home office starts with the right corner, a proper chair and enough daylight to keep you going through the afternoon.",
    image: photo("1723750290151-164cb19ebab7"), alt: "Long dark table with black chairs in a bright room",
    body: [
      { text: "You do not need a spare room to work well from home. These five changes make the biggest difference, and most of them take an afternoon." },
      { heading: "1. Sit side-on to the window", text: "Daylight from the side keeps glare off your screen and off your face on calls." },
      { heading: "2. Spend on the chair", text: "A plain table will do. A bad chair will not, so put most of the money there." },
      { heading: "3. Keep one surface clear", text: "Give paper and cables a drawer. An empty desk is easier to start work at." },
      { heading: "4. Use a second lamp", text: "One overhead light is harsh by late afternoon. A desk lamp softens the room." },
      { heading: "5. Close the door", text: "If there is no door, a curtain or a screen still tells you when the day is over." },
    ],
  },
  {
    slug: "questions-to-ask-at-a-viewing", title: "Questions to Ask at a House Viewing", date: "9 November 2026", minutes: 4,
    text: "Twenty minutes is not long to judge a home. Go in with a short list, ask it in the same order every time, and you will be able to compare places fairly afterwards.",
    image: photo("1773360957189-a73a0bc90ad4"), alt: "Yellow house in front of a dark pine wood",
    body: [
      { text: "It is easy to leave a viewing knowing what colour the kitchen was and nothing about the roof. A list keeps you on track." },
      { heading: "About the building", text: "Ask how old the roof, boiler and wiring are, and whether there is paperwork for any recent work." },
      { heading: "About the running costs", text: "Ask to see a winter energy bill. It tells you more about insulation than any description will." },
      { heading: "About the area", text: "Visit again at a different time of day. Traffic, light and noise all change." },
    ],
  },
  {
    slug: "choosing-where-to-live", title: "Town, Coast or Countryside?", date: "21 October 2026", minutes: 3,
    text: "The right house in the wrong place is still the wrong house. Before you compare kitchens, decide how you want an ordinary Tuesday to feel.",
    image: photo("1633285238113-068b48e13d6f"), alt: "Rolling green hills under a pink evening sky",
    body: [
      { text: "People tend to choose a location from weekends and holidays. Most of life happens in between." },
      { heading: "Map a normal week", text: "List the trips you make now and time them from each place you are considering." },
      { heading: "Try it before you buy", text: "Rent for a week in the wrong season. If you still like it in the rain, you will like it the rest of the year." },
    ],
  },
  {
    slug: "small-changes-before-selling", title: "Small Changes to Make Before You Sell", date: "2 October 2026", minutes: 3,
    text: "You rarely need a new kitchen to sell well. A weekend of repairs, paint and clearing out usually does more for less money.",
    image: photo("1519963759188-0e9264cd7992"), alt: "Wooden ladders and plants against a bare plaster wall",
    body: [
      { text: "Buyers notice small faults and assume there are bigger ones behind them. Fix the small ones first." },
      { heading: "Repair before you decorate", text: "Dripping taps, loose handles and cracked tiles cost little to fix and are always noticed." },
      { heading: "Paint the rooms you see first", text: "The hall and the main room set the tone. Choose one quiet colour and use it in both." },
      { heading: "Clear a third of everything", text: "Rooms look larger, and you will have less to pack later." },
    ],
  },
];

export const about = {
  title: ["A home is more", "than an address."],
  text: "Homely began with a simple idea: finding a place to live should feel exciting, not exhausting. For more than 10 years we have matched people with homes that fit the way they live.",
  image: photo("1582268611958-ebfd161ef9cf"),
  alt: "Single-storey house opening onto a pool terrace",
  story: {
    title: "We visit every home before you do",
    text: ["Photos can hide a lot. Someone from our team walks through each property, checks the basics and writes down what you would want to know, including the parts that need work.", "It means a shorter list, but one you can trust. When we suggest a home, we can tell you why."],
    image: photo("1728721861295-a477a37ac12a"), alt: "Dark modern house with tall lit windows in the evening",
  },
  steps: [
    { title: "Tell us what matters", text: "Budget, place and the things you will not give up. One short call is enough." },
    { title: "See a short list", text: "We send a handful of homes we have already visited, with honest notes on each." },
    { title: "Visit in person", text: "Pick your favourites and we arrange the viewings around your week." },
    { title: "Move in", text: "We stay with you through the offer, the paperwork and the keys." },
  ],
  promises: [
    { id: "capital", title: "Capital", text: "We are paid only when you complete, and our fee is agreed in writing before we start." },
    { id: "security", title: "Security", text: "Your documents are shared only with the people who need them to complete your purchase." },
  ],
};

export const faqs = [
  { q: "How do I arrange a viewing?", a: "Choose a home, press “Arrange a viewing” and send the form. We will suggest a few times that suit you." },
  { q: "Do I pay anything to view a home?", a: "No. Viewings and advice are free. Our fee is due only when you complete." },
  { q: "Can you help me sell my home too?", a: "Yes. Choose “Sell my home” in the form and we will arrange a visit to value it." },
  { q: "How long does buying usually take?", a: "It varies, but most purchases take two to four months from an accepted offer." },
];

export const footer = [
  { title: "About us", links: [["Who we are", "/about"], ["Features", "/projects"], ["News & Blog", "/blog"]] },
  { title: "Company", links: [["How we work?", "/about#how-we-work"], ["Capital", "/about#capital"], ["Security", "/about#security"]] },
  { title: "Support", links: [["FAQ’s", "/contact#faq"], ["Book a viewing", "/projects"], ["Contact us", "/contact"]] },
  { title: "Legal", links: [["Terms", "/terms"], ["Privacy", "/privacy"], ["Cookies", "/privacy#cookies"]] },
];

export const legalPages = {
  terms: {
    title: "Terms & Agreements",
    sections: [
      { id: "use", heading: "Using this site", text: "The homes, prices and articles on this site are examples. They are not offers and should not be relied on when making a decision." },
      { id: "listings", heading: "Listings", text: "Details can change. We confirm price, size and availability in writing before any agreement is made." },
      { id: "fees", heading: "Fees", text: "Any fee is agreed in writing before work begins and is due when a purchase completes." },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      { id: "collect", heading: "What we collect", text: "The forms on this demo site do not send or store anything you type." },
      { id: "photos", heading: "Photos", text: "Photos come from Unsplash and are delivered to you through this site." },
      { id: "cookies", heading: "Cookies", text: "This site does not set any tracking or advertising cookies." },
    ],
  },
};
