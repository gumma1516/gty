import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Patient, Appointment, DiagnosticReport, ServiceRequest } from '../types';
import { PRACTITIONERS } from '../constants';
import Card from '../components/common/Card';

const PatientPortal: React.FC = () => {
    const { patients, appointments, diagnosticReports, serviceRequests } = useAppContext();
    const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

    const selectedPatient = patients.find(p => p.id === selectedPatientId);
    const patientAppointments = appointments.filter(a => a.patientId === selectedPatientId);
    const patientReports = diagnosticReports.filter(dr => dr.patientId === selectedPatientId);

    const getTestName = (serviceRequestId: string): string => {
        return serviceRequests.find(sr => sr.id === serviceRequestId)?.test.name || 'Unknown Test';
    }

    if (!patients.length) {
        return (
             <Card title="Patient Portal">
                <p className="text-center text-text-secondary py-8">No patients registered in the system. Please use the Reception dashboard to register a patient first.</p>
             </Card>
        )
    }

    return (
        <div>
            <Card className="mb-6">
                <div className="p-4">
                    <label htmlFor="patient-select" className="block text-sm font-medium text-slate-300">Select Your Profile</label>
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

            {selectedPatient && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <Card title="Upcoming Appointments">
                            <div className="space-y-4">
                                {patientAppointments.length > 0 ? patientAppointments.map(app => (
                                    <div key={app.id} className="p-4 bg-slate-800/50 rounded-lg border-l-4 border-primary">
                                        <p className="font-bold text-primary">{app.department}</p>
                                        <p className="text-text-primary">With <strong>{PRACTITIONERS.find(p => p.id === app.practitionerId)?.name}</strong></p>
                                        <p className="text-sm text-text-secondary">{new Date(app.date).toLocaleString()}</p>
                                        <p className="text-text-secondary">Reason: {app.reason}</p>
                                        <p className="mt-2"><span className="px-2 py-1 text-xs font-semibold text-blue-300 bg-blue-900/70 rounded-full">{app.status}</span></p>
                                    </div>
                                )) : <p className="text-text-secondary">No upcoming appointments.</p>}
                            </div>
                        </Card>
                    </div>
                     <div>
                        <Card title="My Lab Reports">
                             <div className="space-y-4">
                                {patientReports.length > 0 ? patientReports.map(report => (
                                    <div key={report.id} className="p-4 bg-green-900/20 rounded-lg border border-green-800">
                                        <p className="font-bold text-accent">{getTestName(report.serviceRequestId)}</p>
                                        <p className="text-sm text-text-secondary">Report Date: {new Date(report.issued).toLocaleDateString()}</p>
                                        <ul className="mt-2 space-y-1 text-text-primary">
                                            {report.results.map(res => (
                                                <li key={res.id} className="flex justify-between">
                                                    <span>{res.code.text}:</span>
                                                    <strong className="font-mono">{res.value} {res.unit}</strong>
                                                </li>
                                            ))}
                                        </ul>
                                        {report.conclusion && <p className="mt-2 text-sm italic text-text-secondary">Note: {report.conclusion}</p>}
                                    </div>
                                )) : <p className="text-text-secondary">No lab reports available.</p>}
                            </div>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PatientPortal;