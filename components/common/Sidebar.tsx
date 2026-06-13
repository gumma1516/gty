import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import {
    StethoscopeIcon,
    UserPlusIcon,
    HeartIcon,
    BeakerIcon,
    UserCircleIcon,
    CreditCardIcon,
    ClipboardListIcon,
    LogoutIcon,
} from '../icons/Icons';

interface SidebarProps {
  currentUserRole: UserRole;
}

const navLinks = [
    { to: '/', text: 'Dashboard', icon: ClipboardListIcon, role: null },
    { to: '/reception', text: 'Reception', icon: UserPlusIcon, role: UserRole.Reception },
    { to: '/doctor', text: 'Doctor', icon: StethoscopeIcon, role: UserRole.Doctor },
    { to: '/nurse', text: 'Nurse', icon: HeartIcon, role: UserRole.Nurse },
    { to: '/lab', text: 'Laboratory', icon: BeakerIcon, role: UserRole.LabTechnician },
    { to: '/patient-portal', text: 'Patient Portal', icon: UserCircleIcon, role: UserRole.Patient },
    { to: '/billing', text: 'Billing', icon: CreditCardIcon, role: UserRole.Billing },
];

const Sidebar: React.FC<SidebarProps> = ({ currentUserRole }) => {
    const { logout } = useAuth();

  return (
    <aside className="w-64 flex-shrink-0 bg-surface border-r border-border flex flex-col">
        <div className="h-16 flex items-center justify-center px-4 border-b border-border">
            <div className="flex items-center space-x-3">
                <div className="bg-primary p-2 rounded-lg">
                    <StethoscopeIcon className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-text-primary">IntegraCare</h1>
            </div>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-2">
            {navLinks.filter(link => link.role === null || link.role === currentUserRole).map(({ to, text, icon: Icon }) => (
                <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                        `flex items-center px-4 py-2.5 text-sm font-medium rounded-md transition-colors duration-150 ${
                        isActive
                            ? 'bg-primary/10 text-primary font-semibold'
                            : 'text-text-secondary hover:bg-slate-700 hover:text-text-primary'
                        }`
                    }
                >
                    <Icon className="w-5 h-5 mr-3" />
                    <span>{text}</span>
                </NavLink>
            ))}
        </nav>
        <div className="p-4 border-t border-border space-y-2">
            <div className="px-4 py-2.5 bg-slate-700/50 rounded-md">
                <p className="text-xs text-text-secondary">Logged in as</p>
                <p className="text-sm font-semibold text-text-primary">{currentUserRole}</p>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-md transition-colors duration-150 text-text-secondary hover:bg-red-500/10 hover:text-red-400"
            >
                <LogoutIcon className="w-5 h-5 mr-3"/>
                <span>Logout</span>
            </button>
        </div>
    </aside>
  );
};

export default Sidebar;
