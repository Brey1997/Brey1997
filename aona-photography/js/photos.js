/*
 * ============================================================
 *  AONA PHOTOGRAPHY: YOUR PHOTOS LIVE HERE
 * ============================================================
 *  To add photos:
 *    1. Put the image file in images/<category-folder>/
 *    2. Add its filename to that category's "photos" list below.
 *
 *  To add a new category, copy one block and give it a new
 *  "slug" (lowercase, no spaces). It shows up in the menu,
 *  on the home page and on the Portfolio page automatically.
 *
 *  Each photo can be a plain filename ("01.jpg") or an object
 *  with a caption: { file: "01.jpg", caption: "Harare, 2026" }
 * ============================================================
 */
window.AONA = {
  brand: "Aona Photography",
  tagline: "Telling stories through light",
  email: "tazvityaaubreychihota@gmail.com",
  phone: "+1 202 644 2250",
  location: "Serving the DMV area (DC, Maryland & Virginia)",
  social: {
    instagram: "https://www.instagram.com/aona0326",
    facebook: "https://www.facebook.com/aonaofficial",   // check: paste your page's exact link
    tiktok: "https://www.tiktok.com/@aonaphotography"
  },

  // Where enquiry-form messages are sent. Leave empty to email them to
  // "email" above via FormSubmit (free, no sign-up). After activation,
  // FormSubmit gives you a private alias link; paste it here to hide
  // your address from the page source, e.g. "https://formsubmit.co/abc123..."
  formEndpoint: "",

  // Online booking (shown on book.html). Paste your Google Calendar
  // appointment schedule link here; see README.md for the steps.
  // Cal.com or Calendly links work too. Leave empty to show an enquiry message.
  booking: {
    url: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1SnDWtyjkB9JYtDQmJlf_QkfgY8rjvAWOibUa03lRNrtnQZGLhbr_ngaWZqN9z0kw45D93m-yI?gv=true"
  },

  // Packages shown on book.html (and linked from the menu as "Pricing & Booking").
  // "price" is free text, so you can write "$100", "From $250" or "Custom quote".
  pricing: [
    {
      title: "Regular Shoots",
      subtitle: "Portraits, birthdays & family",
      price: "$100",
      unit: "per shoot",
      details: [
        "1 hour 15 minutes of shooting",
        "One location of your choice",
        "A second location 1 mile or more away counts as an additional shoot"
      ],
      cta: "Book a shoot",
      href: "#booking"
    },
    {
      title: "Graduations",
      subtitle: "Campus & commencement",
      price: "$100",
      unit: "per session",
      details: [
        "5 professionally edited photos",
        "Plus 20 additional unedited photos",
        "Caps, gowns, friends and family welcome"
      ],
      cta: "Book a grad session",
      href: "#booking"
    },
    {
      title: "Weddings & Events",
      subtitle: "Weddings, parties, corporate & community",
      price: "Custom quote",
      unit: "after a consultation",
      details: [
        "We meet first to talk through your day",
        "Coverage tailored to your schedule and guest count",
        "You get a clear quote before anything is booked"
      ],
      cta: "Request a consultation",
      href: "contact.html"
    }
  ],

  // Full-screen slideshow on the home page (files in images/hero/)
  hero: ["hero-01.jpg", "hero-05.jpg", "hero-02.jpg", "hero-03.jpg", "hero-04.jpg"],

  categories: [
    {
      slug: "graduations",
      title: "Graduations",
      intro: "Caps in the air, proud families and the walk across the stage, from campus portraits to commencement.",
      cover: "graduations-02.jpg",
      photos: ["graduations-01.jpg", "graduations-02.jpg", "graduations-03.jpg", "graduations-04.jpg", "graduations-05.jpg", "graduations-06.jpg", "graduations-07.jpg", "graduations-08.jpg", "graduations-09.jpg", "graduations-10.jpg", "graduations-11.jpg", "graduations-12.jpg", "graduations-13.jpg", "graduations-14.jpg", "graduations-15.jpg", "graduations-16.jpg"]
    },
    {
      slug: "portraits",
      title: "Portraits",
      intro: "Individual and group portraits with warmth and character.",
      cover: "portraits-01.jpg",
      photos: ["portraits-01.jpg", "portraits-05.jpg", "portraits-04.jpg", "portraits-02.jpg", "portraits-03.jpg"]
    },
    {
      slug: "birthdays",
      title: "Birthday Shoots",
      intro: "Glam, cake and city lights: birthday sessions that feel like a celebration.",
      cover: "birthdays-01.jpg",
      photos: ["birthdays-01.jpg", "birthdays-02.jpg", "birthdays-03.jpg", "birthdays-04.jpg", "birthdays-05.jpg", "birthdays-06.jpg"]
    },
    {
      slug: "family",
      title: "Family",
      intro: "Parents, little ones and the laughter in between.",
      cover: "family-03.jpg",
      photos: ["family-01.jpg", "family-02.jpg", "family-03.jpg", "family-04.jpg", "family-05.jpg"]
    },
    {
      slug: "events",
      title: "Events & Workshops",
      intro: "Workshops, community gatherings, sports days and corporate events, captured candidly.",
      cover: "events-03.jpg",
      photos: ["events-01.jpg", "events-07.jpg", "events-02.jpg", "events-06.jpg", "events-03.jpg", "events-08.jpg", "events-04.jpg", "events-05.jpg"]
    }
  ]
};
