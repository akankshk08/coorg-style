# Coorg Coffee Plantation — Digital Wedding Invitation

A cinematic, mobile-first wedding invitation website, built to be opened from a WhatsApp link.

## Edit the wedding details

Open **`src/config/wedding.js`** and replace the placeholders. This is the only file you need to edit:

| Field                       | What to put                                                                                     |
| --------------------------- | ----------------------------------------------------------------------------------------------- |
| `brideName`, `groomName`    | Names as they should appear                                                                     |
| `weddingDate`               | `YYYY-MM-DD`, e.g. `2027-02-14`                                                                 |
| `weddingTime`, `endTime`    | 24-hour `HH:MM` in India time, e.g. `16:30`                                                     |
| `venueName`, `venueAddress` | Venue and full address                                                                          |
| `googleMapsLink`            | Google Maps → Share → Copy link (optional; otherwise the map searches the venue name + address) |
| `rsvpNumber`                | WhatsApp number with country code, digits only, e.g. `919876543210`                             |
| `rsvpLink`                  | Optional https link to an RSVP form; used instead of WhatsApp if set                            |
| `story`                     | Your three story chapters                                                                       |
| `celebration`               | Coffee counter, dining, reception timing, Coorg cuisine                                         |

The countdown, calendar invite, map buttons and the wax-seal monogram all update automatically.

## Run it

```bash
npm install
```

```bash
npm run dev
```

## Publish

```bash
npm run build
```

Deploy the `dist/` folder to Vercel or Netlify (security headers are already configured in `vercel.json` and `public/_headers`).
Set the environment variable `VITE_SITE_URL` to the final address (e.g. `https://our-wedding.vercel.app`) so the WhatsApp link preview shows the photo.

## Photographs

The supplied photographs are in `public/assets/`:

| File                                                  | Used in                           |
| ----------------------------------------------------- | --------------------------------- |
| `estate-landscape.webp`                               | Opening cover, countdown backdrop |
| `couple-coffee-moment.webp`                           | Couple hero                       |
| `couple-veranda.webp`, `couple-wedding-portrait.webp` | Our Story                         |
| `plantation-resort.webp`, `misty-villa.webp`          | The Coffee Estate                 |
| `plantation-mandap.webp`, `outdoor-ceremony.webp`     | The Wedding Ceremony              |
| `wedding-aisle.webp`                                  | The Plantation Wedding Experience |
| `coffee-estate-sunset.webp`                           | Final invitation                  |

`public/og-image.jpg` is a 1200×630 crop of the wedding portrait for link previews.
