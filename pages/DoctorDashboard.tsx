import React, { useState, useCallback } from 'react';
import { useAppContext } from '../context/AppContext';
import { Appointment, Patient, ServiceRequest, DiagnosticReport } from '../types';
import { PRACTITIONERS, LAB_TESTS } from '../constants';
import Card from '../components/common/Card';
import { BeakerIcon } from '../components/icons/Icons';

const DoctorDashboard: React.FC = () => {
    const { patients, appointments, serviceRequests, diagnosticReports, addServiceRequest } = useAppContext();
    const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
    const [isLabOrderModalOpen, setIsLabOrderModalOpen] = useState(false);
    
    const doctorId = PRACTITIONERS[0].id; // Simulate logged-in doctor
    const doctorAppointments = appointments.filter(a => a.practitionerId === doctorId);

    const selectedPatient = patients.find(p => p.id === selectedAppointment?.patientId);
    const patientReports = diagnosticReports.filter(dr => dr.patientId === selectedPatient?.id);

    const handleLabOrderSubmit = useCallback((tests: { code: string; name: string }[]) => {
        if (!selectedAppointment || !selectedPatient) {
            alert('Please select a patient appointment before submitting a lab order.');
            return;
        }
        if (tests.length === 0) {
            alert('Please select at least one test to order.');
            return;
        }
        tests.forEach(test => {
            addServiceRequest({
                appointmentId: selectedAppointment.id,
                patientId: selectedPatient.id,
                requesterId: doctorId,
                test: test,
            });
        });
        setIsLabOrderModalOpen(false);
        alert('Lab order(s) submitted!');
    }, [selectedAppointment, selectedPatient, doctorId, addServiceRequest]);

    const LabOrderModal = ({ patientName, onSubmit, onClose }: { patientName: string, onSubmit: (tests: { code: string; name: string }[]) => void, onClose: () => void }) => {
        const [selectedTests, setSelectedTests] = useState<string[]>([]);
        
        const toggleTest = (code: string) => {
            setSelectedTests(prev => prev.includes(code) ? prev.filter(t => t !== code) : [...prev, code]);
        };

        const handleSubmit = () => {
            const testsToOrder = LAB_TESTS.filter(t => selectedTests.includes(t.code));
            onSubmit(testsToOrder);
        };
        
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-surface rounded-lg shadow-xl p-6 w-full max-w-lg border border-border">
                    <h2 className="text-xl font-bold mb-4 text-text-primary">New Lab Order for {patientName}</h2>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                        {LAB_TESTS.map(test => (
                            <label key={test.code} className="flex items-center space-x-3 p-2 rounded-md hover:bg-slate-700 cursor-pointer text-text-primary">
                                <input type="checkbox" checked={selectedTests.includes(test.code)} onChange={() => toggleTest(test.code)} className="h-4 w-4 text-primary focus:ring-primary-light bg-slate-600 border-slate-500 rounded" />
                                <span>{test.name} ({test.code})</span>
                            </label>
                        ))}
                    </div>
                    <div className="mt-6 flex justify-end space-x-3">
                        <button onClick={onClose} className="px-4 py-2 bg-slate-600 text-slate-200 rounded-md hover:bg-slate-500">Cancel</button>
                        <button onClick={handleSubmit} disabled={selectedTests.length === 0} className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-light disabled:bg-slate-500">Submit Order</button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
                <Card title="Today's Patients">
                    <div className="space-y-2 max-h-[75vh] overflow-y-auto">
                        {doctorAppointments.map(app => (
                            <div key={app.id} onClick={() => setSelectedAppointment(app)} className={`p-3 rounded-lg cursor-pointer ${selectedAppointment?.id === app.id ? 'bg-primary text-white' : 'bg-slate-800/50 hover:bg-slate-700'}`}>
                                <p className="font-semibold">{patients.find(p => p.id === app.patientId)?.name}</p>
                                <p className={`text-sm ${selectedAppointment?.id === app.id ? 'text-sky-200' : 'text-text-secondary'}`}>{new Date(app.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {app.reason}</p>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
            <div className="md:col-span-2">
                {selectedAppointment && selectedPatient ? (
                    <Card title={`Consultation: ${selectedPatient.name}`}>
                        <div className="space-y-4 text-text-secondary">
                            <div>
                                <h4 className="font-semibold text-text-primary">Patient Details</h4>
                                <p>MRN: {selectedPatient.id} | DOB: {selectedPatient.dob} | Gender: {selectedPatient.gender}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-text-primary">Visit Reason</h4>
                                <p>{selectedAppointment.reason}</p>
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold text-text-primary">Consultation Notes</h4>
                                <textarea className="w-full p-2 border rounded-md bg-slate-700 border-slate-600 text-text-primary" rows={4} placeholder="Enter diagnosis, findings, and treatment plan..."></textarea>
                            </div>

                            <button onClick={() => setIsLabOrderModalOpen(true)} className="w-full flex items-center justify-center bg-accent text-white py-2 px-4 rounded-md hover:opacity-90 transition">
                                <BeakerIcon className="w-5 h-5 mr-2" />
                                Create Lab Order
                            </button>

                             <div>
                                <h4 className="font-semibold mt-4 text-text-primary">Past Lab Reports</h4>
                                {patientReports.length > 0 ? (
                                    patientReports.map(report => (
                                        <div key={report.id} className="mt-2 p-3 bg-slate-800/50 rounded-lg border border-border">
                                            <p className="font-bold text-text-primary">{serviceRequests.find(sr => sr.id === report.serviceRequestId)?.test.name}</p>
                                            <p className="text-sm text-text-secondary">Issued: {new Date(report.issued).toLocaleString()}</p>
                                            <ul className="list-disc list-inside mt-2">
                                                {report.results.map(res => (
                                                    <li key={res.id}>{res.code.text}: <strong className="text-text-primary">{res.value} {res.unit}</strong></li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))
                                ) : <p className="text-text-secondary">No reports available.</p>}
                            </div>
                        </div>
                    </Card>
                ) : (
                    <Card>
                        <div className="text-center py-12 text-text-secondary">
                            <p>Select a patient from the list to view details and start a consultation.</p>
                        </div>
                    </Card>
                )}
            </div>
            {isLabOrderModalOpen && selectedPatient && (
                <LabOrderModal patientName={selectedPatient.name} onSubmit={handleLabOrderSubmit} onClose={() => setIsLabOrderModalOpen(false)} />
            )}
        </div>
    );
};

export default DoctorDashboard;