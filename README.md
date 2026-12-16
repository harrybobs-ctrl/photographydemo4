# Photography Studio Demo Site (multi-tenant)

A static HTML5 / CSS3 / vanilla JavaScript website for Indian photography and videography studios.
One copy of the site serves a branded demo for every customer listed in a single config file.
It runs on GitHub Pages with no build step.

## Pages (top menu)

| Menu item     | Page                     |
|---------------|--------------------------|
| Home          | `index.html`             |
| About         | `about/`                 |
| Events        | `services/`              |
| Wedding Films | `wedding-films/`         |
| Pricing       | `pricing/`               |
| Live Stream   | `live-stream/`           |
| Testimonials  | `testimonials/`          |
| Contact       | `contact/`               |

Plus `privacy-policy/`, `terms-and-conditions/`, `404.html`, `sitemap.xml`, `robots.txt`.

## Adding a customer

Open `assets/js/site-config.js` and add an entry under `clients`:

```js
"lakshmi-studio": {
  businessName: "Lakshmi Photography",
  tagline: "Candid Weddings & Films",
  photographerName: "S. Lakshmi",
  phone: "+91 98400 00000",
  whatsapp: "+91 98400 00000",
  email: "lakshmi@example.com",
  address: "21, Anna Salai",
  city: "Tiruchirappalli",
  pincode: "620001",
  areasServed: ["Trichy", "Thanjavur", "Karur"],
  googleMapsUrl: "https://maps.app.goo.gl/....",
  facebook: "https://facebook.com/...",
  instagram: "https://instagram.com/...",
  youtube: "https://youtube.com/@...",
  pinterest: "https://pinterest.com/...",
  establishedYear: 2012,
  yearsOfLegacy: 13
}
```

Any field you leave out uses the value in `defaults` (state is Tamil Nadu by default).
Optional fields: `logo` (image path/URL), `shareImage`, `whatsappMessage`,
`liveStreams` (list of `{ title, date, url }`) and `liveAccess` (list of `{ code, url }` for the Live Stream page's code box).

The demo id (the key, e.g. `lakshmi-studio`) must be lowercase letters, numbers and hyphens.

## Demo links to send customers

Either form works:

```
https://USERNAME.github.io/REPOSITORY-NAME/?c=lakshmi-studio
https://USERNAME.github.io/REPOSITORY-NAME/demo/lakshmi-studio/
```

The second form is handled by `404.html`, which redirects to the first.
The id is kept on every internal link, so the customer stays inside their own branded demo while browsing.
An unknown or missing id shows `defaultClient`.

## Publishing on GitHub Pages

1. Create a repository and upload every file in this folder (keep `.nojekyll`).
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Replace `USERNAME` and `REPOSITORY-NAME` in `assets/js/site-config.js` (`siteUrl`), `sitemap.xml`, `robots.txt`
   and the canonical / `og:url` tags (search the project for `USERNAME.github.io`).
4. If you use a custom domain or a `USERNAME.github.io` user site, set `SITE_BASE = "/"` in `404.html`.

To preview locally, run a static server from this folder (for example `python3 -m http.server`) and open
`http://localhost:8000/?c=demo`. Opening the files directly with `file://` will not resolve folder links.

## How the business details get onto each page

- `data-bind="phone"` etc.: text replaced with that config field.
- `data-tpl="Wedding Photographers in {city} Since {establishedYear}"`: text built from a template.
- `data-href="whatsapp|phone|email|maps|facebook|instagram|youtube|pinterest"`: link targets.
- Page `<title>`, meta description, Open Graph and Twitter tags, canonical URL,
  LocalBusiness + ProfessionalService schema and Breadcrumb schema are filled per client by `assets/js/main.js`.
- The HTML ships with neutral default text so the page still reads correctly if JavaScript is off.

The contact form has no server: it opens WhatsApp or the visitor's email app with the enquiry pre-filled.

## Images and videos

All media is loaded from Pexels (free licence, https://www.pexels.com/license/) in HD sizes with `srcset`.
`data/image-manifest.json` lists which image is used for each service and event, and marks the
places where only a closest match was available (Holy Communion, Puberty, Cocktail Party, parts of
Christian Wedding, Advanced Event Services, Premium Albums).
Before a customer goes live, swap these for the customer's own portfolio.

Testimonial text on the Home and Testimonials pages is sample wording for the demo. Replace it with the
customer's genuine reviews before publishing their live site.

## Files

```
index.html  about/  services/  wedding-films/  pricing/  live-stream/  testimonials/  contact/
privacy-policy/  terms-and-conditions/  404.html  robots.txt  sitemap.xml  .nojekyll
assets/css/styles.css       base + components
assets/css/responsive.css   breakpoints (320 → 1920)
assets/js/site-config.js    central client configuration
assets/js/main.js           client selection, bindings, SEO, schema, forms
assets/js/navigation.js     sticky header, mobile menu, demo-id links
assets/js/gallery.js        lightbox, lazy video, click-to-play films, reveal
data/services.json          services, events and price ranges
data/image-manifest.json    image-to-service mapping
```
