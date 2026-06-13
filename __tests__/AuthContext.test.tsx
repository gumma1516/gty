import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

function wrapper({ children }: { children: React.ReactNode }) {
  return (
    <MemoryRouter>
      <AuthProvider>{children}</AuthProvider>
    </MemoryRouter>
  );
}

describe('AuthContext', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  describe('initial state', () => {
    it('starts unauthenticated with no role', () => {
      const { result } = renderHook(() => useAuth(), { wrapper });
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.currentUserRole).toBeNull();
    });
  });

  describe('useAuth outside provider', () => {
    it('throws when used outside AuthProvider', () => {
      expect(() => {
        renderHook(() => useAuth());
      }).toThrow('useAuth must be used within an AuthProvider');
    });
  });

  describe('login', () => {
    it('authenticates with valid credentials (ggg/fff)', () => {
      const { result } = renderHook(() => useAuth(), { wrapper });

      act(() => {
        const success = result.current.login(UserRole.Doctor, 'ggg', 'fff');
        expect(success).toBe(true);
      });

      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.currentUserRole).toBe(UserRole.Doctor);
    });

    it('rejects invalid credentials', () => {
      const { result } = renderHook(() => useAuth(), { wrapper });

      act(() => {
        const success = result.current.login(UserRole.Doctor, 'wrong', 'wrong');
        expect(success).toBe(false);
      });

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.currentUserRole).toBeNull();
    });

    it('navigates to the correct path for each role after login', () => {
      const rolePaths: [UserRole, string][] = [
        [UserRole.Reception, '/reception'],
        [UserRole.Doctor, '/doctor'],
        [UserRole.Nurse, '/nurse'],
        [UserRole.LabTechnician, '/lab'],
        [UserRole.Patient, '/patient-portal'],
        [UserRole.Billing, '/billing'],
      ];

      rolePaths.forEach(([role, expectedPath]) => {
        mockNavigate.mockClear();
        const { result } = renderHook(() => useAuth(), { wrapper });

        act(() => {
          result.current.login(role, 'ggg', 'fff');
        });

        expect(mockNavigate).toHaveBeenCalledWith(expectedPath);
      });
    });
  });

  describe('logout', () => {
    it('clears authentication state and navigates to home', () => {
      const { result } = renderHook(() => useAuth(), { wrapper });

      act(() => {
        result.current.login(UserRole.Nurse, 'ggg', 'fff');
      });

      expect(result.current.isAuthenticated).toBe(true);

      act(() => {
        result.current.logout();
      });

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.currentUserRole).toBeNull();
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });
  });
});
