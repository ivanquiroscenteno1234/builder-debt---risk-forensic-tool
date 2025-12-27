
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useHistory } from './useHistory';
import { HistoryItem } from '../types';

const localStorageMock = (() => {
  let store: { [key: string]: string } = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    },
    removeItem: (key: string) => {
      delete store[key];
    }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

describe('useHistory', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('should initialize with an empty history', () => {
    const { result } = renderHook(() => useHistory());
    expect(result.current.history).toEqual([]);
  });

  it('should initialize with history from localStorage', () => {
    const mockHistory: HistoryItem[] = [
      { id: '1', builderName: 'Builder A', location: 'Location A', riskLevel: 'Low', overallScore: 80 },
    ];
    localStorage.setItem('forensic_history', JSON.stringify(mockHistory));

    const { result } = renderHook(() => useHistory());
    expect(result.current.history).toEqual(mockHistory);
  });

  it('should update history and localStorage', () => {
    const { result } = renderHook(() => useHistory());
    const newHistoryItem: HistoryItem = {
      id: '1',
      builderName: 'Builder A',
      location: 'Location A',
      riskLevel: 'Low',
      overallScore: 80,
    };

    act(() => {
      result.current.updateHistory(newHistoryItem);
    });

    expect(result.current.history).toEqual([newHistoryItem]);
    expect(JSON.parse(localStorage.getItem('forensic_history')!)).toEqual([newHistoryItem]);
  });

  it('should not allow more than 10 history items', () => {
    const { result } = renderHook(() => useHistory());
    for (let i = 0; i < 15; i++) {
      const newHistoryItem: HistoryItem = {
        id: `${i}`,
        builderName: `Builder ${i}`,
        location: `Location ${i}`,
        riskLevel: 'Low',
        overallScore: 80,
      };
      act(() => {
        result.current.updateHistory(newHistoryItem);
      });
    }

    expect(result.current.history.length).toBe(10);
  });

  it('should handle invalid JSON in localStorage gracefully', () => {
    localStorage.setItem('forensic_history', 'invalid json');
    const { result } = renderHook(() => useHistory());
    expect(result.current.history).toEqual([]);
    expect(console.error).toHaveBeenCalled();
  });
});