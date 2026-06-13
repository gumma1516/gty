
import React, { createContext, useState, useContext, ReactNode } from 'react';
// FIX: Import ServiceRequestStatus to use enum values for type safety.
import { Patient, Appointment, ServiceRequest, Observation, Specimen, DiagnosticReport, AppointmentStatus, ServiceRequestStatus } from '../types';

interface AppContextType {
  patients: Patient[];
  appointments: Appointment[];
  serviceRequests: ServiceRequest[];
  observations: Observation[];
  specimens: Specimen[];
  diagnosticReports: DiagnosticReport[];
  addPatient: (patient: Omit<Patient, 'id'>) => Patient;
  addAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => Appointment;
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void;
  addVitals: (vitals: Omit<Observation, 'id' | 'type' | 'issued'>[]) => void;
  addServiceRequest: (request: Omit<ServiceRequest, 'id' | 'status' | 'createdAt'>) => ServiceRequest;
  addSpecimen: (specimen: Omit<Specimen, 'id'>) => Specimen;
  addDiagnosticReport: (report: Omit<DiagnosticReport, 'id' | 'issued'>) => DiagnosticReport;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([]);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [specimens, setSpecimens] = useState<Specimen[]>([]);
  const [diagnosticReports, setDiagnosticReports] = useState<DiagnosticReport[]>([]);

  const addPatient = (patientData: Omit<Patient, 'id'>) => {
    const newPatient: Patient = { ...patientData, id: `MRN${Date.now()}` };
    setPatients(prev => [...prev, newPatient]);
    return newPatient;
  };

  const addAppointment = (appointmentData: Omit<Appointment, 'id' | 'status'>) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: `APP${Date.now()}`,
      status: AppointmentStatus.Scheduled,
    };
    setAppointments(prev => [...prev, newAppointment].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
    return newAppointment;
  };

  const updateAppointmentStatus = (appointmentId: string, status: AppointmentStatus) => {
    setAppointments(prev => {
      const exists = prev.some(app => app.id === appointmentId);
      if (!exists) {
        console.warn(`updateAppointmentStatus: appointment "${appointmentId}" not found`);
      }
      return prev.map(app => app.id === appointmentId ? { ...app, status } : app);
    });
  };

  const addVitals = (vitalsData: Omit<Observation, 'id' | 'type' | 'issued'>[]) => {
    const newVitals: Observation[] = vitalsData.map(vital => ({
        ...vital,
        id: `OBS${Date.now()}${Math.random()}`,
        type: 'Vitals',
        issued: new Date().toISOString()
    }));
    setObservations(prev => [...prev, ...newVitals]);
  };

  const addServiceRequest = (requestData: Omit<ServiceRequest, 'id' | 'status' | 'createdAt'>) => {
      const newRequest: ServiceRequest = {
          ...requestData,
          id: `SR${Date.now()}`,
          // FIX: Use enum member for type safety instead of a string literal.
          status: ServiceRequestStatus.Requested,
          createdAt: new Date().toISOString(),
      };
      setServiceRequests(prev => [...prev, newRequest]);
      return newRequest;
  };

  const addSpecimen = (specimenData: Omit<Specimen, 'id'>) => {
    const newSpecimen: Specimen = { ...specimenData, id: `SPC${Date.now()}` };
    setSpecimens(prev => [...prev, newSpecimen]);
    setServiceRequests(prev => {
      const exists = prev.some(sr => sr.id === specimenData.serviceRequestId);
      if (!exists) {
        console.warn(`addSpecimen: service request "${specimenData.serviceRequestId}" not found`);
      }
      return prev.map(sr => sr.id === specimenData.serviceRequestId ? { ...sr, specimenId: newSpecimen.id, status: ServiceRequestStatus.SampleCollected } : sr);
    });
    return newSpecimen;
  };

  const addDiagnosticReport = (reportData: Omit<DiagnosticReport, 'id' | 'issued'>) => {
      const newReport: DiagnosticReport = {
          ...reportData,
          id: `DR${Date.now()}`,
          issued: new Date().toISOString(),
      };
      setDiagnosticReports(prev => [...prev, newReport]);
      setObservations(prev => [...prev, ...reportData.results]);
      setServiceRequests(prev => {
        const exists = prev.some(sr => sr.id === reportData.serviceRequestId);
        if (!exists) {
          console.warn(`addDiagnosticReport: service request "${reportData.serviceRequestId}" not found`);
        }
        return prev.map(sr => sr.id === reportData.serviceRequestId ? { ...sr, reportId: newReport.id, status: ServiceRequestStatus.Completed } : sr);
      });
      return newReport;
  };

  return (
    <AppContext.Provider value={{
      patients,
      appointments,
      serviceRequests,
      observations,
      specimens,
      diagnosticReports,
      addPatient,
      addAppointment,
      updateAppointmentStatus,
      addVitals,
      addServiceRequest,
      addSpecimen,
      addDiagnosticReport
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
