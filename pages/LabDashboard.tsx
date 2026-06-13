import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ServiceRequest, ServiceRequestStatus, Patient, Observation } from '../types';
import Card from '../components/common/Card';
import TabNav from '../components/common/TabNav';
import QueueListItem from '../components/common/QueueListItem';
import EmptyState from '../components/common/EmptyState';
import { DocumentReportIcon, BeakerIcon } from '../components/icons/Icons';
import { inputClasses } from '../utils/formStyles';
import { getPatient } from '../utils/lookups';

const LabDashboard: React.FC = () => {
    const { patients, serviceRequests, addDiagnosticReport, addSpecimen } = useAppContext();
    const [activeTab, setActiveTab] = useState('collection');
    const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);

    const collectionQueue = serviceRequests.filter(sr => sr.status === ServiceRequestStatus.Requested);
    const resultsQueue = serviceRequests.filter(sr => sr.status === ServiceRequestStatus.SampleCollected);



    const handleSelectRequest = (request: ServiceRequest) => {
        setSelectedRequest(request);
    };

    const SampleCollection = ({ request }: { request: ServiceRequest }) => {
        const patient = getPatient(patients, request.patientId);
        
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
        const patient = getPatient(patients, request.patientId);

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
                        className={`mt-1 ${inputClasses} text-text-primary`}
                        required
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-300">Conclusion / Notes</label>
                    <textarea
                        value={conclusion}
                        onChange={(e) => setConclusion(e.target.value)}
                        rows={3}
                        className={`mt-1 ${inputClasses} text-text-primary`}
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
                    <TabNav
                        tabs={[
                            { key: 'collection', label: 'Sample Collection', icon: <BeakerIcon className="w-5 h-5 mr-2" /> },
                            { key: 'results', label: 'Result Entry', icon: <DocumentReportIcon className="w-5 h-5 mr-2" /> },
                        ]}
                        activeTab={activeTab}
                        onTabChange={(key) => { setActiveTab(key); setSelectedRequest(null); }}
                    />
                    <div className="p-2 space-y-2 max-h-[75vh] overflow-y-auto">
                        {currentQueue.length > 0 ? currentQueue.map(sr => (
                            <QueueListItem
                                key={sr.id}
                                isSelected={selectedRequest?.id === sr.id}
                                onClick={() => handleSelectRequest(sr)}
                                title={getPatient(patients, sr.patientId)?.name || 'Unknown'}
                                subtitle={sr.test.name}
                            />
                        )) : <p className="text-text-secondary text-center py-4">No pending work in this queue.</p>}
                    </div>
                </Card>
            </div>
            <div className="md:col-span-2">
                <Card>
                     {selectedRequest ? (
                        activeTab === 'collection' ? <SampleCollection request={selectedRequest} /> : <ResultEntryForm request={selectedRequest} />
                    ) : (
                        <EmptyState message="Select a patient from the queue to perform a task." />
                    )}
                </Card>
            </div>
        </div>
    );
};

export default LabDashboard;
