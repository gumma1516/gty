import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Appointment, AppointmentStatus, Observation, Patient } from '../types';
import { VITAL_SIGNS } from '../constants';
import Card from '../components/common/Card';
import QueueListItem from '../components/common/QueueListItem';
import EmptyState from '../components/common/EmptyState';
import { HeartIcon } from '../components/icons/Icons';
import { inputClasses } from '../utils/formStyles';
import { getPatient } from '../utils/lookups';

type Task = Appointment;

const NurseDashboard: React.FC = () => {
  const { patients, appointments, addVitals } = useAppContext();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const vitalsQueue = appointments.filter(a => a.status === AppointmentStatus.Arrived);
  const tasks: Task[] = vitalsQueue;



  const VitalsForm = ({ appointment }: { appointment: Appointment }) => {
    const [vitals, setVitals] = useState<Record<string, string>>({});
    const patient = getPatient(patients, appointment.patientId);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const vitalsData: Omit<Observation, 'id' | 'type' | 'issued'>[] = VITAL_SIGNS.map(sign => ({
            appointmentId: appointment.id,
            patientId: appointment.patientId,
            code: { text: sign.text },
            value: vitals[sign.text] || '',
            unit: sign.unit,
        }));
        addVitals(vitalsData);
        alert(`Vitals for ${patient?.name} submitted!`);
        setSelectedTask(null);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="font-bold text-lg text-text-primary">Record Vitals for {patient?.name}</h3>
            <div className="grid grid-cols-2 gap-4">
                {VITAL_SIGNS.map(sign => (
                    <div key={sign.text}>
                        <label className="block text-sm font-medium text-slate-300">{sign.text} ({sign.unit})</label>
                        <input
                            type="text"
                            value={vitals[sign.text] || ''}
                            onChange={(e) => setVitals(prev => ({ ...prev, [sign.text]: e.target.value }))}
                            className={`mt-1 ${inputClasses} text-text-primary`}
                            required
                        />
                    </div>
                ))}
            </div>
            <button type="submit" className="w-full bg-primary text-white py-2 rounded-md">Save Vitals</button>
        </form>
    );
  };


  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <Card title="Patient Queue">
          <div className="space-y-2 max-h-[75vh] overflow-y-auto">
            {tasks.length > 0 ? tasks.map(task => (
                <QueueListItem
                    key={task.id}
                    isSelected={selectedTask?.id === task.id}
                    onClick={() => setSelectedTask(task)}
                    title={getPatient(patients, task.patientId)?.name || 'Unknown'}
                    subtitle="Needs Vitals Check"
                    icon={<HeartIcon className="w-6 h-6 text-red-500 mt-1"/>}
                />
            )) : <p className="text-text-secondary text-center py-4">No patients in the queue.</p>}
          </div>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card>
            {selectedTask ? (
                <VitalsForm appointment={selectedTask} />
            ) : (
                <EmptyState message="Select a patient from the queue to perform a task." />
            )}
        </Card>
      </div>
    </div>
  );
};

export default NurseDashboard;
