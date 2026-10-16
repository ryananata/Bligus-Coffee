import { Order, OrderItem, Product, ProductCategory } from "@/types";
import { PRODUCTS } from "@/data/products";

export type ItemCategoryGroup = "minuman" | "gabin" | "combo" | "lainnya";

export interface GroupedOrderItems {
  minuman: OrderItem[];
  gabin: OrderItem[];
  combo: OrderItem[];
  lainnya: OrderItem[];
}

const GABIN_FLAVORS = [
  "double choco",
  "matcha crunch",
  "cookies & cream",
  "salted caramel",
  "cheese regal",
  "matcha berry",
  "tiramisu",
];

const DRINK_CATEGORIES: ProductCategory[] = [
  "Signature Series",
  "Coffee Series",
  "Americano Series",
  "Non-Coffee Series",
];

/**
 * Determine whether an order item belongs to drinks (minuman), Gabin, Combo, or others.
 */
export function getItemCategory(
  item: { id?: number; name: string; category?: ProductCategory | string },
  productList?: Product[]
): ItemCategoryGroup {
  // 1. Direct category match
  if (item.category) {
    if (item.category === "BliGus Gabin") return "gabin";
    if (item.category === "Combo / Bundling") return "combo";
    if (DRINK_CATEGORIES.includes(item.category as ProductCategory)) return "minuman";
  }

  // 2. Lookup in provided product list or fallback PRODUCTS catalog
  const catalog = productList && productList.length > 0 ? productList : PRODUCTS;

  if (item.id !== undefined) {
    const foundById = catalog.find((p) => p.id === item.id);
    if (foundById) {
      if (foundById.category === "BliGus Gabin") return "gabin";
      if (foundById.category === "Combo / Bundling") return "combo";
      if (DRINK_CATEGORIES.includes(foundById.category)) return "minuman";
    }
  }

  const nameLower = (item.name || "").toLowerCase().trim();

  const foundByName = catalog.find(
    (p) => p.name.toLowerCase().trim() === nameLower
  );
  if (foundByName) {
    if (foundByName.category === "BliGus Gabin") return "gabin";
    if (foundByName.category === "Combo / Bundling") return "combo";
    if (DRINK_CATEGORIES.includes(foundByName.category)) return "minuman";
  }

  // 3. Keyword / text heuristic fallbacks
  if (nameLower.includes("gabin")) return "gabin";
  if (GABIN_FLAVORS.some((flavor) => nameLower.includes(flavor))) return "gabin";
  if (
    nameLower.includes("combo") ||
    nameLower.includes("bundling") ||
    nameLower.includes("bligus 1") ||
    nameLower.includes("bligus 2")
  ) {
    return "combo";
  }

  // Default to minuman for drinks and coffee shop beverages
  return "minuman";
}

/**
 * Group order items into distinct categories (minuman, gabin, combo, lainnya).
 */
export function groupOrderItems(
  items: OrderItem[],
  productList?: Product[]
): GroupedOrderItems {
  const groups: GroupedOrderItems = {
    minuman: [],
    gabin: [],
    combo: [],
    lainnya: [],
  };

  if (!items || !Array.isArray(items)) return groups;

  items.forEach((item) => {
    const groupKey = getItemCategory(item, productList);
    groups[groupKey].push(item);
  });

  return groups;
}

/**
 * Format receipt text for 58mm thermal printer (32 characters per line)
 * with clear separation for Minuman Kopi & Minuman vs Gabin.
 */
export function formatThermalReceipt(
  order: Order,
  options?: {
    productList?: Product[];
  }
): string {
  const groups = groupOrderItems(order.items, options?.productList);
  const LINE_WIDTH = 32;
  const divider = "-".repeat(LINE_WIDTH) + "\n";

  let struk = `          BLIGUS COFFEE\n`;
  struk += divider;
  struk += `No: ${order.id}\n`;
  struk += `Nama: ${order.customerName}\n`;
  struk += divider;

  const renderItemList = (items: OrderItem[]) => {
    let result = "";
    items.forEach((item) => {
      result += `${item.name}\n`;
      if (item.addOns && item.addOns.length > 0) {
        item.addOns.forEach((addOn) => {
          const trimmed = addOn.trim();
          const line = trimmed.startsWith("+") ? `  ${trimmed}` : `  + ${trimmed}`;
          result += `${line}\n`;
        });
      }
      const qtyPrice = `${item.quantity}x ${item.unitTotalPrice || item.price}`;
      const subtotal = `${item.subtotal}`;
      const spaceCount = Math.max(1, LINE_WIDTH - qtyPrice.length - subtotal.length);
      result += `${qtyPrice}${" ".repeat(spaceCount)}${subtotal}\n`;
    });
    return result;
  };

  let hasPreviousSection = false;

  // 1. Kopi & Minuman Section
  if (groups.minuman.length > 0) {
    struk += `[ KOPI & MINUMAN ]\n`;
    struk += renderItemList(groups.minuman);
    hasPreviousSection = true;
  }

  // 2. Gabin Section
  if (groups.gabin.length > 0) {
    if (hasPreviousSection) struk += `\n`;
    struk += `[ BLIGUS GABIN ]\n`;
    struk += renderItemList(groups.gabin);
    hasPreviousSection = true;
  }

  // 3. Paket Combo Section
  if (groups.combo.length > 0) {
    if (hasPreviousSection) struk += `\n`;
    struk += `[ PAKET COMBO ]\n`;
    struk += renderItemList(groups.combo);
    hasPreviousSection = true;
  }

  // 4. Lainnya Section (if any uncategorized items)
  if (groups.lainnya.length > 0) {
    if (hasPreviousSection) struk += `\n`;
    struk += `[ LAINNYA ]\n`;
    struk += renderItemList(groups.lainnya);
  }

  struk += divider;

  // Notes if available
  if (order.notes && order.notes.trim()) {
    struk += `Catatan: ${order.notes.trim()}\n`;
    struk += divider;
  }

  const totalText = "TOTAL";
  const totalAmt = `${order.total}`;
  const totalSpace = Math.max(1, LINE_WIDTH - totalText.length - totalAmt.length);
  struk += `${totalText}${" ".repeat(totalSpace)}${totalAmt}\n`;
  struk += divider;
  struk += `          TERIMA KASIH\n\n\n`;

  return struk;
}
