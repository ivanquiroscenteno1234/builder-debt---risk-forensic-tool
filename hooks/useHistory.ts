
import { useState, useEffect } from 'react';
import { HistoryItem } from '../types';

export const useHistory = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('forensic_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("History parse fail", e);
      }
    }
  }, []);

  const updateHistory = (newHistoryItem: HistoryItem) => {
    const filteredHistory = history.filter(h => h.builderName !== newHistoryItem.builderName);
    const updatedHistory = [newHistoryItem, ...filteredHistory].slice(0, 10);
    setHistory(updatedHistory);
    localStorage.setItem('forensic_history', JSON.stringify(updatedHistory));
  };

  return { history, updateHistory };
};