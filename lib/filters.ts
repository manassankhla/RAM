import { JewelleryProduct, RecommendationQuery } from "../types/jewellery";
import { normalize } from "./utils";

/**
 * Filter products based on query constraints.
 * Currently returns all products as we want to rank rather than exclude,
 * but exposes hooks to easily add hard filters.
 */
export function filterProducts(
  products: JewelleryProduct[],
  query: RecommendationQuery
): JewelleryProduct[] {
  return products.filter((product) => {
    // Example hook for future: exclude if occasion is explicitly specified and product doesn't support it
    // if (query.occasion && !product.occasionTags.map(normalize).includes(normalize(query.occasion))) {
    //   return false;
    // }
    return true;
  });
}
