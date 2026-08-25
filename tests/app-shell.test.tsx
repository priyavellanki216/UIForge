import { fireEvent, render, screen } from '@testing-library/react';
import { AppShell } from '@/components/app-shell';
import { uiStore } from '@/stores/ui-store';

describe('UIForge playground', () => {
  beforeEach(() => {
    uiStore.resetConfig();
    uiStore.selectComponent('Button');
    uiStore.setViewport('desktop');
    uiStore.theme = 'light';
  });

  it('updates the live button preview from typed controls', () => {
    render(<AppShell />);

    expect(screen.getByRole('button', { name: /publish update/i })).toBeEnabled();
    fireEvent.click(screen.getByRole('button', { name: /loading/i }));

    expect(screen.getByRole('button', { name: /saving changes/i })).toBeDisabled();
  });

  it('switches component selection and preserves accessible labels', () => {
    render(<AppShell />);

    fireEvent.click(screen.getByRole('button', { name: /input/i }));

    expect(screen.getByRole('textbox', { name: /project name/i })).toHaveValue('Design systems, made visible.');
    fireEvent.change(screen.getByRole('textbox', { name: /project name/i }), { target: { value: 'New workspace' } });
    expect(screen.getByRole('textbox', { name: /project name/i })).toHaveValue('New workspace');
  });

  it('changes the responsive preview viewport', () => {
    render(<AppShell />);

    fireEvent.click(screen.getByRole('button', { name: /mobile/i }));

    expect(screen.getByText(/mobile \/ responsive/i)).toBeInTheDocument();
  });
});
