import { site } from "./site";

export function priceLabel(price: number, currency = site.currency, decimals = 0) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: 2,
  }).format(price);
}
