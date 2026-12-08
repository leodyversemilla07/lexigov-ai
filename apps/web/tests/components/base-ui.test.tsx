import { Button } from '@lexigov/ui/components/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuLinkItem, DropdownMenuTrigger } from '@lexigov/ui/components/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@lexigov/ui/components/select';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ButtonLink } from '@/components/ButtonLink';

const workspaceOptions = [
  { value: 'personal', label: 'Personal workspace' },
  { value: 'org_123', label: 'City council workspace' },
];

function WorkspaceSelect({ value, onValueChange }: { value: string; onValueChange: (value: string) => void }) {
  return (
    <Select items={workspaceOptions} value={value} onValueChange={onValueChange}>
      <SelectTrigger aria-label='Workspace'>
        <SelectValue placeholder='Choose a workspace' />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        {workspaceOptions.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

describe('Base UI wrappers', () => {
  it('keeps navigation links distinct from action buttons', () => {
    render(
      <>
        <ButtonLink href='/drafts'>Browse drafts</ButtonLink>
        <Button>Refresh</Button>
      </>,
    );

    expect(screen.getByRole('link', { name: 'Browse drafts' })).toHaveAttribute('href', '/drafts');
    expect(screen.getByRole('button', { name: 'Refresh' })).toHaveAttribute('type', 'button');
  });

  it('shows a select placeholder or label before opening and sends the stored value on selection', async () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<WorkspaceSelect value='' onValueChange={onValueChange} />);
    const trigger = screen.getByRole('combobox', { name: 'Workspace' });
    expect(trigger).toHaveTextContent('Choose a workspace');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    rerender(<WorkspaceSelect value='org_123' onValueChange={onValueChange} />);
    expect(trigger).toHaveTextContent('City council workspace');
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });

    const listbox = await screen.findByRole('listbox');
    expect(within(listbox).getByRole('option', { name: 'City council workspace' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(within(listbox).getByRole('option', { name: 'Personal workspace' }));
    expect(onValueChange).toHaveBeenCalledWith('personal');
  });

  it('opens a menu from its composed button and restores focus on Escape', async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Draft actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLinkItem href='/export'>Export</DropdownMenuLinkItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole('button', { name: 'Draft actions' });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    const link = await screen.findByRole('menuitem', { name: 'Export' });
    expect(link).toHaveAttribute('href', '/export');
    await waitFor(() => expect(link).toHaveFocus());
    fireEvent.keyDown(link, { key: 'Escape' });
    await waitFor(() => expect(trigger).toHaveFocus());
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
