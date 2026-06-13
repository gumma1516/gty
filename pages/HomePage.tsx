import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { UserRole, ServiceRequestStatus } from '../types';
import Card from '../components/common/Card';
import {
    UserPlusIcon,
    CalendarPlusIcon,
    BeakerIcon,
    UserGroupIcon,
    ClockIcon,
    UserCircleIcon,
} from '../components/icons/Icons';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <Card>
        <div className="flex items-center">
            <div className="p-3 rounded-full bg-primary/10 text-primary mr-4">
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-text-secondary">{title}</p>
                <p className="text-2xl font-bold text-text-primary">{value}</p>
            </div>
        </div>
    </Card>
);

const QuickActionButton: React.FC<{ title: string; icon: React.ReactNode; onClick: () => void }> = ({ title, icon, onClick }) => (
    <button
        onClick={onClick}
        className="flex flex-col items-center justify-center space-y-2 p-4 bg-surface rounded-lg shadow-sm hover:shadow-lg hover:bg-primary/5 transition-all w-full h-full text-center"
    >
        <div className="p-3 rounded-full bg-primary/10 text-primary">
            {icon}
        </div>
        <p className="text-sm font-semibold text-text-primary">{title}</p>
    </button>
);


const HomePage: React.FC = () => {
    const navigate = useNavigate();
    const { patients, appointments, serviceRequests } = useAppContext();

    const todayAppointments = appointments.filter(a => new Date(a.date).toDateString() === new Date().toDateString()).length;
    const pendingLabWork = serviceRequests.filter(sr => sr.status !== ServiceRequestStatus.Completed).length;

    const handleNavigation = (role: UserRole) => {
        navigate('/login', { state: { role } });
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
                <p className="mt-1 text-text-secondary">
                    Welcome back! Here's a summary of the hospital's activity.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Total Patients" value={patients.length} icon={<UserGroupIcon className="w-6 h-6" />} />
                <StatCard title="Today's Appointments" value={todayAppointments} icon={<ClockIcon className="w-6 h-6" />} />
                <StatCard title="Pending Lab Work" value={pendingLabWork} icon={<BeakerIcon className="w-6 h-6" />} />
            </div>
            
            {/* Quick Actions */}
            <div>
                <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                   <QuickActionButton
                       title="Register New Patient"
                       icon={<UserPlusIcon className="w-8 h-8"/>}
                       onClick={() => handleNavigation(UserRole.Reception)}
                   />
                   <QuickActionButton
                       title="Book Appointment"
                       icon={<CalendarPlusIcon className="w-8 h-8"/>}
                       onClick={() => handleNavigation(UserRole.Reception)}
                   />
                   <QuickActionButton
                       title="Order Lab Test"
                       icon={<BeakerIcon className="w-8 h-8"/>}
                       onClick={() => handleNavigation(UserRole.Doctor)}
                   />
                   <QuickActionButton
                       title="View Patient Portal"
                       icon={<UserCircleIcon className="w-8 h-8"/>}
                       onClick={() => handleNavigation(UserRole.Patient)}
                   />
                </div>
            </div>
        </div>
    );
};

export default HomePage;
