import React, { ReactNode } from 'react';

interface QueueListItemProps {
  isSelected: boolean;
  onClick: () => void;
  title: string;
  subtitle: string;
  icon?: ReactNode;
}

const QueueListItem: React.FC<QueueListItemProps> = ({
  isSelected,
  onClick,
  title,
  subtitle,
  icon,
}) => (
  <div
    onClick={onClick}
    className={`p-3 rounded-lg cursor-pointer ${
      icon ? 'flex items-start space-x-3' : ''
    } ${isSelected ? 'bg-primary text-white' : 'bg-slate-800/50 hover:bg-slate-700'}`}
  >
    {icon}
    <div>
      <p className="font-semibold text-text-primary">{title}</p>
      <p
        className={`text-sm ${
          isSelected ? 'text-sky-200' : 'text-text-secondary'
        }`}
      >
        {subtitle}
      </p>
    </div>
  </div>
);

export default QueueListItem;
