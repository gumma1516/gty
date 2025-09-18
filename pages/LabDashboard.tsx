import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ServiceRequest, ServiceRequestStatus, Patient, Observation } from '../types';
import Card from '../components/common/Card';
import { DocumentReportIcon, BeakerIcon } from '../components/icons/Icons';

const LabDashboard: React.FC = () => {
    const { patients, serviceRequests, addDiagnosticReport, addSpecimen } = useAppContext();
    const [activeTab, setActiveTab] = useState('collection');
    const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);

    const collectionQueue = serviceRequests.filter(sr => sr.status === ServiceRequestStatus.Requested);
    const resultsQueue = serviceRequests.filter(sr => sr.status === ServiceRequestStatus.SampleCollected);

    const getPatient = (patientId: string): Patient | undefined => patients.find(p => p.id === patientId);

    const handleSelectRequest = (request: ServiceRequest) => {
        setSelectedRequest(request);
    };

    const SampleCollection = ({ request }: { request: ServiceRequest }) => {
        const patient = getPatient(request.patientId);
        
        const handleCollect = () => {
            addSpecimen({
                serviceRequestId: request.id,
                type: 'Blood', // Assuming blood for now
                collectionDate: new Date().toISOString(),
                collectorId: 'labtech_john_doe' // Simulated lab tech ID
            });
            alert(`Sample for ${request.test.name} collected from ${patient?.name}.`);
            setSelectedRequest(null);
        };

        return (
            <div className="p-4 space-y-4 text-text-secondary">
                <h3 className="font-bold text-lg text-text-primary">Collect Sample for {patient?.name}</h3>
                <p><strong>Test:</strong> <span className="text-text-primary">{request.test.name}</span></p>
                <p><strong>Order ID:</strong> <span className="text-text-primary">{request.id}</span></p>
                <p className="p-2 bg-yellow-900/60 text-yellow-300 rounded-md text-sm">Please confirm patient identity and print specimen label before collecting.</p>
                <button onClick={handleCollect} className="w-full bg-accent text-white py-2 rounded-md">Confirm Sample Collection</button>
            </div>
        );
      };
    
    const ResultEntryForm = ({ request }: { request: ServiceRequest }) => {
        const [resultValue, setResultValue] = useState('');
        const [conclusion, setConclusion] = useState('');
        const patient = getPatient(request.patientId);

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            const resultObservation: Observation = {
                id: `LAB-OBS-${Date.now()}`,
                appointmentId: request.appointmentId,
                patientId: request.patientId,
                type: 'LabResult',
                code: { text: request.test.name },
                value: resultValue,
                unit: 'mg/dL', // Placeholder unit
                issued: new Date().toISOString()
            };

            addDiagnosticReport({
                serviceRequestId: request.id,
                patientId: request.patientId,
                results: [resultObservation],
                conclusion: conclusion
            });

            alert(`Results for ${patient?.name} submitted.`);
            setSelectedRequest(null);
        };

        return (
            <form onSubmit={handleSubmit} className="p-4 space-y-4 text-text-secondary">
                <h3 className="font-bold text-lg text-text-primary">Enter Results for {patient?.name}</h3>
                <p><strong>Test:</strong> <span className="text-text-primary">{request.test.name} ({request.test.code})</span></p>
                <div>
                    <label className="block text-sm font-medium text-slate-300">Result Value</label>
                    <input
                        type="text"
                        value={resultValue}
                        onChange={(e) => setResultValue(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm text-text-primary"
                        required
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-300">Conclusion / Notes</label>
                    <textarea
                        value={conclusion}
                        onChange={(e) => setConclusion(e.target.value)}
                        rows={3}
                        className="mt-1 block w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm text-text-primary"
                    />
                </div>
                <button type="submit" className="w-full bg-primary text-white py-2 rounded-md">Finalize & Submit Report</button>
            </form>
        );
    };

    const currentQueue = activeTab === 'collection' ? collectionQueue : resultsQueue;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
                <Card>
                    <div className="border-b border-border">
                        <nav className="-mb-px flex space-x-4 px-4" aria-label="Tabs">
                            <button onClick={() => { setActiveTab('collection'); setSelectedRequest(null); }} className={`${activeTab === 'collection' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-slate-300 hover:border-slate-400'} whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm flex items-center`}><BeakerIcon className="w-5 h-5 mr-2" /> Sample Collection</button>
                            <button onClick={() => { setActiveTab('results'); setSelectedRequest(null); }} className={`${activeTab === 'results' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-slate-300 hover:border-slate-400'} whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm flex items-center`}><DocumentReportIcon className="w-5 h-5 mr-2" /> Result Entry</button>
                        </nav>
                    </div>
                    <div className="p-2 space-y-2 max-h-[75vh] overflow-y-auto">
                        {currentQueue.length > 0 ? currentQueue.map(sr => {
                            const patient = getPatient(sr.patientId);
                            return (
                                <div
                                    key={sr.id}
                                    onClick={() => handleSelectRequest(sr)}
                                    className={`p-3 rounded-lg cursor-pointer ${selectedRequest?.id === sr.id ? 'bg-primary text-white' : 'bg-slate-800/50 hover:bg-slate-700'}`}
                                >
                                    <p className="font-semibold text-text-primary">{patient?.name}</p>
                                    <p className={`text-sm ${selectedRequest?.id === sr.id ? 'text-sky-200' : 'text-text-secondary'}`}>{sr.test.name}</p>
                                </div>
                            );
                        }) : <p className="text-text-secondary text-center py-4">No pending work in this queue.</p>}
                    </div>
                </Card>
            </div>
            <div className="md:col-span-2">
                <Card>
                     {selectedRequest ? (
                        activeTab === 'collection' ? <SampleCollection request={selectedRequest} /> : <ResultEntryForm request={selectedRequest} />
                    ) : (
                        <div className="text-center py-12 text-text-secondary h-full flex items-center justify-center">
                            <p>Select a patient from the queue to perform a task.</p>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default LabDashboard;
