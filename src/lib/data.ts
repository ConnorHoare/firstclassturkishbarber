export type Service = {
  id: string;
  name: string;
  price: number;
  dur: string;
};

// Full priced menu, grouped as shown in the "Cuts, Shaves & Beards" section.
export const menu = {
  Haircuts: [
    { name: "Men's Haircut", note: "Clipper & scissor, styled · 30 min", price: 16 },
    { name: "Skin Fade", note: "Zero-to-blended, razor detail · 40 min", price: 18 },
    { name: "Buzz Cut", note: "One-length + line-up · 15 min", price: 10 },
    { name: "Kids Cut", suffix: "(under 12)", note: "Patient & friendly · 25 min", price: 12 },
    { name: "OAP / Student Cut", note: "With valid ID · 30 min", price: 13 },
  ],
  "Beard & Shave": [
    { name: "Beard Trim & Shape", note: "Lined & oiled · 20 min", price: 9 },
    { name: "Hot Towel Shave", note: "Traditional cut-throat · 30 min", price: 18 },
    { name: "Head Shave", note: "Smooth razor finish · 25 min", price: 12 },
    { name: "Beard Trim + Hot Towel", note: "Trim, towel & oil · 30 min", price: 15 },
  ],
  "Combos & Extras": [
    { name: "Haircut & Beard", note: "The full works · 50 min", price: 24 },
    { name: "Cut, Beard & Hot Towel", note: "Signature groom · 60 min", price: 30 },
    { name: "Eyebrows / Threading", note: "Add-on · 10 min", price: 5 },
  ],
};

// Bookable services offered in the wizard's step 1.
export const services: Service[] = [
  { id: "cut", name: "Men's Haircut", price: 16, dur: "30 min" },
  { id: "skinfade", name: "Skin Fade", price: 18, dur: "40 min" },
  { id: "cutbeard", name: "Haircut & Beard", price: 24, dur: "50 min" },
  { id: "full", name: "Cut, Beard & Towel", price: 30, dur: "60 min" },
  { id: "beard", name: "Beard Trim", price: 9, dur: "20 min" },
  { id: "hotshave", name: "Hot Towel Shave", price: 18, dur: "30 min" },
  { id: "headshave", name: "Head Shave", price: 12, dur: "25 min" },
  { id: "kids", name: "Kids Cut", price: 12, dur: "25 min" },
];

export const barbers = [
  { id: "any", name: "Any Barber", role: "First available", initial: "?" },
  { id: "emre", name: "Emre", role: "Master Barber & Owner", initial: "E" },
  { id: "deniz", name: "Deniz", role: "Senior · Skin fades", initial: "D" },
  { id: "hakan", name: "Hakan", role: "Barber · Beard sculpting", initial: "H" },
  { id: "yusuf", name: "Yusuf", role: "Barber · Classic cuts", initial: "Y" },
];

export const allSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
  "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
];

export const gallery = [
  { label: "Skin Fade", img: "/images/cut-skin-fade.png" },
  { label: "Textured Crop", img: "/images/cut-textured-crop.png" },
  { label: "Classic Scissor Cut", img: "/images/cut-scissor.png" },
  { label: "Line-Up & Waves", img: "/images/cut-lineup-waves.png" },
  { label: "Beard Sculpt", img: "/images/cut-beard-sculpt.png" },
  { label: "Slick Back", img: "/images/cut-slick-back.png" },
  { label: "Curly Taper", img: "/images/cut-curly-taper.png" },
  { label: "First Kids Cut", img: "/images/cut-kids.png" },
];

export const team = [
  {
    name: "Emre",
    role: "Master Barber & Owner",
    bio: "20 years on the clippers. Known for razor-sharp fades and never rushing a chair.",
    img: "/images/barber-emre.png",
  },
  {
    name: "Deniz",
    role: "Senior Barber",
    bio: "The fade specialist. If you want it blended to the skin, Deniz is your man.",
    img: "/images/barber-deniz.png",
  },
  {
    name: "Hakan",
    role: "Beard Specialist",
    bio: "Hot towels, cut-throat lines and beards shaped to the millimetre.",
    img: "/images/barber-hakan.png",
  },
  {
    name: "Yusuf",
    role: "Barber",
    bio: "Classic scissor work and a proper chat. Great with first-timers and kids.",
    img: "/images/barber-yusuf.png",
  },
];

export const reviews = [
  { initial: "J", name: "Jordan M.", meta: "Regular · 2 weeks ago", quote: "Best skin fade in Portsmouth, hands down. He took his time and every line was perfect." },
  { initial: "B", name: "Beniamin B.", meta: "Regular since 2020", quote: "Always on time, always sharp, always a proper chat. Great advice on styling too." },
  { initial: "C", name: "Callum R.", meta: "1 month ago", quote: "Walked in for a beard trim and hot towel — walked out feeling brand new." },
  { initial: "S", name: "Sam T.", meta: "3 weeks ago", quote: "They actually listen. Not a generic cut — exactly what I asked for, spot on." },
  { initial: "P", name: "Priya D.", meta: "2 months ago", quote: "Took my son for his first proper haircut. So patient and friendly with kids." },
  { initial: "A", name: "Aaron K.", meta: "5 days ago", quote: "Top attention to detail and a spotless shop. My go-to whenever I am in Cosham." },
];
