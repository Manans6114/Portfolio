export const EMAIL = "manansharma127021@gmail.com";

const subject = "Let's connect";
const body =
  "Hi Manan,\n\nI saw your portfolio and would love to connect.\n\n";

// Opens Gmail's compose window with the recipient, subject and message pre-filled.
export const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&fs=1" +
  `&to=${encodeURIComponent(EMAIL)}` +
  `&su=${encodeURIComponent(subject)}` +
  `&body=${encodeURIComponent(body)}`;
