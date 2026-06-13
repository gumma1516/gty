import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Gender, AppointmentStatus } from '../types';
import { DEPARTMENTS, PRACTITIONERS } from '../constants';
import Card from '../components/common/Card';
import { UserPlusIcon, CalendarPlusIcon, ClipboardListIcon } from '../components/icons/Icons';

const ReceptionDashboard: React.FC = () => {
    const { patients, appointments, addPatient, addAppointment, updateAppointmentStatus } = useAppContext();
    const [activeTab, setActiveTab] = useState('register');

    // State for the patient registration form
    const [patientForm, setPatientForm] = useState({
        name: '', dob: '', gender: Gender.Male, contact: '', address: '', emergencyContactName: '', emergencyContactPhone: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // State for the appointment booking form
    const [appointmentForm, setAppointmentForm] = useState({
        patientId: '', practitionerId: PRACTITIONERS[0].id, department: DEPARTMENTS[0], date: '', time: '', reason: ''
    });

    const handlePatientSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSuccessMessage('');
        setErrorMessage('');

        // Simulate API call
        setTimeout(() => {
            try {
                addPatient({
                    name: patientForm.name,
                    dob: patientForm.dob,
                    gender: patientForm.gender,
                    contact: patientForm.contact,
                    address: patientForm.address,
                    emergencyContact: {
                        name: patientForm.emergencyContactName,
                        phone: patientForm.emergencyContactPhone
                    }
                });

                setSuccessMessage('Patient registered successfully!');
                setPatientForm({ name: '', dob: '', gender: Gender.Male, contact: '', address: '', emergencyContactName: '', emergencyContactPhone: '' });
                setTimeout(() => setSuccessMessage(''), 3000);
            } catch (err) {
                const message = err instanceof Error ? err.message : 'Failed to register patient.';
                setErrorMessage(message);
                setTimeout(() => setErrorMessage(''), 5000);
            } finally {
                setIsSubmitting(false);
            }
        }, 1000);
    };

    const handleAppointmentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');

        const parsed = new Date(`${appointmentForm.date}T${appointmentForm.time}`);
        if (isNaN(parsed.getTime())) {
            setErrorMessage('Invalid date or time. Please check the values and try again.');
            setTimeout(() => setErrorMessage(''), 5000);
            return;
        }

        addAppointment({
            patientId: appointmentForm.patientId,
            practitionerId: appointmentForm.practitionerId,
            department: appointmentForm.department,
            date: parsed.toISOString(),
            reason: appointmentForm.reason
        });
        setSuccessMessage('Appointment booked successfully!');
        setAppointmentForm({ patientId: '', practitionerId: PRACTITIONERS[0].id, department: DEPARTMENTS[0], date: '', time: '', reason: '' });
        setTimeout(() => setSuccessMessage(''), 3000);
    };

    const getPatientName = (id: string) => patients.find(p => p.id === id)?.name || 'Unknown';
    const getPractitionerName = (id: string) => PRACTITIONERS.find(p => p.id === id)?.name || 'Unknown';
    
    const todayAppointments = appointments.filter(a => new Date(a.date).toDateString() === new Date().toDateString());

    const inputClasses = "block w-full p-2 border border-slate-600 bg-slate-700 text-slate-200 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm";
    const labelClasses = "block text-sm font-medium text-slate-300 mb-1";

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Card>
                    <div className="border-b border-border">
                        <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
                            <button onClick={() => setActiveTab('register')} className={`${activeTab === 'register' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-slate-300 hover:border-slate-400'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}><UserPlusIcon className="w-5 h-5 mr-2" /> Register Patient</button>
                            <button onClick={() => setActiveTab('appointment')} className={`${activeTab === 'appointment' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-slate-300 hover:border-slate-400'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}><CalendarPlusIcon className="w-5 h-5 mr-2" /> Book Appointment</button>
                        </nav>
                    </div>
                    {activeTab === 'register' && (
                        <form onSubmit={handlePatientSubmit} className="space-y-6 p-6">
                            <div>
                                <h3 className="text-lg font-semibold leading-6 text-text-primary">Patient Information</h3>
                                <p className="mt-1 text-sm text-text-secondary">Enter the patient's personal details.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                <div>
                                    <label htmlFor="fullName" className={labelClasses}>Full Name</label>
                                    <input id="fullName" type="text" placeholder="John Doe" value={patientForm.name} onChange={e => setPatientForm({...patientForm, name: e.target.value})} required className={inputClasses} />
                                </div>
                                <div>
                                    <label htmlFor="dob" className={labelClasses}>Date of Birth</label>
                                    <input id="dob" type="date" value={patientForm.dob} onChange={e => setPatientForm({...patientForm, dob: e.target.value})} required className={inputClasses} />
                                </div>
                                <div>
                                    <label htmlFor="gender" className={labelClasses}>Gender</label>
                                    <select id="gender" value={patientForm.gender} onChange={e => setPatientForm({...patientForm, gender: e.target.value as Gender})} className={inputClasses}>
                                        {Object.values(Gender).map(g => <option key={g} value={g}>{g}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="contact" className={labelClasses}>Contact Phone</label>
                                    <input id="contact" type="tel" placeholder="(555) 123-4567" value={patientForm.contact} onChange={e => setPatientForm({...patientForm, contact: e.target.value})} required className={inputClasses} />
                                </div>
                                <div className="md:col-span-2">
                                    <label htmlFor="address" className={labelClasses}>Address</label>
                                    <input id="address" type="text" placeholder="123 Main St, Anytown, USA" value={patientForm.address} onChange={e => setPatientForm({...patientForm, address: e.target.value})} required className={inputClasses} />
                                </div>
                            </div>
                            
                            <div className="border-t border-border pt-6">
                                <h3 className="text-lg font-semibold leading-6 text-text-primary">Emergency Contact</h3>
                                <p className="mt-1 text-sm text-text-secondary">Provide contact information in case of an emergency.</p>
                            </div>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                <div>
                                    <label htmlFor="emergencyName" className={labelClasses}>Contact Name</label>
                                    <input id="emergencyName" type="text" placeholder="Jane Doe" value={patientForm.emergencyContactName} onChange={e => setPatientForm({...patientForm, emergencyContactName: e.target.value})} required className={inputClasses} />
                                </div>
                                <div>
                                    <label htmlFor="emergencyPhone" className={labelClasses}>Contact Phone</label>
                                    <input id="emergencyPhone" type="tel" placeholder="(555) 765-4321" value={patientForm.emergencyContactPhone} onChange={e => setPatientForm({...patientForm, emergencyContactPhone: e.target.value})} required className={inputClasses} />
                                </div>
                            </div>
                            <div>
                                <button type="submit" disabled={isSubmitting} className="w-full flex justify-center bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-light transition disabled:bg-primary-light disabled:cursor-not-allowed">
                                    {isSubmitting ? 'Registering...' : 'Register Patient'}
                                </button>
                                {successMessage && (
                                    <p className="mt-4 text-center text-sm text-green-400 bg-green-900/50 p-3 rounded-md">{successMessage}</p>
                                )}
                                {errorMessage && (
                                    <p className="mt-4 text-center text-sm text-red-400 bg-red-900/50 p-3 rounded-md">{errorMessage}</p>
                                )}
                            </div>
                        </form>
                    )}
                    {activeTab === 'appointment' && (
                         <form onSubmit={handleAppointmentSubmit} className="space-y-4 p-6">
                            <select value={appointmentForm.patientId} onChange={e => setAppointmentForm({...appointmentForm, patientId: e.target.value})} required className={inputClasses}>
                                <option value="">Select Patient</option>
                                {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
                            </select>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <select value={appointmentForm.department} onChange={e => setAppointmentForm({...appointmentForm, department: e.target.value})} className={inputClasses}>
                                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                                <select value={appointmentForm.practitionerId} onChange={e => setAppointmentForm({...appointmentForm, practitionerId: e.target.value})} className={inputClasses}>
                                    {PRACTITIONERS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                </select>
                                <input type="date" value={appointmentForm.date} onChange={e => setAppointmentForm({...appointmentForm, date: e.target.value})} required className={inputClasses} />
                                <input type="time" value={appointmentForm.time} onChange={e => setAppointmentForm({...appointmentForm, time: e.target.value})} required className={inputClasses} />
                            </div>
                            <textarea placeholder="Reason for visit" value={appointmentForm.reason} onChange={e => setAppointmentForm({...appointmentForm, reason: e.target.value})} required className={inputClasses} />
                            <button type="submit" className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-light transition">Book Appointment</button>
                            {successMessage && (
                                <p className="mt-4 text-center text-sm text-green-400 bg-green-900/50 p-3 rounded-md">{successMessage}</p>
                            )}
                            {errorMessage && (
                                <p className="mt-4 text-center text-sm text-red-400 bg-red-900/50 p-3 rounded-md">{errorMessage}</p>
                            )}
                        </form>
                    )}
                </Card>
            </div>
            <div>
                <Card title="Today's Appointments" icon={<ClipboardListIcon className="w-6 h-6 text-primary"/>}>
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                        {todayAppointments.length > 0 ? todayAppointments.map(app => (
                            <div key={app.id} className="p-3 bg-slate-800/50 rounded-lg">
                                <p className="font-semibold text-text-primary">{getPatientName(app.patientId)}</p>
                                <p className="text-sm text-text-secondary">{new Date(app.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} with {getPractitionerName(app.practitionerId)}</p>
                                <div className="flex items-center justify-between mt-2">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${app.status === AppointmentStatus.Scheduled ? 'bg-blue-900/70 text-blue-300' : 'bg-green-900/70 text-green-300'}`}>{app.status}</span>
                                    {app.status === AppointmentStatus.Scheduled && (
                                        <button onClick={() => updateAppointmentStatus(app.id, AppointmentStatus.Arrived)} className="text-xs bg-accent text-white px-2 py-1 rounded hover:opacity-90">Mark as Arrived</button>
                                    )}
                                </div>
                            </div>
                        )) : <p className="text-text-secondary text-center py-4">No appointments for today.</p>}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ReceptionDashboard;