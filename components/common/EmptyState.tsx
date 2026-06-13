import React from 'react';

interface EmptyStateProps {
  message: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message }) => (
  <div className="text-center py-12 text-text-secondary">
    <p>{message}</p>
  </div>
);

export default EmptyState;
