export interface ScheduleEvent {
  id: string;
  order: string;
  title: string;
  date: string;
  time: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  chapter: string;
  focalClass?: string;
}

export interface RsvpContact {
  id: string;
  name: string;
  role: string;
  displayPhone: string;
  telHref: string;
  whatsappHref: string;
}

export interface ColorSwatch {
  name: string;
  hex: string;
  note: string;
  borderClass: string;
}

// Target timestamp: December 19, 2026 at 10:00 AM WAT (UTC+1)
export const WEDDING_TARGET_ISO = '2026-12-19T10:00:00+01:00';

export const HERO_IMAGE = 'https://i.ibb.co/BVW8hrMJ/White.jpg';

export const LOVE_STORY_PARAGRAPHS: string[] = [
  "Our story began in late 2013 when our paths first crossed as ordinary friends. It didn't take long for me to realize she was my darling princess, and a few weeks later, I asked her to be mine. Though she turned me down at first, patience and genuine friendship won her heart, and on February 10th, 2014, she finally said yes.",
  "Over a decade later, through every season, we have remained each other's strongest pillar and very best friend. As we step into this new chapter together, we pray our home overflows with endless joy, peace, and happiness in Jesus' name. Amen. ❤️",
];

export const VENUE_DETAILS = {
  name: 'HALLELUJAH HOTEL, ARIGIDI AKOKO, ONDO STATE, NIGERIA',
  shortLocation: 'Arigidi Akoko, Ondo State',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hallelujah+Hotel+Arigidi+Akoko+Ondo+State+Nigeria',
};

export const SCHEDULE_EVENTS: ScheduleEvent[] = [
  {
    id: 'church-service',
    order: '01',
    title: 'Church Service',
    date: 'December 19th, 2026',
    time: '10:00 AM Prompt',
    description:
      'Sacred exchange of vows, prayers, and blessings as Idowu & Simbiat unite before God, family, and loved ones.',
  },
  {
    id: 'wedding-reception',
    order: '02',
    title: 'Wedding Reception',
    date: 'December 19th, 2026',
    time: '1:00 PM Prompt',
    description:
      'An afternoon of fine dining, heartfelt toasts, joyful celebration, and timeless memories with family and friends.',
  },
  {
    id: 'after-party',
    order: '03',
    title: 'After Party',
    date: 'December 19th, 2026',
    time: '8:00 PM Prompt',
    description:
      'Unwind under warm evening lights with great music, dancing, and spirited celebration late into the night.',
  },
];

export const COLOR_OF_THE_DAY: ColorSwatch[] = [
  {
    name: 'Peach',
    hex: '#F7CAC9',
    note: 'Soft Blush & Warm Peach',
    borderClass: 'border-[#E6A9A7]',
  },
  {
    name: 'White',
    hex: '#FFFFFF',
    note: 'Crisp Ivory & Pure White',
    borderClass: 'border-[#C5A059]/45',
  },
  {
    name: 'Gold',
    hex: '#C5A059',
    note: 'Rich Metallic Gold',
    borderClass: 'border-[#9A7938]',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-1',
    src: 'https://i.ibb.co/ZR7J3YdV/First.jpg',
    alt: 'Idowu and Simbiat — Wedding Portrait 1',
    caption: 'Where Forever Begins',
    chapter: '01 / 08',
  },
  {
    id: 'photo-2',
    src: 'https://i.ibb.co/0jG7T2pC/Second.jpg',
    alt: 'Idowu and Simbiat — Wedding Portrait 2',
    caption: 'Two Hearts, One Soul',
    chapter: '02 / 08',
  },
  {
    id: 'photo-3',
    src: 'https://i.ibb.co/ccJwdT72/Third.jpg',
    alt: 'Idowu and Simbiat — Wedding Portrait 3',
    caption: 'Pure Joy & Grace',
    chapter: '03 / 08',
  },
  {
    id: 'photo-4',
    src: 'https://i.ibb.co/08gS4zs/Forth.jpg',
    alt: 'Idowu and Simbiat — Wedding Portrait 4',
    caption: 'Hand in Hand, Always',
    chapter: '04 / 08',
  },
  {
    id: 'photo-5',
    src: 'https://i.ibb.co/fVtj6dXX/Fifth.jpg',
    alt: 'Idowu and Simbiat — Wedding Portrait 5',
    caption: "Where We Say 'I Do'",
    chapter: '05 / 08',
  },
  {
    id: 'photo-6',
    src: 'https://i.ibb.co/BKPHzG2b/Sixth.jpg',
    alt: 'Idowu and Simbiat — Wedding Portrait 6',
    caption: 'A Decade of Friendship',
    chapter: '06 / 08',
  },
  {
    id: 'photo-7',
    src: 'https://i.ibb.co/0Rh7X0Gj/Seventh.jpg',
    alt: 'Idowu and Simbiat — Wedding Portrait 7',
    caption: 'Cherished & Adored',
    chapter: '07 / 08',
  },
  {
    id: 'photo-8',
    src: 'https://i.ibb.co/BKwV5Hyy/Eighth.jpg',
    alt: 'Idowu and Simbiat — Wedding Portrait 8',
    caption: 'Stepping Into Forever',
    chapter: '08 / 08',
  },
];

export const REGISTRY_ACCOUNT = {
  accountName: 'OLANIPEKUN IDOWU AYODEJI',
  bankName: 'FIRSTBANK',
  accountNumber: '3106080174',
};

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello, I am enquiring about Idowu and Simbiat's wedding on December 19th, 2026."
);

export const RSVP_CONTACTS: RsvpContact[] = [
  {
    id: 'roskid',
    name: 'Roskid',
    role: 'Wedding Enquiries & Coordination (Nigeria)',
    displayPhone: '+2349054018279',
    telHref: 'tel:+2349054018279',
    whatsappHref: `https://wa.me/2349054018279?text=${WHATSAPP_MESSAGE}`,
  },
  {
    id: 'oyinbo',
    name: 'Òyìnbó',
    role: 'Wedding Enquiries & Diaspora Guests',
    displayPhone: '+1 (816)-911-1542',
    telHref: 'tel:+18169111542',
    whatsappHref: `https://wa.me/18169111542?text=${WHATSAPP_MESSAGE}`,
  },
];
