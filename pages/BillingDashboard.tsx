import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Patient, AppointmentStatus, ServiceRequestStatus } from '../types';
import Card from '../components/common/Card';

const SERVICE_COSTS = {
    'APPOINTMENT': 50,
    'CBC': 25,
    'GLUCOSE': 15,
    'DEFAULT_LAB': 20
};

const BillingDashboard: React.FC = () => {
    const { patients, appointments, serviceRequests } = useAppContext();
    const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

    const billableItems = useMemo(() => {
        if (!selectedPatientId) return [];
        
        const completedAppointments = appointments.filter(a => a.patientId === selectedPatientId && a.status === AppointmentStatus.Completed);
        const completedLabs = serviceRequests.filter(sr => sr.patientId === selectedPatientId && sr.status === ServiceRequestStatus.Completed);

        const items = [];
        completedAppointments.forEach(app => {
            items.push({
                id: app.id,
                date: app.date,
                description: 'Doctor Consultation',
                cost: SERVICE_COSTS.APPOINTMENT
            });
        });

        completedLabs.forEach(lab => {
            let cost = SERVICE_COSTS.DEFAULT_LAB;
            if (lab.test.name.includes('CBC')) cost = SERVICE_COSTS.CBC;
            if (lab.test.name.includes('Glucose')) cost = SERVICE_COSTS.GLUCOSE;

            items.push({
                id: lab.id,
                date: lab.createdAt,
                description: `Lab Test: ${lab.test.name}`,
                cost: cost
            });
        });

        return items.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    }, [selectedPatientId, appointments, serviceRequests]);
    
    const totalCost = useMemo(() => billableItems.reduce((sum, item) => sum + item.cost, 0), [billableItems]);

    return (
        <div>
            <Card className="mb-6">
                <div className="p-4">
                    <label htmlFor="patient-select" className="block text-sm font-medium text-slate-300">Select Patient to Bill</label>
                    <select
                        id="patient-select"
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-slate-700 border-slate-600 text-slate-200 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                        value={selectedPatientId || ''}
                        onChange={(e) => setSelectedPatientId(e.target.value)}
                    >
                        <option value="" disabled>-- Select a patient --</option>
                        {patients.map(p => (
                            <option key={p.id} value={p.id}>{p.name} (MRN: {p.id})</option>
                        ))}
                    </select>
                </div>
            </Card>

            {selectedPatientId && (
                <Card title={`Invoice for ${patients.find(p => p.id === selectedPatientId)?.name}`}>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-border">
                            <thead className="bg-slate-700/50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Date</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Service Description</th>
                                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">Cost</th>
                                </tr>
                            </thead>
                            <tbody className="bg-surface divide-y divide-border">
                                {billableItems.length > 0 ? billableItems.map(item => (
                                    <tr key={item.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{new Date(item.date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">{item.description}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-text-secondary">${item.cost.toFixed(2)}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={3} className="px-6 py-4 text-center text-sm text-text-secondary">No billable services found for this patient.</td>
                                    </tr>
                                )}
                            </tbody>
                             <tfoot className="bg-slate-700/50">
                                <tr>
                                    <td colSpan={2} className="px-6 py-3 text-right text-sm font-bold text-text-primary">Total</td>
                                    <td className="px-6 py-3 text-right text-sm font-bold text-text-primary">${totalCost.toFixed(2)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                     <div className="mt-6 p-4 border-t border-border">
                        <button className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-light transition">Generate & Send Invoice</button>
                    </div>
                </Card>
            )}
        </div>
    );
};

export default BillingDashboard;