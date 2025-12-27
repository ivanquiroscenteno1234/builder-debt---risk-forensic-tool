
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Sidebar from './Sidebar';
import { HistoryItem } from '../types';

const mockHistory: HistoryItem[] = [
  { id: '1', builderName: 'Builder A', location: 'Location A', riskLevel: 'Low', overallScore: 80 },
  { id: '2', builderName: 'Builder B', location: 'Location B', riskLevel: 'High', overallScore: 40 },
];

describe('Sidebar', () => {
  it('should render the header and forensic tip', () => {
    render(<Sidebar history={[]} onHistoryItemClick={() => {}} />);
    expect(screen.getByText('ForensicRisk')).toBeInTheDocument();
    expect(screen.getByText('Forensic Tip')).toBeInTheDocument();
  });

  it('should display "Scan index empty" when history is empty', () => {
    render(<Sidebar history={[]} onHistoryItemClick={() => {}} />);
    expect(screen.getByText('Scan index empty')).toBeInTheDocument();
  });

  it('should render history items when history is not empty', () => {
    render(<Sidebar history={mockHistory} onHistoryItemClick={() => {}} />);
    expect(screen.getByText('Builder A')).toBeInTheDocument();
    expect(screen.getByText('Builder B')).toBeInTheDocument();
  });

  it('should call onHistoryItemClick with the correct arguments when a history item is clicked', () => {
    const onHistoryItemClick = vi.fn();
    render(<Sidebar history={mockHistory} onHistoryItemClick={onHistoryItemClick} />);
    
    fireEvent.click(screen.getByText('Builder A'));
    expect(onHistoryItemClick).toHaveBeenCalledWith('Builder A', 'Location A');
  });
});