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
  email: "hello@aonaphotography.com",       // TODO: your email
  phone: "+1 000 000 0000",                  // TODO: your phone
  location: "Based in ...",                  // TODO: your city
  social: {
    instagram: "https://instagram.com/",     // TODO: your links
    facebook: "https://facebook.com/",
    tiktok: ""
  },

  // Online booking (shown on book.html). Paste your Google Calendar
  // appointment schedule link here; see README.md for the steps.
  // Cal.com or Calendly links work too. Leave empty to show an enquiry message.
  booking: {
    url: ""
  },

  // Full-screen slideshow on the home page
  hero: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"],

  categories: [
    {
      slug: "weddings",
      title: "Weddings",
      intro: "The vows, the tears, the dance floor: your whole day, told honestly.",
      cover: "01.jpg",
      photos: ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg"]
    },
    {
      slug: "portraits",
      title: "Portraits",
      intro: "Individual and family portraits with character.",
      cover: "01.jpg",
      photos: ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg"]
    },
    {
      slug: "couples",
      title: "Couples & Engagements",
      intro: "Pre-wedding shoots, anniversaries and love stories.",
      cover: "01.jpg",
      photos: ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg"]
    },
    {
      slug: "events",
      title: "Events",
      intro: "Birthdays, graduations, launches and celebrations.",
      cover: "01.jpg",
      photos: ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg"]
    },
    {
      slug: "fashion",
      title: "Fashion & Editorial",
      intro: "Lookbooks, models and brand campaigns.",
      cover: "01.jpg",
      photos: ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg"]
    },
    {
      slug: "landscapes",
      title: "Landscapes",
      intro: "Places and light that made me stop and look.",
      cover: "01.jpg",
      photos: ["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg"]
    }
  ]
};
