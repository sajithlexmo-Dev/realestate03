// All copy, prices and people on the LuxEstate page live here. Everything is placeholder content.
const img = (name: string) => `/luxestate/${name}.webp`;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Property List", href: "#properties" },
  { label: "Contact Us", href: "#contact" },
];

export const phone = { label: "+1 (555) 0100", href: "tel:+15550100" };
export const email = "hello@luxestate.example";

export const hero = {
  text: "Find your dream home with our wide range of properties. Whether you’re looking for a modern apartment or a spacious house, we have the perfect property for you.",
  stats: [
    { value: "100%", label: "Satisfaction" },
    { value: "500+", label: "Properties" },
    { value: "150+", label: "Cities" },
  ],
};

export const kinds = ["City", "House", "Residential", "Apartment"] as const;

export type Home = {
  name: string; line: string; price: number; place: string; type: string; kind: (typeof kinds)[number];
  beds: number; baths: number; area: number; image: string; alt: string;
};

export const homes: Home[] = [
  { name: "Serenity Town", line: "Luxury Modern Living", price: 340000, place: "Palm Heights", type: "Villa", kind: "Residential", beds: 4, baths: 3, area: 260, image: img("house-1"), alt: "White single-storey villa lit up in the evening" },
  { name: "Maple Court", line: "Bright Family Home", price: 285000, place: "Alder Valley", type: "House", kind: "House", beds: 5, baths: 3, area: 310, image: img("house-2"), alt: "Grey gabled family house on a wide lawn" },
  { name: "Lantern Row", line: "Quiet Evening Street", price: 412000, place: "Alder Valley", type: "House", kind: "Residential", beds: 4, baths: 2, area: 225, image: img("house-3"), alt: "Two-storey house at dusk beside a glowing street lamp" },
  { name: "Cedar Balcony", line: "Timber and Glass", price: 520000, place: "North Quay", type: "Villa", kind: "City", beds: 5, baths: 4, area: 340, image: img("house-4"), alt: "Modern house with timber cladding and a large balcony" },
  { name: "Harbour Lane", line: "Smart City Living", price: 298000, place: "North Quay", type: "Townhouse", kind: "City", beds: 3, baths: 2, area: 180, image: img("house-5"), alt: "White two-storey house with a dark roof and garage" },
  { name: "Garden Flats", line: "Upper Floor Apartment", price: 195000, place: "Palm Heights", type: "Apartment", kind: "Apartment", beds: 2, baths: 1, area: 96, image: img("house-6"), alt: "Pale brick house with a pointed gable and a garden path" },
];

export const offers = [
  { label: "Total visitors", value: "19%", bars: [88, 80, 66, 78, 88, 72, 64, 92, 80, 88] },
  { label: "Conversion rate", value: "$820,000", bars: [88, 80, 98, 82, 42, 70, 90, 100, 62, 82] },
  { label: "Average CPR", value: "14%", bars: [80, 88, 76, 68, 82, 70, 90, 78, 100, 64] },
];

export const agents = [
  { name: "James Mitchell", rating: 3, reviews: 210, image: img("agent-1"), focus: "50% 12%" },
  { name: "Olivia Barnes", rating: 4, reviews: 320, image: img("agent-2"), focus: "50% 8%" },
  { name: "Daniel Carter", rating: 4, reviews: 185, image: img("agent-3"), focus: "50% 30%" },
];

export const footer = [
  { title: "Quick Links", links: [["Home", "#home"], ["About Us", "#about"], ["Our Team", "#agents"], ["Property List", "#properties"], ["Contact Us", "#contact"]] },
  { title: "Company", links: [["How we work", "#about"], ["Explore", "#search"]] },
  { title: "Support", links: [[phone.label, phone.href], [email, `mailto:${email}`]] },
];
