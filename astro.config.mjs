// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { regionalEvents } from './src/data/events-2026';
import { regionalEvents2027 } from './src/data/events-2027';
import { pageImageUrls } from './src/data/visuals';
import { regionalVenueMap, carWeekVenueMap } from './src/data/venueMaps';
import { venuePhoto } from './src/data/venuePhotos';
import { allEventDetails } from './src/data/eventIndex';

// Hand-set lastmod for non-event pages. Same rule as `updated` on an event
// row: only pages whose content we know changed, dated by hand in the commit
// that changed them. Everything absent from here ships with no lastmod.
const GUIDE_LASTMOD = {
  // v8.J 2027-01-01: 2027 day-by-day table and Concours ticket prices.
  '/monterey-car-week/': '2027-01-01',
  // v8.G 2027-01-01: Pro-Am parking link added.
  '/traffic/': '2027-01-01',
  // v8.D: 2027 hubs (Aug–Dec added, all reworded) and the 'See <month> 2027' link on the 2026 month pages.
  // v8.F 2026-12-31: four new Jan/Feb listings; picks and free/family tags on January and February.
  '/events/2027/': '2027-01-01',
  '/events/2027/january/': '2026-12-31',
  '/events/2027/february/': '2026-12-31',
  '/events/2027/march/': '2026-12-23',
  '/events/2027/april/': '2026-12-23',
  '/events/2027/may/': '2026-12-23',
  '/events/2027/june/': '2027-01-01',
  '/events/2027/july/': '2026-12-23',
  '/events/2027/august/': '2026-12-23',
  '/events/2027/september/': '2026-12-23',
  '/events/2027/october/': '2026-12-23',
  '/events/2027/november/': '2026-12-23',
  '/events/2027/december/': '2026-12-23',
  '/events/august/': '2026-12-23',
  '/events/september/': '2026-12-23',
  '/events/october/': '2026-12-23',
  '/events/november/': '2026-12-23',
  '/events/december/': '2026-12-23',
  '/laguna-seca/camping/': '2026-08-21',
  '/monterey-farmers-market/': '2026-10-03',
  '/santa-cruz-farmers-market/': '2026-10-03',
  '/laguna-seca-map/': '2026-10-05',
  '/point-lobos/': '2026-12-30',
  '/carmel-beach/': '2026-12-30',
  '/17-mile-drive/': '2026-12-30',
  '/monterey-car-week-map/': '2026-10-05',
  '/monterey-events-calendar/': '2026-12-31',
  '/monterey-bay-card-show/': '2026-10-11',
  '/events/pacific-grove/': '2026-12-07',
  '/thanksgiving/': '2026-11-24',
  '/holiday-lights/': '2026-11-24',
  '/new-years-eve/': '2026-12-31',
  '/new-years-eve/monterey/': '2026-12-31',
  '/new-years-eve/santa-cruz/': '2026-12-31',
  '/things-to-do/': '2026-12-07',
  '/things-to-do/monterey/': '2026-12-07',
  '/things-to-do/santa-cruz/': '2026-12-07',
  '/things-to-do/carmel/': '2026-12-07',
  '/things-to-do/pacific-grove/': '2026-11-25',
  '/things-to-do/capitola/': '2026-12-07',
  '/things-to-do/big-sur/': '2026-12-07',
  '/things-to-do/carmel-valley/': '2026-12-07',
  '/things-to-do/seaside-marina/': '2026-12-07',
  '/things-to-do/moss-landing/': '2026-12-07',
  '/things-to-do/aptos/': '2026-12-07',
  '/things-to-do/salinas/': '2026-12-07',
  '/things-to-do/watsonville/': '2026-12-07',
  // v8.B: the 2027 calendar (new pages).
};

// <image:image> entries for the pages whose point is an image — the maps and
// the printable calendars. Same registry the pages and their ImageObject
// JSON-LD read (src/data/visuals.ts), so the three cannot list different files.
const PAGE_IMAGES = pageImageUrls();
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://montereybayevents.com',
  // trailingSlash: 'always' — directory format serves /<page>/ and
  // @astrojs/sitemap lists /<page>/, so a page's <link rel="canonical">
  // MUST also end in a slash. A canonical of /<page> (no slash) 308-redirects
  // to /<page>/ — Google then can't settle on a canonical and the page comes
  // back "URL is unknown to Google". Make it explicit so every page's
  // canonical matches its served URL. Enforced by CHECK_161.
  trailingSlash: 'always',
  // Explicit, because trailingSlash: 'always' only makes sense alongside it:
  // 'directory' emits dist/<route>/index.html so every route is served at
  // /<route>/. Switching this to 'file' would serve /<route>.html and every
  // canonical on the site would then point at a 308.
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // The iframe-only map (v2.T) is noindex; keep it out of the sitemap.
      filter: (page) => !page.includes('/holiday-lights/embed/'),
      // Per-URL <lastmod>, and ONLY for pages whose content we know changed —
      // `updated` on a regional event row, set by hand when that row is
      // substantively rewritten. Every other URL ships with no lastmod at all.
      //
      // That asymmetry is the point. A sitemap that stamps every URL with the
      // build time tells Google nothing (and teaches it to ignore the field);
      // a sitemap where six URLs carry a real date and the rest carry none is
      // a usable signal. Deriving from git would be worse than either, because
      // all 54 regional pages come from one data file and would share a date.
      serialize(item) {
        const path = new URL(item.url).pathname;
        const images = PAGE_IMAGES[path];
        if (images) item = { ...item, img: images.map((url) => ({ url })) };
        // Guide pages carry their own hand-set date, on the same terms as an
        // event row's `updated`: set it in the commit that changes the page.
        const guide = GUIDE_LASTMOD[path];
        if (guide) return { ...item, lastmod: `${guide}T00:00:00-07:00` };

        const m = item.url.match(/\/event\/([^/]+)\/$/);
        if (!m) return item;
        // v2.Z: every event page shows its "at a glance" card (src/data/glance.ts).
        item = { ...item, img: [...(item.img ?? []), { url: `https://montereybayevents.com/og/glance-${m[1]}.png` }] };
        // v2.Z / v2.Y: the venue location map, where the page has one.
        const vm = regionalVenueMap(m[1]) ?? carWeekVenueMap(allEventDetails.find((e) => e.slug === m[1])?.venue?.venue);
        if (vm) item = { ...item, img: [...item.img, { url: `https://montereybayevents.com/maps/${vm.key}.png` }] };
        const ph = venuePhoto(m[1]);
        if (ph) item = { ...item, img: [...item.img, { url: `https://montereybayevents.com/photos/venues/${ph.key}.jpg` }] };
        const updated = [...regionalEvents, ...regionalEvents2027].find((e) => e.slug === m[1])?.updated;
        return updated ? { ...item, lastmod: `${updated}T00:00:00-07:00` } : item;
      },
    }),
    react(),
  ],
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
