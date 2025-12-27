
import { describe, it, expect } from 'vitest';
import { getRiskColor, getRiskBg } from './utils';

describe('utils', () => {
  describe('getRiskColor', () => {
    it('should return the correct color for Low risk', () => {
      expect(getRiskColor('Low')).toBe('text-emerald-400');
    });

    it('should return the correct color for Medium risk', () => {
      expect(getRiskColor('Medium')).toBe('text-amber-400');
    });

    it('should return the correct color for High risk', () => {
      expect(getRiskColor('High')).toBe('text-rose-500');
    });

    it('should return the default color for an unknown risk level', () => {
      expect(getRiskColor('Unknown')).toBe('text-slate-500');
    });
  });

  describe('getRiskBg', () => {
    it('should return the correct background color for Low risk', () => {
      expect(getRiskBg('Low')).toBe('bg-emerald-500');
    });

    it('should return the correct background color for Medium risk', () => {
      expect(getRiskBg('Medium')).toBe('bg-amber-500');
    });

    it('should return the correct background color for High risk', () => {
      expect(getRiskBg('High')).toBe('bg-rose-500');
    });

    it('should return the default background color for an unknown risk level', () => {
      expect(getRiskBg('Unknown')).toBe('bg-slate-500');
    });
  });
});