import React from "react";

interface EmptyStateProps {
  message?: string;
  onReset?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  message = "No matching jewellery found for this outfit.",
  onReset
}) => {
  return (
    <div className="empty-state-container">
      <div className="empty-state-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 15h8" />
          <path d="M9 9h.01M15 9h.01" />
        </svg>
      </div>
      <h3 className="empty-state-title">No Matching Gems Found</h3>
      <p className="empty-state-message">{message}</p>
      <p className="empty-state-suggestion">
        Try adjusting your outfit colors or selecting a different style profile (e.g., Minimalist or Statement) for better matches.
      </p>
      {onReset && (
        <button className="reset-button" onClick={onReset}>
          Clear Outfit Details
        </button>
      )}
    </div>
  );
};

export default EmptyState;
