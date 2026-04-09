import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, afterEach } from 'vitest';
import Login from './Login';

vi.mock('../hooks/useLogin', () => ({
    useLogin: () => ({
        mutate: vi.fn(),
        isPending: false,
        error: null,
    }),
}));

afterEach(() => {
    cleanup();
});

describe('Login Validation', () => {
    it('should show error if email is invalid', async () => {
        render(<BrowserRouter><Login /></BrowserRouter>);
        const emailInput = screen.getByPlaceholderText('Enter your email');
        const submitBtn = screen.getByRole('button', { name: /sign in/i });
        const form = submitBtn.closest('form');

        fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
        fireEvent.submit(form!);

        expect(await screen.findByText('Format email tidak valid (contoh: user@mail.com)')).toBeDefined();
    });

    it('should show error if password is empty', async () => {
        render(<BrowserRouter><Login /></BrowserRouter>);
        const emailInput = screen.getByPlaceholderText('Enter your email');
        const submitBtn = screen.getByRole('button', { name: /sign in/i });
        const form = submitBtn.closest('form');

        fireEvent.change(emailInput, { target: { value: 'user@mail.com' } });
        // Keep password empty
        fireEvent.submit(form!);

        expect(await screen.findByText('Password harus diisi')).toBeDefined();
    });
});
