
export enum UserRole {
  Reception = 'Reception',
  Doctor = 'Doctor',
  Nurse = 'Nurse',
  LabTechnician = 'Lab Technician',
  Patient = 'Patient',
  Billing = 'Billing',
}

export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other',
}

export enum AppointmentStatus {
  Scheduled = 'Scheduled',
  Arrived = 'Arrived',
  InProgress = 'In Progress',
  Completed = 'Completed',
  Cancelled = 'Cancelled',
}

export enum ServiceRequestStatus {
  Requested = 'Requested',
  SampleCollected = 'Sample Collected',
  Processing = 'Processing',
  Completed = 'Completed',
}

export interface Patient {
  id: string; // MRN
  name: string;
  dob: string;
  gender: Gender;
  contact: string;
  address: string;
  emergencyContact: {
    name: string;
    phone: string;
  };
}

export interface Practitioner {
  id: string;
  name: string;
  specialty: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  practitionerId: string;
  department: string;
  date: string; // ISO string
  reason: string;
  status: AppointmentStatus;
}

export interface Observation {
  id: string;
  appointmentId: string; // Link to the encounter
  patientId: string;
  type: 'Vitals' | 'LabResult';
  code: {
    text: string; // e.g., 'Heart Rate', 'Hemoglobin'
  };
  value: string | number;
  unit?: string;
  issued: string; // ISO string
}

export interface ServiceRequest {
  id: string;
  appointmentId: string;
  patientId: string;
  requesterId: string; // Doctor's ID
  test: {
    code: string; // LOINC
    name: string;
  };
  status: ServiceRequestStatus;
  createdAt: string; // ISO string
  specimenId?: string;
  reportId?: string;
}

export interface Specimen {
  id: string;
  serviceRequestId: string;
  type: string; // e.g., 'Blood', 'Urine'
  collectionDate: string; // ISO string
  collectorId: string; // Nurse's ID
}

export interface DiagnosticReport {
  id: string;
  serviceRequestId: string;
  patientId: string;
  results: Observation[];
  conclusion: string;
  issued: string; // ISO string
}
