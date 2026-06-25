import React from "react";

interface BuyButtonProps {
  link: string;
}

export const BuyButton: React.FC<BuyButtonProps> = ({ link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="buy-now-button"
    >
      Buy now
    </a>
  );
};

export default BuyButton;
