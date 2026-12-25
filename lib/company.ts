/** Contacts shown on the page. The first phone also receives the WhatsApp requests. */
const phones = ["+7 701 711 25 51", "+7 777 557 01 21", "+7 702 412 49 39"];
const digits = (phone: string) => phone.replace(/\D/g, "");

export const company = {
  name: "Rauan Group",
  /** From the anniversary banner in the office. */
  years: 5,
  phones: phones.map((label) => ({ label, href: `tel:+${digits(label)}` })),
  whatsapp: digits(phones[0]),
  email: "rauanru@mail.ru",
  url: "https://rauan-group.vercel.app",
};
