import { describe, it, expect, beforeEach } from 'vitest';
import { isAuthenticated, setLoginSession, getUserName, removeToken } from './auth';

describe('Auth Utils', () => {
    // Mock localStorage sebelum setiap test
    beforeEach(() => {
        localStorage.clear();
    });

    it('should set login session', () => {
        setLoginSession('John');
        expect(localStorage.getItem('isLoggedIn')).toBe('true');
        expect(localStorage.getItem('userName')).toBe('John');
    });

    it('should authenticate user if logged in', () => {
        localStorage.setItem('isLoggedIn', 'true');
        expect(isAuthenticated()).toBe(true);
    });

    it('should not authenticate user if not logged in', () => {
        expect(isAuthenticated()).toBe(false);
    });

    it('should get correct username', () => {
        localStorage.setItem('userName', 'Jane');
        expect(getUserName()).toBe('Jane');
    });

    it('should remove token on logout', () => {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', 'Doe');

        removeToken();

        expect(localStorage.getItem('isLoggedIn')).toBeNull();
        expect(localStorage.getItem('userName')).toBeNull();
    });
});
