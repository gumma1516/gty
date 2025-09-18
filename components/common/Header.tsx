
import React from 'react';
import { UserRole } from '../../types';
import { StethoscopeIcon } from '../icons/Icons';

interface HeaderProps {
  currentUserRole: UserRole;
  setCurrentUserRole: (role: UserRole) => void;
}

const Header: React.FC<HeaderProps> = ({ currentUserRole, setCurrentUserRole }) => {
  return (
    <header className="bg-surface shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
             <div className="bg-primary p-2 rounded-lg">
                <StethoscopeIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-primary-dark">IntegraCare HMIS</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-text-secondary hidden md:block">Viewing As:</span>
            <select
              value={currentUserRole}
              onChange={(e) => setCurrentUserRole(e.target.value as UserRole)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md shadow-sm"
            >
              {Object.values(UserRole).map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
