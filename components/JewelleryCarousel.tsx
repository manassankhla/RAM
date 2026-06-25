import React from "react";
import { RecommendationResult } from "../types/jewellery";
import JewelleryCard from "./JewelleryCard";
import EmptyState from "./EmptyState";

interface JewelleryCarouselProps {
  results: RecommendationResult[] | null;
  isLoading?: boolean;
  onReset?: () => void;
}

export const JewelleryCarousel: React.FC<JewelleryCarouselProps> = ({
  results,
  isLoading = false,
  onReset
}) => {
  if (isLoading) {
    return (
      <div className="carousel-loading-container">
        <div className="luxury-spinner">
          <div className="spinner-ring" />
          <span className="loading-text">Curating bespoke selections...</span>
        </div>
      </div>
    );
  }

  if (!results || results.length === 0) {
    return <EmptyState onReset={onReset} />;
  }

  return (
    <div className="carousel-wrapper">
      <div className="carousel-header-info">
        <h2 className="carousel-title">Curated For Your Outfit</h2>
        <span className="carousel-subtitle">Top recommendations based on your styling profile</span>
      </div>

      <div className="carousel-container">
        <div className="carousel-scroll-area">
          {results.map((result, idx) => (
            <JewelleryCard
              key={result.product.id || idx}
              product={result.product}
              matchReason={result.matchReason}
              score={result.score}
            />
          ))}
        </div>
      </div>

      <div className="carousel-navigation-hint">
        <span>← Swipe or scroll horizontally to explore →</span>
      </div>
    </div>
  );
};

export default JewelleryCarousel;
