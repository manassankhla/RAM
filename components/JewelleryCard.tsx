import React from "react";
import { JewelleryProduct } from "../types/jewellery";
import PriceTag from "./PriceTag";
import BuyNowButton from "./BuyNowButton";

interface JewelleryCardProps {
  product: JewelleryProduct;
  matchReason?: string;
  score?: number;
}

export const JewelleryCard: React.FC<JewelleryCardProps> = ({
  product,
  matchReason,
  score
}) => {
  const showBadge = score && score >= 50;

  return (
    <div className="jewellery-card">
      {showBadge && (
        <div className="match-badge">
          <span>High Match</span>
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
          <PriceTag price={product.price} currency={product.currency} />
        </div>

        <p className="product-description">{product.description}</p>

        {matchReason && (
          <div className="match-reason-box">
            <span className="match-reason-title">AI Suggestion</span>
            <p className="match-reason-text">{matchReason}</p>
          </div>
        )}

        <div className="style-tags-container">
          {product.styleTags.map((tag, idx) => (
            <span key={idx} className="style-tag">
              #{tag}
            </span>
          ))}
        </div>

        <div className="card-footer">
          <BuyNowButton productUrl={product.productUrl} />
        </div>
      </div>
    </div>
  );
};

export default JewelleryCard;
