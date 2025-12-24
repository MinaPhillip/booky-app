import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private isAdminSubject = new BehaviorSubject<boolean>(false);
    isAdmin$ = this.isAdminSubject.asObservable();

    private isLoggedInSubject = new BehaviorSubject<boolean>(false);
    isLoggedIn$ = this.isLoggedInSubject.asObservable();

    private readonly ADMIN_EMAIL = 'admin@booky.com';
    private readonly ADMIN_PASS = 'admin123';
    private readonly USER_KEY = 'booky_user';

    constructor() {
        this.checkLogin();
    }

    private checkLogin() {
        const user = localStorage.getItem(this.USER_KEY);
        if (user) {
            this.isLoggedInSubject.next(true);
            const parsedUser = JSON.parse(user);
            if (parsedUser.email === this.ADMIN_EMAIL) {
                this.isAdminSubject.next(true);
            }
        } else {
            this.isLoggedInSubject.next(false);
            this.isAdminSubject.next(false);
        }
    }

    login(email: string, password: string): Observable<boolean> {
        if (email === this.ADMIN_EMAIL && password === this.ADMIN_PASS) {
            localStorage.setItem(this.USER_KEY, JSON.stringify({ email, role: 'admin' }));
            this.isAdminSubject.next(true);
            this.isLoggedInSubject.next(true);
            return of(true);
        }
        localStorage.setItem(this.USER_KEY, JSON.stringify({ email, role: 'user' }));
        this.isAdminSubject.next(false);
        this.isLoggedInSubject.next(true);
        return of(true);
    }

    logout() {
        localStorage.removeItem(this.USER_KEY);
        this.isAdminSubject.next(false);
        this.isLoggedInSubject.next(false);
    }

    isAdmin(): boolean {
        return this.isAdminSubject.value;
    }
}
