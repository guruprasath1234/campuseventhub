import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, UserRole, AuthResponse } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly USERS_KEY = 'campuseventhub_users';
    private readonly SESSION_KEY = 'campuseventhub_session';
    private isBrowser: boolean;

    private currentUserSubject: BehaviorSubject<User | null>;
    public currentUser$: Observable<User | null>;

    constructor(
        private router: Router,
        @Inject(PLATFORM_ID) platformId: Object
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
        const user = this.getCurrentUser();
        this.currentUserSubject = new BehaviorSubject<User | null>(user);
        this.currentUser$ = this.currentUserSubject.asObservable();
    }

    // ---------- Registration ----------
    register(
        name: string,
        email: string,
        password: string,
        role: UserRole,
        college: string
    ): AuthResponse {
        const users = this.getUsers();

        if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
            return { success: false, message: 'An account with this email already exists.' };
        }

        const newUser: User = {
            id: this.generateId(),
            name,
            email: email.toLowerCase(),
            password: this.hashPassword(password),
            role,
            college,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        this.saveUsers(users);

        const { password: _, ...safeUser } = newUser;
        return { success: true, message: 'Registration successful!', user: safeUser };
    }

    // ---------- Login ----------
    login(email: string, password: string): AuthResponse {
        const users = this.getUsers();
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (!user) {
            return { success: false, message: 'No account found with this email.' };
        }

        if (user.password !== this.hashPassword(password)) {
            return { success: false, message: 'Incorrect password. Please try again.' };
        }

        this.setSession(user);
        const { password: _, ...safeUser } = user;
        return { success: true, message: 'Login successful!', user: safeUser };
    }

    // ---------- Logout ----------
    logout(): void {
        if (this.isBrowser) {
            localStorage.removeItem(this.SESSION_KEY);
        }
        this.currentUserSubject.next(null);
        this.router.navigate(['/login']);
    }

    // ---------- Session helpers ----------
    getCurrentUser(): User | null {
        if (!this.isBrowser) return null;
        const data = localStorage.getItem(this.SESSION_KEY);
        return data ? JSON.parse(data) as User : null;
    }

    isLoggedIn(): boolean {
        return this.getCurrentUser() !== null;
    }

    getRole(): UserRole | null {
        return this.getCurrentUser()?.role ?? null;
    }

    // ---------- Private helpers ----------
    private getUsers(): User[] {
        if (!this.isBrowser) return [];
        const data = localStorage.getItem(this.USERS_KEY);
        return data ? JSON.parse(data) as User[] : [];
    }

    private saveUsers(users: User[]): void {
        if (this.isBrowser) {
            localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
        }
    }

    private setSession(user: User): void {
        if (this.isBrowser) {
            localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
        }
        this.currentUserSubject.next(user);
    }

    private generateId(): string {
        return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
    }

    /** Simple hash — NOT for production; use bcrypt on a real backend */
    private hashPassword(password: string): string {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const chr = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + chr;
            hash |= 0;
        }
        return 'h_' + Math.abs(hash).toString(16);
    }
}
