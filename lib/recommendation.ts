import productsData from "../data/products.json";
import { JewelleryProduct, RecommendationQuery, RecommendationResult } from "../types/jewellery";
import { filterProducts } from "./filters";
import { matchProducts } from "./matcher";

// Cast JSON to correct types
const products = productsData as JewelleryProduct[];

/**
 * Gets the top 5 recommended products matching the query.
 * Decoupled from direct data sources to facilitate future upgrades
 * (e.g. database, CMS integrations).
 */
export async function getRecommendations(
  query: RecommendationQuery
): Promise<RecommendationResult[]> {
  // 1. Filter products (e.g., hard requirements)
  const filtered = filterProducts(products, query);

  // 2. Score and rank products
  const ranked = matchProducts(filtered, query);

  // 3. Return top 5 matches
  return ranked.slice(0, 5);
}
