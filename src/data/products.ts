import { Product, ProductCategory } from "@/types";

export const POSTER_CATEGORY_ORDER: ProductCategory[] = [
  "Signature Series",
  "Coffee Series",
  "Matcha Series",
  "Chocolate Series",
  "BliGus Gabin",
  "Combo / Bundling",
];

const POSTER_ITEM_ORDER: Record<ProductCategory, string[][]> = {
  "Signature Series": [
    ["kopi susu bligus"],
    ["golden caramel"],
    ["matcha berry"],
    ["dubai pistachio"],
  ],
  "Coffee Series": [
    ["americano"],
    ["latte"],
    ["dalgona"],
    ["berry-cano", "berry cano"],
    ["cappuccino"],
    ["caramel"],
    ["gula aren"],
    ["butterscotch"],
    ["hazelnut"],
  ],
  "Matcha Series": [
    ["matcha"],
    ["dirty matcha"],
    ["matcharamel"],
    ["matchareo"],
    ["matcha sea salt"],
    ["matcha lava"],
  ],
  "Chocolate Series": [
    ["chocolate"],
    ["moccacino"],
    ["choco sea salt"],
    ["oreo"],
    ["chocoreo"],
    ["chocoberry"],
  ],
  "BliGus Gabin": [
    ["dubai pistachio", "dubai pistachio gabin"],
    ["double choco"],
    ["matcha crunch"],
    ["salted caramel"],
    ["cookies & cream", "cookies and cream"],
    ["cheese regal"],
    ["matcha berry gabin", "matcha berry"],
  ],
  "Combo / Bundling": [
    ["bligus 1"],
    ["bligus 2"],
  ],
};

function normalizeMenuName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

function getCategoryOrderIndex(category: string): number {
  const index = POSTER_CATEGORY_ORDER.indexOf(category as ProductCategory);
  return index === -1 ? POSTER_CATEGORY_ORDER.length : index;
}

function getItemOrderIndex(product: Product): number {
  const list = POSTER_ITEM_ORDER[product.category];
  if (!list) return Number.MAX_SAFE_INTEGER;
  const normalized = normalizeMenuName(product.name);
  const index = list.findIndex((aliases) => aliases.includes(normalized));
  return index === -1 ? list.length : index;
}

export function sortProductsByPosterOrder(products: Product[]): Product[] {
  return [...products].sort((a, b) => {
    const catDiff = getCategoryOrderIndex(a.category) - getCategoryOrderIndex(b.category);
    if (catDiff !== 0) return catDiff;

    if (a.category !== b.category) {
      return a.category.localeCompare(b.category);
    }

    const itemDiff = getItemOrderIndex(a) - getItemOrderIndex(b);
    if (itemDiff !== 0) return itemDiff;

    return a.id - b.id;
  });
}

// Menu terbaru mengikuti poster Signature Series dan BliGus Gabin.
export const PRODUCTS: Product[] = [
  { id: 1, name: "Kopi Susu BliGus", category: "Signature Series", description: "Kopi susu khas BliGus yang creamy dan seimbang.", price: 18000, image: "/images/products/kopi_susu_bligus.png", isAvailable: true, badge: "Best Seller" },
  { id: 2, name: "Golden Caramel", category: "Signature Series", description: "Kopi susu dengan karamel dan crumble renyah.", price: 20000, image: "/images/products/golden_caramel.png", isAvailable: true, badge: "Best Seller" },
  { id: 3, name: "Matcha Berry", category: "Signature Series", description: "Matcha creamy dengan perpaduan buah berry.", price: 20000, image: "/images/products/matcha_berry.png", isAvailable: true },
  { id: 4, name: "Dubai Pistachio", category: "Signature Series", description: "Minuman pistachio khas BliGus.", price: 20000, image: "/images/products/matcha.png", isAvailable: true, badge: "New" },

  { id: 5, name: "Americano", category: "Coffee Series", description: "Espresso klasik dengan air.", price: 10000, image: "/images/products/americano.png", isAvailable: true },
  { id: 6, name: "Latte", category: "Coffee Series", description: "Espresso dan susu lembut.", price: 12000, image: "/images/products/kopi_susu_bligus.png", isAvailable: true },
  { id: 7, name: "Dalgona", category: "Coffee Series", description: "Kopi susu dengan dalgona foam.", price: 13000, image: "/images/products/dalgona.png", isAvailable: true },
  { id: 8, name: "Berry-Cano", category: "Coffee Series", description: "Espresso dengan rasa berry segar.", price: 15000, image: "/images/products/berrycano.png", isAvailable: true },
  { id: 9, name: "Cappuccino", category: "Coffee Series", description: "Espresso dengan foam susu tebal.", price: 15000, image: "/images/products/cappuccino.png", isAvailable: true },
  { id: 10, name: "Caramel", category: "Coffee Series", description: "Kopi susu dengan saus karamel.", price: 15000, image: "/images/products/caramel.png", isAvailable: true },
  { id: 11, name: "Gula Aren", category: "Coffee Series", description: "Kopi susu dengan manis gula aren.", price: 15000, image: "/images/products/gula_aren.png", isAvailable: true },
  { id: 12, name: "Butterscotch", category: "Coffee Series", description: "Kopi susu dengan rasa butterscotch.", price: 15000, image: "/images/products/butterscotch.png", isAvailable: true },
  { id: 13, name: "Hazelnut", category: "Coffee Series", description: "Kopi susu dengan aroma hazelnut.", price: 15000, image: "/images/products/hazelnut.png", isAvailable: true },

  { id: 14, name: "Matcha", category: "Matcha Series", description: "Matcha dan susu creamy.", price: 12000, image: "/images/products/matcha.png", isAvailable: true },
  { id: 15, name: "Dirty Matcha", category: "Matcha Series", description: "Matcha, susu, dan espresso.", price: 15000, image: "/images/products/dirty matcha.png", isAvailable: true },
  { id: 16, name: "Matcharamel", category: "Matcha Series", description: "Matcha dengan karamel manis.", price: 15000, image: "/images/products/matcha.png", isAvailable: true },
  { id: 17, name: "Matchareo", category: "Matcha Series", description: "Matcha dengan taburan biskuit cokelat.", price: 15000, image: "/images/products/matcha.png", isAvailable: true },
  { id: 18, name: "Matcha Sea Salt", category: "Matcha Series", description: "Matcha dengan sea salt cream.", price: 15000, image: "/images/products/matcha.png", isAvailable: true },
  { id: 19, name: "Matcha Lava", category: "Matcha Series", description: "Matcha dengan saus cokelat.", price: 15000, image: "/images/products/matcha.png", isAvailable: true },

  { id: 20, name: "Chocolate", category: "Chocolate Series", description: "Cokelat dan susu creamy.", price: 12000, image: "/images/products/Chocolate.png", isAvailable: true },
  { id: 21, name: "Moccacino", category: "Chocolate Series", description: "Cokelat, kopi, dan susu.", price: 15000, image: "/images/products/moccacino.png", isAvailable: true },
  { id: 22, name: "Choco Sea Salt", category: "Chocolate Series", description: "Cokelat dengan sea salt cream.", price: 15000, image: "/images/products/Chocolate.png", isAvailable: true },
  { id: 23, name: "Oreo", category: "Chocolate Series", description: "Cokelat dengan biskuit Oreo.", price: 15000, image: "/images/products/Chocolate.png", isAvailable: true },
  { id: 24, name: "Chocoreo", category: "Chocolate Series", description: "Cokelat dengan remahan biskuit.", price: 15000, image: "/images/products/Chocolate.png", isAvailable: true },
  { id: 25, name: "Chocoberry", category: "Chocolate Series", description: "Cokelat dengan rasa berry.", price: 15000, image: "/images/products/Chocolate.png", isAvailable: true },

  { id: 34, name: "Dubai Pistachio", category: "BliGus Gabin", description: "Gabin Dubai Pistachio dengan cokelat, pistachio, dan kunafa.", price: 15000, image: "/images/products/Chocolate.png", isAvailable: true, badge: "New" },
  { id: 26, name: "Double Choco", category: "BliGus Gabin", description: "Gabin dengan isian double chocolate.", price: 10000, image: "/images/products/Double_Choco.PNG", isAvailable: true },
  { id: 27, name: "Matcha Crunch", category: "BliGus Gabin", description: "Gabin dengan isian matcha crunch.", price: 10000, image: "/images/products/Matcha_Crunch.PNG", isAvailable: true },
  { id: 28, name: "Salted Caramel", category: "BliGus Gabin", description: "Gabin dengan isian salted caramel.", price: 10000, image: "/images/products/Salted_Caramel.png", isAvailable: true },
  { id: 29, name: "Cookies & Cream", category: "BliGus Gabin", description: "Gabin dengan isian cookies and cream.", price: 10000, image: "/images/products/Cookies&Cream.PNG", isAvailable: true },
  { id: 30, name: "Cheese Regal", category: "BliGus Gabin", description: "Gabin dengan isian cheese regal.", price: 10000, image: "/images/products/Cheese_Regal.PNG", isAvailable: true },
  { id: 31, name: "Matcha Berry Gabin", category: "BliGus Gabin", description: "Gabin dengan isian matcha berry.", price: 10000, image: "/images/products/matcha_berry.png", isAvailable: true },

  { id: 32, name: "BliGus 1", category: "Combo / Bundling", description: "Kopi Susu BliGus dan Cheese Regal.", price: 26000, image: "/images/products/BliGus_Combo_1.PNG", isAvailable: true },
  { id: 33, name: "BliGus 2", category: "Combo / Bundling", description: "Golden Caramel dan Salted Caramel.", price: 28000, image: "/images/products/BliGus_Combo_2.PNG", isAvailable: true },
];
