import React, { ReactNode } from 'react';

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children, className = '', icon }) => {
  return (
    <div className={`bg-surface rounded-lg border border-border ${className}`}>
      {title && (
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center space-x-3">
             {icon}
             <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          </div>
        </div>
      )}
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};

export default Card;