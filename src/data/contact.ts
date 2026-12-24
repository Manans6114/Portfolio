export const EMAIL = "manansharma127021@gmail.com";

const subject = "Reaching out after visiting your portfolio";
const body = [
  "Hi Manan,",
  "",
  "I hope you're doing well. I recently came across your portfolio and was impressed by your work as a Full Stack Developer, especially the projects you've showcased.",
  "",
  "I'd love to connect and discuss [an opportunity / a collaboration / a project idea] with you. Please let me know a convenient time for a quick conversation.",
  "",
  "Looking forward to hearing from you.",
  "",
  "Best regards,",
  "[Your Name]",
].join("\n");

// Opens Gmail's compose window with the recipient, subject and message pre-filled.
export const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&fs=1" +
  `&to=${encodeURIComponent(EMAIL)}` +
  `&su=${encodeURIComponent(subject)}` +
  `&body=${encodeURIComponent(body)}`;
