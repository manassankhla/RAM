import React from "react";
import Card from "./Card";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  link: string;
  score: number;
  matchReason: string;
}

interface CarouselProps {
  products: Product[];
}

export const Carousel: React.FC<CarouselProps> = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div className="empty-state-container">
        <div className="empty-state-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 15h8" />
            <path d="M9 9h.01M15 9h.01" />
          </svg>
        </div>
        <h3 className="empty-state-title">No Recommendations Available</h3>
        <p className="empty-state-message">
          Adjust your outfit color, type, occasion, or style preferences to view luxury recommendations.
        </p>
      </div>
    );
  }

  return (
    <div className="carousel-wrapper">
      <div className="carousel-header-info">
        <h2 className="carousel-title">Curated For Your Outfit</h2>
        <span className="carousel-subtitle"> Breathtaking jewellery recommendations matched to your styling profile</span>
      </div>

      <div className="carousel-container">
        <div className="carousel-scroll-area">
          {products.map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="carousel-navigation-hint">
        <span>← Swipe or scroll horizontally to explore →</span>
      </div>
    </div>
  );
};

export default Carousel;
