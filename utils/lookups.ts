import { Patient } from '../types';
import { PRACTITIONERS } from '../constants';

export const getPatientName = (patients: Patient[], id: string): string =>
  patients.find((p) => p.id === id)?.name || 'Unknown';

export const getPatient = (patients: Patient[], id: string): Patient | undefined =>
  patients.find((p) => p.id === id);

export const getPractitionerName = (id: string): string =>
  PRACTITIONERS.find((p) => p.id === id)?.name || 'Unknown';
