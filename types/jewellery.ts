export interface JewelleryProduct {
  id: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  productUrl: string;
  description: string;
  aiTags: string[];
  styleTags: string[];
  occasionTags: string[];
  bestOutfitColours: string[];
  bestOutfitTypes: string[];
}

export interface RecommendationQuery {
  occasion?: string;
  outfitColor?: string;
  outfitType?: string;
  style?: string;
}

export interface RecommendationResult {
  product: JewelleryProduct;
  score: number;
  matchReason: string;
}
