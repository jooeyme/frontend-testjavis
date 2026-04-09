import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, afterEach } from 'vitest';
import Register from './Register';

vi.mock('../hooks/useRegister', () => ({
    useRegister: () => ({
        mutate: vi.fn(),
        isPending: false,
        error: null,
    }),
}));

afterEach(() => {
    cleanup();
});

describe('Register Validation', () => {
    it('should show errors for invalid inputs', () => {
        render(<BrowserRouter><Register /></BrowserRouter>);
        const nameInput = screen.getByPlaceholderText('Enter your full name');
        const emailInput = screen.getByPlaceholderText('Enter your email');
        const passwordInput = screen.getByPlaceholderText('Create a password');
        const confirmPasswordInput = screen.getByPlaceholderText('Confirm your password');
        const submitBtn = screen.getByRole('button', { name: /register/i });
        const form = submitBtn.closest('form');

        fireEvent.change(nameInput, { target: { value: 'ab' } });
        fireEvent.change(emailInput, { target: { value: 'invalid' } });
        fireEvent.change(passwordInput, { target: { value: 'pass' } });
        fireEvent.change(confirmPasswordInput, { target: { value: 'word' } });

        fireEvent.submit(form!);

        expect(screen.getByText('Nama minimal 3 karakter')).toBeDefined();
        expect(screen.getByText('Format email tidak valid (contoh: user@mail.com)')).toBeDefined();
        expect(screen.getByText('Password minimal 6 karakter')).toBeDefined();
        expect(screen.getByText('Password tidak cocok')).toBeDefined();
    });
});
