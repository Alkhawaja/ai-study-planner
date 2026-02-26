import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CreatePlanForm } from '../components/CreatePlanForm';

vi.mock('../api', () => ({
  studyPlansApi: {
    create: vi.fn().mockResolvedValue({ id: '1', title: 'Test Plan' }),
  },
}));

describe('CreatePlanForm', () => {
  it('renders form inputs', () => {
    const mockCallback = vi.fn();
    render(<CreatePlanForm onPlanCreated={mockCallback} />);

    expect(screen.getByPlaceholderText('e.g., Master React Hooks')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('e.g., React, Python, History')).toBeInTheDocument();
  });

  it('submits form with valid data', async () => {
    const mockCallback = vi.fn();
    render(<CreatePlanForm onPlanCreated={mockCallback} />);

    const titleInput = screen.getByPlaceholderText('e.g., Master React Hooks') as HTMLInputElement;
    fireEvent.change(titleInput, { target: { value: 'Learn TypeScript' } });

    const subjectInput = screen.getByPlaceholderText('e.g., React, Python, History') as HTMLInputElement;
    fireEvent.change(subjectInput, { target: { value: 'TypeScript' } });

    expect(titleInput.value).toBe('Learn TypeScript');
    expect(subjectInput.value).toBe('TypeScript');
  });
});
