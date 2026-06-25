import React from "react";

interface PriceTagProps {
  price: number;
  currency: string;
}

export const PriceTag: React.FC<PriceTagProps> = ({ price, currency }) => {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 0,
  }).format(price);

  return (
    <div className="price-tag-container">
      <span className="price-value">{formattedPrice}</span>
    </div>
  );
};

export default PriceTag;
