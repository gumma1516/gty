
import { Practitioner } from './types';

export const DEPARTMENTS = [
  'General Medicine',
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Laboratory',
];

export const PRACTITIONERS: Practitioner[] = [
  { id: 'dr_adams', name: 'Dr. Adams', specialty: 'General Medicine' },
  { id: 'dr_baker', name: 'Dr. Baker', specialty: 'Cardiology' },
  { id: 'dr_clark', name: 'Dr. Clark', specialty: 'Neurology' },
  { id: 'dr_davis', name: 'Dr. Davis', specialty: 'Orthopedics' },
  { id: 'dr_evans', name: 'Dr. Evans', specialty: 'Pediatrics' },
];

export const LAB_TESTS = [
  { code: '58410-2', name: 'Complete Blood Count (CBC)' },
  { code: '2345-7', name: 'Glucose Level' },
  { code: '1751-7', name: 'Albumin Level' },
  { code: '1975-2', name: 'Bilirubin Level' },
  { code: '2093-3', name: 'Cholesterol' },
  { code: '4548-4', name: 'Hemoglobin A1c' },
];

export const VITAL_SIGNS = [
    { text: 'Temperature', unit: '°C' },
    { text: 'Heart Rate', unit: 'bpm' },
    { text: 'Blood Pressure', unit: 'mmHg' },
    { text: 'Respiratory Rate', unit: 'breaths/min' },
    { text: 'SpO2', unit: '%' },
];
