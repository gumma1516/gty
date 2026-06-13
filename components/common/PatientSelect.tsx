import React from 'react';
import { Patient } from '../../types';

interface PatientSelectProps {
  patients: Patient[];
  value: string | null;
  onChange: (id: string) => void;
  label?: string;
}

const PatientSelect: React.FC<PatientSelectProps> = ({
  patients,
  value,
  onChange,
  label = 'Select Patient',
}) => (
  <div className="p-4">
    <label htmlFor="patient-select" className="block text-sm font-medium text-slate-300">
      {label}
    </label>
    <select
      id="patient-select"
      className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-slate-700 border-slate-600 text-slate-200 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="" disabled>
        -- Select a patient --
      </option>
      {patients.map((p) => (
        <option key={p.id} value={p.id}>
          {p.name} (MRN: {p.id})
        </option>
      ))}
    </select>
  </div>
);

export default PatientSelect;
