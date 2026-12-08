import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Home from '@/app/page';

const { useSession } = vi.hoisted(() => ({ useSession: vi.fn() }));

vi.mock('@/lib/auth-client', () => ({ useSession }));

describe('Home landing page', () => {
  beforeEach(() => {
    useSession.mockReturnValue({ data: null });
  });

  it('lets guests read the sample without an account and presents review notes as advisory', () => {
    render(<Home />);

    const sampleLink = screen.getByRole('link', { name: 'View sample ordinance' });
    const sample = screen.getByRole('region', { name: 'See a draft before you write yours' });
    expect(sampleLink).toHaveAttribute('href', `#${sample.id}`);
    expect(within(sample).getByRole('heading', { name: 'Solid Waste Segregation Ordinance' })).toBeVisible();
    expect(within(sample).getByText(/do not certify compliance or replace legal review/i)).toBeVisible();
    expect(screen.getByRole('link', { name: 'Start drafting' })).toHaveAttribute('href', '/sign-up');
  });

  it('keeps the sample public and routes signed-in users to their dashboard', () => {
    useSession.mockReturnValue({ data: { user: { id: 'user_1' } } });
    render(<Home />);

    const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(navigation).getByRole('link', { name: 'Dashboard' })).toHaveAttribute('href', '/dashboard');
    expect(screen.queryByRole('link', { name: 'Start drafting' })).not.toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Go to dashboard' })).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'View sample ordinance' })).toBeVisible();
  });
});
