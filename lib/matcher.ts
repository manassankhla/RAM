import { JewelleryProduct, RecommendationQuery, RecommendationResult } from "../types/jewellery";
import { scoreProduct } from "./scoring";

/**
 * Score, sort, and rank all products against the query.
 */
export function matchProducts(
  products: JewelleryProduct[],
  query: RecommendationQuery
): RecommendationResult[] {
  return products
    .map((product) => scoreProduct(product, query))
    // Filter out items with very low matching score if query is populated
    // but here we just sort to give the best matches
    .sort((a, b) => b.score - a.score);
}
