# Aona Photography website

A static photography portfolio: no build step and no server code. It works on GitHub Pages, Netlify or any web host.

## Pages
| File | What it is |
|---|---|
| `index.html` | Home: full-screen slideshow, welcome, category tiles, testimonial, call to action |
| `portfolio.html` | All categories plus a mixed gallery |
| `gallery.html?c=<slug>` | One category's photos in a masonry grid with a full-screen lightbox (arrow keys and swipe work) |
| `about.html` | Bio, stats and services |
| `book.html` | Online booking calendar (clients pick a time, which goes into your Google Calendar) |
| `contact.html` | Contact details and booking form |

## Adding your photos
1. Put the photos in `images/<category>/` (for example `images/family/family-06.jpg`).
2. Open `js/photos.js` and list the filenames under that category.
3. Slideshow images go in `images/hero/` and the `hero` list. Your portrait goes in `images/about.jpg`.

You can add, rename or remove a category in `js/photos.js`, and the menu, home page, footer and contact form all update automatically.
Also fill in your email, phone, location and social links at the top of that file.

**Tip:** Export photos at about 2000px on the long edge, JPEG quality 75–80, so pages load fast.

The site currently shows 19 of your photos in four categories: Portraits, Birthday Shoots, Family, and Events & Workshops. Your photos were resized to 2000px and their hidden metadata (camera and GPS location data) was removed before they were added.

## Online bookings with Google Calendar (free)
With a free Gmail account you get one booking page with unlimited appointments.
1. Open Google Calendar on a computer and click **Create > Appointment schedule**.
2. Set it up: title (e.g. "Photography consultation"), length, the days and hours you're available, buffer time, and how far ahead people can book.
3. Under **Booking form**, add questions such as "Type of session", "Location" and "Ideas or notes".
4. Click **Save**, open the schedule, click **Share**, choose **Website embed > Inline booking page**, and copy the link inside `src="..."` (it starts with `https://calendar.google.com/calendar/appointments/schedules/`).
5. Paste that link into `booking.url` in `js/photos.js`.

Each booking appears on your calendar automatically, and both you and the client get a confirmation email. You manage bookings (reschedule, cancel, view client answers) in Google Calendar or its phone app.
Want deposits, several booking pages (one per category), or reminder emails? Those need a paid Google plan. Cal.com (free tier) is an alternative that also syncs with Google Calendar; paste its link into `booking.url` instead.

## Contact form
By default, the form opens the visitor's email app with their message filled in. To receive messages directly, create a free form at formspree.io and add `action="https://formspree.io/f/YOUR_ID" method="POST"` to the `<form>` in `contact.html`.

## Publishing on GitHub Pages
The workflow at `.github/workflows/pages.yml` publishes this folder every time it changes on `main`.
1. Merge this branch into `main`.
2. On GitHub, go to the repository's **Settings > Pages**, and under **Source** choose **GitHub Actions**.
3. After the first run (see the **Actions** tab), the site is live at `https://brey1997.github.io/Brey1997/`.

Want a cleaner address? Either use your own domain (such as aonaphotography.com) under **Settings > Pages > Custom domain**, or move the site into a repository named `Brey1997.github.io` so it lives at `https://brey1997.github.io`.

## Preview locally
```bash
cd aona-photography && python3 -m http.server 8000
```
Then open http://localhost:8000.
