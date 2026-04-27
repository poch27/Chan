export interface SocialLink {
  platform: "instagram" | "facebook" | "email"
  url: string
  label: string
}

export interface SiteConfig {
  brandName: string
  subtitle: string
  tagline: string
  location: string
  hours: string
  mapsUrl: string
  productionUrl: string
  socials: SocialLink[]
  about: string[]
  orderSteps: string[]
  heroParagraph: string
}

export const siteConfig: SiteConfig = {
  brandName: "Hannah & Morgan",
  subtitle: "Whisk & Fry",
  tagline: "Playful comfort food and drinks, made beautifully.",
  location: "San Miguel, Pasig",
  // TBD: skill.md §1 says 10 AM, but Home.tsx and product.md say 9 AM.
  // Using 9 AM per Home.tsx reference and product.md — confirm with brand before shipping.
  hours: "Monday – Saturday, 9 AM – 9 PM",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=San+Miguel%2C+Pasig%2C+Philippines",
  productionUrl: "https://hannahandmorgan.vercel.app",
  socials: [
    {
      platform: "instagram",
      url: "https://instagram.com/hann__morgan",
      label: "Follow us on Instagram",
    },
    {
      platform: "facebook",
      url: "", // Hidden — no Facebook page yet
      label: "Follow us on Facebook",
    },
    {
      platform: "email",
      url: "mailto:hello@whiskfry.com",
      label: "Send us an email",
    },
  ],
  about: [
    "Hannah and Morgan started with a simple idea: create a space where carefully crafted matcha drinks and comfort food come together in perfect harmony. Every drink is whisked fresh daily, and every bite is fried to golden perfection.",
    "What began as a pop-up concept has blossomed into a beloved destination for those who appreciate quality ingredients, thoughtful presentation, and a touch of playful creativity. We believe that food and drinks should feel special\u2014not just taste good, but look beautiful and bring joy.",
    "This is Whisk & Fry: where Japanese caf\u00e9 minimalism meets comfort food warmth.",
  ],
  orderSteps: [
    "Browse the menu and pick your favorites.",
    "Place your order via DM on Instagram or in person.",
    "Pay using GCash or Maya by scanning the QR code.",
    "Pick up your order fresh and ready to enjoy!",
  ],
  heroParagraph:
    "A curated food concept serving signature matcha drinks, fried chicken favorites, and crispy fries. Each item is crafted with care and presented with intention.",
}
