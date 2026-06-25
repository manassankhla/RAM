import React from "react";

interface BuyNowButtonProps {
  productUrl: string;
}

export const BuyNowButton: React.FC<BuyNowButtonProps> = ({ productUrl }) => {
  return (
    <a
      href={productUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="buy-now-button"
    >
      <span>Buy Now</span>
      <svg
        className="arrow-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="7" y1="17" x2="17" y2="7"></line>
        <polyline points="7 7 17 7 17 17"></polyline>
      </svg>
    </a>
  );
};

export default BuyNowButton;
