import { describe, it, expect } from 'vitest';
import { DEPARTMENTS, PRACTITIONERS, LAB_TESTS, VITAL_SIGNS } from '../constants';

describe('DEPARTMENTS', () => {
  it('contains the expected departments', () => {
    expect(DEPARTMENTS).toContain('General Medicine');
    expect(DEPARTMENTS).toContain('Cardiology');
    expect(DEPARTMENTS).toContain('Neurology');
    expect(DEPARTMENTS).toContain('Orthopedics');
    expect(DEPARTMENTS).toContain('Pediatrics');
    expect(DEPARTMENTS).toContain('Laboratory');
  });

  it('has exactly 6 departments', () => {
    expect(DEPARTMENTS).toHaveLength(6);
  });
});

describe('PRACTITIONERS', () => {
  it('has practitioners with required fields', () => {
    PRACTITIONERS.forEach(p => {
      expect(p).toHaveProperty('id');
      expect(p).toHaveProperty('name');
      expect(p).toHaveProperty('specialty');
      expect(p.id).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.specialty).toBeTruthy();
    });
  });

  it('has exactly 5 practitioners', () => {
    expect(PRACTITIONERS).toHaveLength(5);
  });

  it('each practitioner specialty matches a department', () => {
    PRACTITIONERS.forEach(p => {
      expect(DEPARTMENTS).toContain(p.specialty);
    });
  });

  it('has unique IDs', () => {
    const ids = PRACTITIONERS.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('LAB_TESTS', () => {
  it('has lab tests with code and name', () => {
    LAB_TESTS.forEach(test => {
      expect(test).toHaveProperty('code');
      expect(test).toHaveProperty('name');
      expect(test.code).toBeTruthy();
      expect(test.name).toBeTruthy();
    });
  });

  it('has exactly 6 lab tests', () => {
    expect(LAB_TESTS).toHaveLength(6);
  });

  it('has unique codes', () => {
    const codes = LAB_TESTS.map(t => t.code);
    expect(new Set(codes).size).toBe(codes.length);
  });
});

describe('VITAL_SIGNS', () => {
  it('has vital signs with text and unit', () => {
    VITAL_SIGNS.forEach(sign => {
      expect(sign).toHaveProperty('text');
      expect(sign).toHaveProperty('unit');
      expect(sign.text).toBeTruthy();
      expect(sign.unit).toBeTruthy();
    });
  });

  it('has exactly 5 vital signs', () => {
    expect(VITAL_SIGNS).toHaveLength(5);
  });

  it('includes essential vital signs', () => {
    const texts = VITAL_SIGNS.map(v => v.text);
    expect(texts).toContain('Temperature');
    expect(texts).toContain('Heart Rate');
    expect(texts).toContain('Blood Pressure');
    expect(texts).toContain('SpO2');
  });
});
