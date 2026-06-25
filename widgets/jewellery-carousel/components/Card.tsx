import React from "react";
import BuyButton from "./BuyButton";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  link: string;
  score: number;
  matchReason: string;
}

interface CardProps {
  product: Product;
}

export const Card: React.FC<CardProps> = ({ product }) => {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(product.price);

  // Determine if this is a high match to display a gold tag
  const isHighMatch = product.score >= 70;

  return (
    <div className="jewellery-card">
      {isHighMatch && (
        <div className="match-badge">
          <span>{product.score}% Match</span>
        </div>
      )}

      <div className="card-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="card-image"
          loading="lazy"
        />
        <div className="card-image-overlay" />
      </div>

      <div className="card-content">
        <div className="card-header">
          <h3 className="product-name">{product.name}</h3>
          <div className="price-tag-container">
            <span className="price-value">{formattedPrice}</span>
          </div>
        </div>

        <div className="match-reason-box">
          <span className="match-reason-title">
            Match Score: {product.score}%
          </span>
          <p className="match-reason-text">{product.matchReason}</p>
        </div>

        <div className="card-footer">
          <BuyButton link={product.link} />
        </div>
      </div>
    </div>
  );
};

export default Card;
