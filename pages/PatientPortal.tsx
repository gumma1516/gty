import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Patient, Appointment, DiagnosticReport, ServiceRequest } from '../types';
import Card from '../components/common/Card';
import PatientSelect from '../components/common/PatientSelect';
import { getPractitionerName } from '../utils/lookups';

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
                <PatientSelect
                    patients={patients}
                    value={selectedPatientId}
                    onChange={setSelectedPatientId}
                    label="Select Your Profile"
                />
            </Card>

            {selectedPatient && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <Card title="Upcoming Appointments">
                            <div className="space-y-4">
                                {patientAppointments.length > 0 ? patientAppointments.map(app => (
                                    <div key={app.id} className="p-4 bg-slate-800/50 rounded-lg border-l-4 border-primary">
                                        <p className="font-bold text-primary">{app.department}</p>
                                        <p className="text-text-primary">With <strong>{getPractitionerName(app.practitionerId)}</strong></p>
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