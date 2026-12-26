// Central contact/site config — edit here to update across the whole site.
export const site = {
  name: "Prime Pathology Laboratory",
  short: "Prime Pathology",
  tagline: "The results you can trust",
  city: "Rajkot",
  state: "Gujarat",
  country: "India",

  phone: "+91 95164 05164",
  phoneDisplay: "95164 05164",
  phoneHref: "tel:+919516405164",
  whatsapp: "95164 05164",
  whatsappHref:
    "https://wa.me/919516405164?text=Hi%20Prime%20Pathology%2C%20I%20would%20like%20to%20book%20a%20test.",
  email: "primepatholab@gmail.com",
  instagram: "prime_path_lab",
  instagramUrl: "https://instagram.com/prime_path_lab",

  hours: "Every day, 7:00 AM – 8:00 PM  •  Emergency 24×7",
  hoursShort: "7 AM – 8 PM · Emergency 24×7",

  // Branches
  mainBranch: {
    label: "Main Branch",
    address:
      "6th Floor, Shivam Doctor House, Opp. Sanidhya 253 Apt., Speedwell Party Plot Road, Mota Mauva, Rajkot, Gujarat",
  },
  collectionCenter: {
    label: "Collection Centre",
    address:
      "Shop No. 32, 1st Floor, Suvarnabhumi Complex, Opp. Speedwell Party Plot, Mota Mauva, Rajkot, Gujarat",
  },

  // Google Maps
  mapsEmbed:
    "https://www.google.com/maps?q=Shivam+Doctor+House+Speedwell+Party+Plot+Road+Mota+Mauva+Rajkot&output=embed",
  mapsLink:
    "https://maps.google.com/?q=Shivam+Doctor+House+Speedwell+Party+Plot+Road+Mota+Mauva+Rajkot",
  mapsLinkCollection:
    "https://maps.google.com/?q=Suvarnabhumi+Complex+Speedwell+Party+Plot+Mota+Mauva+Rajkot",
} as const;
