export type MenuGroup = "hannahs" | "morgans"

export interface MenuItem {
  id: string
  name: string
  price: number
  description: string
  image: string
  group: MenuGroup
}

export const menuItems: MenuItem[] = [
  // ── Hannah's Faves ──────────────────────────────────────────────
  {
    id: "original-matcha",
    name: "Original Matcha",
    price: 170,
    description: "Classic whisked matcha with steamed milk",
    // Uses salted-matcha-cream.jpg as closest match — no dedicated photo
    image: "/images/salted-matcha-cream.jpg",
    group: "hannahs",
  },
  {
    id: "strawberry-matcha",
    name: "Strawberry Matcha",
    price: 180,
    description: "Vibrant matcha layered with fresh strawberry",
    image: "/images/strawberry-matcha.jpg",
    group: "hannahs",
  },
  {
    id: "earl-grey-matcha",
    name: "Earl Grey Matcha",
    price: 190,
    description: "Sophisticated blend of matcha and earl grey",
    image: "/images/earl-grey-matcha.jpg",
    group: "hannahs",
  },
  {
    id: "salted-maple-cloud",
    name: "Salted Maple Cloud",
    price: 200,
    description: "Creamy cloud drink with salted maple caramel",
    image: "/images/salted-maple-cloud.jpg",
    group: "hannahs",
  },

  // ── Morgan's Faves ──────────────────────────────────────────────
  {
    id: "chix-nuggets",
    name: "Chix Nuggets w/ Fries",
    price: 140,
    description: "Golden crispy nuggets with skinny fries",
    // Uses menu-food-photos.jpg as closest match — no dedicated photo
    image: "/images/menu-food-photos.jpg",
    group: "morgans",
  },
  {
    id: "chix-tenders",
    name: "Chix Tenders w/ Fries",
    price: 160,
    description: "Juicy chicken strips with crispy coating and fries",
    // Uses menu-food-photos.jpg as closest match — no dedicated photo
    image: "/images/menu-food-photos.jpg",
    group: "morgans",
  },
]
