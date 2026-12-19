// ===== Blue Royale — wedding invitation template =====
// Edit everything about the invitation here

export const invitation = {
  // How the couple is named across the page (cover, collage card, titles, monogram)
  coupleNames: "Nirash & Ayodya",
  initials: "NA",

  bride: {
    short: "Ayodya",
    full: "Ayodya",
    parents: "Chithra Kumari & T.G. Dissanayake",
    relation: "Beloved daughter of",
    instagram: "", // empty = link hidden
    photo: "", // e.g. "/photos/bride.webp" (empty = portrait hidden)
    // which part of the photo stays visible inside the frame (CSS object-position)
    photoPosition: "62% 30%",
  },
  groom: {
    short: "Nirash",
    full: "Nirash",
    parents: "Mallika & Predeep",
    relation: "Beloved son of",
    instagram: "", // empty = link hidden
    photo: "", // e.g. "/photos/groom.webp" (empty = portrait hidden)
    photoPosition: "32% 35%",
  },
  // used as the link-preview image when the invitation is shared
  heroPhoto: "/ornaments/envelope-closed.webp",

  // ISO date with Sri Lanka time (+05:30) — drives the countdown and calendar
  weddingDate: "2027-03-11T08:30:00+05:30",
  dateLabel: "Thursday · 11 · 03 · 2027",
  dateParts: { day: "11", month: "March", year: "2027" },

  quote: {
    heading: "Ayubowan",
    text:
      "With the blessings of the Triple Gem and the love of our families, we begin a new journey together. " +
      "Your presence on our special day would bring us immense joy.",
    by: "Nirash & Ayodya",
  },

  events: [
    {
      name: "Wedding Celebration",
      day: "Thursday, 11 March 2027",
      time: "08:30 AM – 04:30 PM",
      venue: "Namal Guest",
      address: "Bandarawela, Sri Lanka",
      map: "https://g.co/kgs/pz3irNc",
    },
  ],

  // Order of the day. icon: entrance | poruwa | buffet | dance | goingAway
  // Order of the day. Add rows in between as they are confirmed (empty list = section hidden)
  timeline: [
    { time: "08:30", title: "Grand Entrance", icon: "entrance" },
    { time: "16:30", title: "Going Away", icon: "goingAway" },
  ] as { time: string; title: string; icon: "entrance" | "poruwa" | "buffet" | "dance" | "goingAway" }[],

  calendar: {
    title: "Wedding of Nirash & Ayodya",
    start: "20270311T030000Z", // 08:30 Sri Lanka time
    end: "20270311T110000Z", // 16:30 Sri Lanka time
    location: "Namal Guest, Bandarawela, Sri Lanka",
  },

  // e.g. { year: "2019", title: "First Meeting", text: "..." } (empty = section hidden)
  story: [] as { year: string; title: string; text: string }[],

  // Photos live in public/photos. The 1st and 6th get the large tiles.
  // e.g. ["/photos/gallery-1.webp", ...] (empty = section hidden)
  gallery: [] as string[],

  // Number that receives RSVPs (country code, no +). Sri Lanka = 94
  // Empty = RSVP section hidden
  whatsapp: "",

  // Put your song at public/music.mp3
  music: "/music.mp3",
};

export const calendarUrl = (() => {
  const c = invitation.calendar;
  return (
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(c.title)}&dates=${c.start}/${c.end}&location=${encodeURIComponent(c.location)}`
  );
})();
