import { describe, it, expect } from 'vitest';
import {
  UserRole,
  Gender,
  AppointmentStatus,
  ServiceRequestStatus,
} from '../types';

describe('UserRole enum', () => {
  it('has the expected roles', () => {
    expect(UserRole.Reception).toBe('Reception');
    expect(UserRole.Doctor).toBe('Doctor');
    expect(UserRole.Nurse).toBe('Nurse');
    expect(UserRole.LabTechnician).toBe('Lab Technician');
    expect(UserRole.Patient).toBe('Patient');
    expect(UserRole.Billing).toBe('Billing');
  });

  it('has exactly 6 members', () => {
    const values = Object.values(UserRole);
    expect(values).toHaveLength(6);
  });
});

describe('Gender enum', () => {
  it('has the expected values', () => {
    expect(Gender.Male).toBe('Male');
    expect(Gender.Female).toBe('Female');
    expect(Gender.Other).toBe('Other');
  });

  it('has exactly 3 members', () => {
    expect(Object.values(Gender)).toHaveLength(3);
  });
});

describe('AppointmentStatus enum', () => {
  it('has the expected statuses', () => {
    expect(AppointmentStatus.Scheduled).toBe('Scheduled');
    expect(AppointmentStatus.Arrived).toBe('Arrived');
    expect(AppointmentStatus.InProgress).toBe('In Progress');
    expect(AppointmentStatus.Completed).toBe('Completed');
    expect(AppointmentStatus.Cancelled).toBe('Cancelled');
  });

  it('has exactly 5 members', () => {
    expect(Object.values(AppointmentStatus)).toHaveLength(5);
  });
});

describe('ServiceRequestStatus enum', () => {
  it('has the expected statuses', () => {
    expect(ServiceRequestStatus.Requested).toBe('Requested');
    expect(ServiceRequestStatus.SampleCollected).toBe('Sample Collected');
    expect(ServiceRequestStatus.Processing).toBe('Processing');
    expect(ServiceRequestStatus.Completed).toBe('Completed');
  });

  it('has exactly 4 members', () => {
    expect(Object.values(ServiceRequestStatus)).toHaveLength(4);
  });
});
