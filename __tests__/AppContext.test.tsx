import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { AppProvider, useAppContext } from '../context/AppContext';
import { Gender, AppointmentStatus, ServiceRequestStatus } from '../types';

function wrapper({ children }: { children: React.ReactNode }) {
  return <AppProvider>{children}</AppProvider>;
}

describe('AppContext', () => {
  let fakeTime = 1000000;
  beforeEach(() => {
    vi.spyOn(Date, 'now').mockImplementation(() => fakeTime++);
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('initial state', () => {
    it('starts with empty arrays for all collections', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });
      expect(result.current.patients).toEqual([]);
      expect(result.current.appointments).toEqual([]);
      expect(result.current.serviceRequests).toEqual([]);
      expect(result.current.observations).toEqual([]);
      expect(result.current.specimens).toEqual([]);
      expect(result.current.diagnosticReports).toEqual([]);
    });
  });

  describe('useAppContext outside provider', () => {
    it('throws when used outside AppProvider', () => {
      expect(() => {
        renderHook(() => useAppContext());
      }).toThrow('useAppContext must be used within an AppProvider');
    });
  });

  describe('addPatient', () => {
    it('adds a patient with a generated MRN id', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });
      let patient: ReturnType<typeof result.current.addPatient>;

      act(() => {
        patient = result.current.addPatient({
          name: 'John Doe',
          dob: '1990-01-15',
          gender: Gender.Male,
          contact: '555-0100',
          address: '123 Main St',
          emergencyContact: { name: 'Jane Doe', phone: '555-0101' },
        });
      });

      expect(result.current.patients).toHaveLength(1);
      expect(result.current.patients[0].name).toBe('John Doe');
      expect(result.current.patients[0].id).toMatch(/^MRN/);
      expect(result.current.patients[0].gender).toBe(Gender.Male);
    });

    it('adds multiple patients', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.addPatient({
          name: 'Patient A',
          dob: '1985-06-01',
          gender: Gender.Female,
          contact: '555-0200',
          address: '456 Oak Ave',
          emergencyContact: { name: 'EC A', phone: '555-0201' },
        });
        result.current.addPatient({
          name: 'Patient B',
          dob: '2000-12-25',
          gender: Gender.Other,
          contact: '555-0300',
          address: '789 Pine Rd',
          emergencyContact: { name: 'EC B', phone: '555-0301' },
        });
      });

      expect(result.current.patients).toHaveLength(2);
      expect(result.current.patients[0].name).toBe('Patient A');
      expect(result.current.patients[1].name).toBe('Patient B');
    });
  });

  describe('addAppointment', () => {
    it('creates an appointment with Scheduled status', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.addAppointment({
          patientId: 'MRN123',
          practitionerId: 'dr_adams',
          department: 'General Medicine',
          date: '2026-06-15T10:00:00.000Z',
          reason: 'Checkup',
        });
      });

      expect(result.current.appointments).toHaveLength(1);
      expect(result.current.appointments[0].status).toBe(AppointmentStatus.Scheduled);
      expect(result.current.appointments[0].id).toMatch(/^APP/);
      expect(result.current.appointments[0].reason).toBe('Checkup');
    });

    it('sorts appointments by date', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.addAppointment({
          patientId: 'MRN1',
          practitionerId: 'dr_adams',
          department: 'General Medicine',
          date: '2026-06-20T10:00:00.000Z',
          reason: 'Later visit',
        });
        result.current.addAppointment({
          patientId: 'MRN2',
          practitionerId: 'dr_baker',
          department: 'Cardiology',
          date: '2026-06-10T10:00:00.000Z',
          reason: 'Earlier visit',
        });
      });

      expect(result.current.appointments[0].reason).toBe('Earlier visit');
      expect(result.current.appointments[1].reason).toBe('Later visit');
    });
  });

  describe('updateAppointmentStatus', () => {
    it('updates the status of an existing appointment', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });
      let appointmentId: string;

      act(() => {
        const app = result.current.addAppointment({
          patientId: 'MRN123',
          practitionerId: 'dr_adams',
          department: 'General Medicine',
          date: '2026-06-15T10:00:00.000Z',
          reason: 'Checkup',
        });
        appointmentId = app.id;
      });

      expect(result.current.appointments[0].status).toBe(AppointmentStatus.Scheduled);

      act(() => {
        result.current.updateAppointmentStatus(appointmentId!, AppointmentStatus.Arrived);
      });

      expect(result.current.appointments[0].status).toBe(AppointmentStatus.Arrived);
    });

    it('does not affect other appointments', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });
      let firstId: string;
      let secondId: string;

      act(() => {
        const first = result.current.addAppointment({
          patientId: 'MRN1',
          practitionerId: 'dr_adams',
          department: 'General Medicine',
          date: '2026-06-15T10:00:00.000Z',
          reason: 'First',
        });
        firstId = first.id;
      });

      act(() => {
        const second = result.current.addAppointment({
          patientId: 'MRN2',
          practitionerId: 'dr_baker',
          department: 'Cardiology',
          date: '2026-06-16T10:00:00.000Z',
          reason: 'Second',
        });
        secondId = second.id;
      });

      act(() => {
        result.current.updateAppointmentStatus(firstId!, AppointmentStatus.Completed);
      });

      expect(result.current.appointments.find(a => a.id === firstId)?.status).toBe(AppointmentStatus.Completed);
      expect(result.current.appointments.find(a => a.id === secondId)?.status).toBe(AppointmentStatus.Scheduled);
    });
  });

  describe('addVitals', () => {
    it('adds vitals observations with auto-generated fields', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.addVitals([
          {
            appointmentId: 'APP1',
            patientId: 'MRN1',
            code: { text: 'Heart Rate' },
            value: 72,
            unit: 'bpm',
          },
          {
            appointmentId: 'APP1',
            patientId: 'MRN1',
            code: { text: 'Temperature' },
            value: 37.0,
            unit: '°C',
          },
        ]);
      });

      expect(result.current.observations).toHaveLength(2);
      expect(result.current.observations[0].type).toBe('Vitals');
      expect(result.current.observations[0].id).toMatch(/^OBS/);
      expect(result.current.observations[0].issued).toBeTruthy();
      expect(result.current.observations[1].code.text).toBe('Temperature');
    });
  });

  describe('addServiceRequest', () => {
    it('creates a service request with Requested status', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });

      act(() => {
        result.current.addServiceRequest({
          appointmentId: 'APP1',
          patientId: 'MRN1',
          requesterId: 'dr_adams',
          test: { code: '58410-2', name: 'Complete Blood Count (CBC)' },
        });
      });

      expect(result.current.serviceRequests).toHaveLength(1);
      expect(result.current.serviceRequests[0].status).toBe(ServiceRequestStatus.Requested);
      expect(result.current.serviceRequests[0].id).toMatch(/^SR/);
      expect(result.current.serviceRequests[0].createdAt).toBeTruthy();
    });
  });

  describe('addSpecimen', () => {
    it('creates a specimen and updates the linked service request status', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });
      let srId: string;

      act(() => {
        const sr = result.current.addServiceRequest({
          appointmentId: 'APP1',
          patientId: 'MRN1',
          requesterId: 'dr_adams',
          test: { code: '58410-2', name: 'CBC' },
        });
        srId = sr.id;
      });

      act(() => {
        result.current.addSpecimen({
          serviceRequestId: srId!,
          type: 'Blood',
          collectionDate: '2026-06-15T12:00:00.000Z',
          collectorId: 'nurse_01',
        });
      });

      expect(result.current.specimens).toHaveLength(1);
      expect(result.current.specimens[0].id).toMatch(/^SPC/);
      expect(result.current.specimens[0].type).toBe('Blood');

      const updatedSr = result.current.serviceRequests.find(sr => sr.id === srId);
      expect(updatedSr?.status).toBe(ServiceRequestStatus.SampleCollected);
      expect(updatedSr?.specimenId).toBe(result.current.specimens[0].id);
    });
  });

  describe('addDiagnosticReport', () => {
    it('creates a report, adds observations, and marks service request as Completed', () => {
      const { result } = renderHook(() => useAppContext(), { wrapper });
      let srId: string;

      act(() => {
        const sr = result.current.addServiceRequest({
          appointmentId: 'APP1',
          patientId: 'MRN1',
          requesterId: 'dr_adams',
          test: { code: '2345-7', name: 'Glucose Level' },
        });
        srId = sr.id;
      });

      const resultObservation = {
        id: 'LAB-OBS-1',
        appointmentId: 'APP1',
        patientId: 'MRN1',
        type: 'LabResult' as const,
        code: { text: 'Glucose Level' },
        value: 95,
        unit: 'mg/dL',
        issued: new Date().toISOString(),
      };

      act(() => {
        result.current.addDiagnosticReport({
          serviceRequestId: srId!,
          patientId: 'MRN1',
          results: [resultObservation],
          conclusion: 'Normal glucose levels',
        });
      });

      expect(result.current.diagnosticReports).toHaveLength(1);
      expect(result.current.diagnosticReports[0].id).toMatch(/^DR/);
      expect(result.current.diagnosticReports[0].conclusion).toBe('Normal glucose levels');
      expect(result.current.diagnosticReports[0].issued).toBeTruthy();

      // Observations should include the lab result
      expect(result.current.observations).toHaveLength(1);
      expect(result.current.observations[0].code.text).toBe('Glucose Level');

      // Service request should be marked Completed
      const updatedSr = result.current.serviceRequests.find(sr => sr.id === srId);
      expect(updatedSr?.status).toBe(ServiceRequestStatus.Completed);
      expect(updatedSr?.reportId).toBe(result.current.diagnosticReports[0].id);
    });
  });
});
