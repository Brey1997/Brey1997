# Aona Photography website

A static photography portfolio: no build step and no server code. It works on GitHub Pages, Netlify or any web host.

## Pages
| File | What it is |
|---|---|
| `index.html` | Home: full-screen slideshow, welcome, category tiles, testimonial, call to action |
| `portfolio.html` | All categories plus a mixed gallery |
| `gallery.html?c=<slug>` | One category's photos in a masonry grid with a full-screen lightbox (arrow keys and swipe work) |
| `about.html` | Bio, stats and services |
| `contact.html` | Contact details and booking form |

## Adding your photos
1. Put the photos in `images/<category>/` (for example `images/weddings/smith-wedding-01.jpg`).
2. Open `js/photos.js` and list the filenames under that category.
3. Slideshow images go in `images/hero/` and the `hero` list. Your portrait goes in `images/about.jpg`.

You can add, rename or remove a category in `js/photos.js`, and the menu, home page, footer and contact form all update automatically.
Also fill in your email, phone, location and social links at the top of that file.

**Tip:** Export photos at about 2000px on the long edge, JPEG quality 75–80, so pages load fast.

The images in the folders now are generated placeholders. Replace them with your own photos.

## Contact form
By default, the form opens the visitor's email app with their message filled in. To receive messages directly, create a free form at formspree.io and add `action="https://formspree.io/f/YOUR_ID" method="POST"` to the `<form>` in `contact.html`.

## Preview locally
```bash
cd aona-photography && python3 -m http.server 8000
```
Then open http://localhost:8000.
