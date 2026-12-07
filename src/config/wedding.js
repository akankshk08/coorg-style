/**
 * ─────────────────────────────────────────────────────────────
 *  ALL WEDDING DETAILS LIVE HERE. Edit this one file only.
 * ─────────────────────────────────────────────────────────────
 * Everything on the page (names, date, countdown, map, RSVP,
 * calendar invite, monogram on the wax seal) is read from here.
 */
export const weddingDetails = {
  brideName: 'Bride Name',
  groomName: 'Groom Name',

  // Date as YYYY-MM-DD and 24-hour times as HH:MM, in the venue's local time.
  weddingDate: '2027-02-14',
  weddingTime: '16:30',
  // Used for the calendar invite. If unknown, leave as is (ceremony + 5 hours).
  endTime: '21:30',
  // Venue time zone: India Standard Time. Change only for a wedding outside India.
  timeZone: 'Asia/Kolkata',
  utcOffset: '+05:30',

  venueName: 'Venue Name',
  venueAddress: 'Full Address, Kodagu, Karnataka',

  // Paste the "Share → Copy link" URL from Google Maps. Leave empty to search by venue name + address.
  googleMapsLink: '',

  // RSVP by WhatsApp: full number with country code, digits only, e.g. 919876543210.
  rsvpNumber: 'PHONE NUMBER',
  // Optional: an https link to an RSVP form (Google Forms etc.). If set, it is used instead of WhatsApp.
  rsvpLink: '',
  rsvpMessage: 'Hello! I am delighted to accept your wedding invitation.',

  // Our Story — replace with your own words. Keep each to two or three sentences.
  story: [
    {
      number: '01',
      title: 'A Beautiful Beginning',
      text: 'Add a few words here about how your story began.',
    },
    {
      number: '02',
      title: 'A Journey Together',
      text: 'Add a few words here about the journey you have shared.',
    },
    {
      number: '03',
      title: 'Forever Begins Here',
      text: 'Add a few words here about the forever you are beginning in Coorg.',
    },
  ],

  // Coffee & Celebration — replace each line with your own details.
  celebration: [
    { label: 'The Coffee Counter', text: 'Coffee counter details to be added.' },
    { label: 'Dining', text: 'Dining information to be added.' },
    { label: 'Reception', text: 'Reception timing to be added.' },
    { label: 'Flavours of Coorg', text: 'Local Coorg cuisine details to be added.' },
  ],
};
