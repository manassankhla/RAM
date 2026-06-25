import { JewelleryProduct, RecommendationQuery, RecommendationResult } from "../types/jewellery";
import { normalize, areColorsCompatible } from "./utils";

export function scoreProduct(product: JewelleryProduct, query: RecommendationQuery): RecommendationResult {
  let score = 0;
  const matchDetails: string[] = [];

  const normOccasion = normalize(query.occasion);
  const normColor = normalize(query.outfitColor);
  const normType = normalize(query.outfitType);
  const normStyle = normalize(query.style);

  // 1. Occasion Match (Weight: 30)
  let occasionMatched = false;
  if (normOccasion) {
    const hasExactOccasion = product.occasionTags.some(tag => normalize(tag) === normOccasion);
    if (hasExactOccasion) {
      score += 30;
      occasionMatched = true;
      matchDetails.push(`perfectly suited for a ${query.occasion}`);
    } else {
      // Check partial match
      const hasPartialOccasion = product.occasionTags.some(tag => normalize(tag).includes(normOccasion) || normOccasion.includes(normalize(tag)));
      if (hasPartialOccasion) {
        score += 15;
        occasionMatched = true;
        matchDetails.push(`well-suited for a ${query.occasion}`);
      }
    }
  }

  // 2. Color Match (Weight: 25)
  let colorMatched = false;
  let colorMatchType: "exact" | "family" | "none" = "none";
  if (normColor) {
    for (const prodColor of product.bestOutfitColours) {
      const compatibility = areColorsCompatible(normColor, prodColor);
      if (compatibility.compatible) {
        if (compatibility.matchType === "exact") {
          score += 25;
          colorMatchType = "exact";
          colorMatched = true;
          break;
        } else if (compatibility.matchType === "family") {
          // Keep looking in case there's an exact match in another tag, but save family match
          score = Math.max(score, score + 15);
          colorMatchType = "family";
          colorMatched = true;
        }
      }
    }

    if (colorMatched) {
      if (colorMatchType === "exact") {
        matchDetails.push(`beautifully complements ${query.outfitColor} outfits`);
      } else {
        matchDetails.push(`harmonizes beautifully with ${query.outfitColor} tones`);
      }
    }
  }

  // 3. Outfit Type Match (Weight: 20)
  let typeMatched = false;
  if (normType) {
    const hasExactType = product.bestOutfitTypes.some(t => normalize(t) === normType);
    if (hasExactType) {
      score += 20;
      typeMatched = true;
      matchDetails.push(`designed to complement a ${query.outfitType}`);
    } else {
      const hasPartialType = product.bestOutfitTypes.some(t => normalize(t).includes(normType) || normType.includes(normalize(t)));
      if (hasPartialType) {
        score += 10;
        typeMatched = true;
        matchDetails.push(`styles elegantly with a ${query.outfitType}`);
      }
    }
  }

  // 4. Style Match (Weight: 25)
  let styleMatched = false;
  if (normStyle) {
    const hasExactStyle = product.styleTags.some(s => normalize(s) === normStyle);
    if (hasExactStyle) {
      score += 25;
      styleMatched = true;
      matchDetails.push(`captures the ${query.style} style you want`);
    } else {
      const hasPartialStyle = product.styleTags.some(s => normalize(s).includes(normStyle) || normStyle.includes(normalize(s)));
      if (hasPartialStyle) {
        score += 10;
        styleMatched = true;
        matchDetails.push(`reflects elements of ${query.style} design`);
      }
    }
  }

  // Generate an elegant, luxury-focused matching reason
  let matchReason = "";
  if (matchDetails.length === 0) {
    matchReason = `A classic ${product.styleTags[0]} piece that elevates any luxury collection.`;
  } else if (matchDetails.length === 1) {
    matchReason = `This piece is ${matchDetails[0]}.`;
  } else if (matchDetails.length === 2) {
    matchReason = `This piece is ${matchDetails[0]} and ${matchDetails[1]}.`;
  } else {
    // Combine 3 or more elements gracefully
    const mainDetails = matchDetails.slice(0, -1).join(", ");
    const lastDetail = matchDetails[matchDetails.length - 1];
    matchReason = `An exceptional choice! This piece is ${mainDetails}, and ${lastDetail}.`;
  }

  // Capitalize first letter of reason
  matchReason = matchReason.charAt(0).toUpperCase() + matchReason.slice(1);

  return {
    product,
    score,
    matchReason
  };
}
