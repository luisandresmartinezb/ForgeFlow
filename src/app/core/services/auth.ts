import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private key = 'taskforge_user';

  constructor(private router: Router) {}

  login(email: string, password: string) {
    if (!email.trim() || !password.trim()) return false;

    localStorage.setItem(this.key, JSON.stringify({ email }));
    this.router.navigate(['/dashboard']);
    return true;
  }

  logout() {
    localStorage.removeItem(this.key);
    this.router.navigate(['/login']);
  }

  isLoggedIn() {
    return !!localStorage.getItem(this.key);
  }

  getUser() {
    const user = localStorage.getItem(this.key);
    return user ? JSON.parse(user) : null;
  }
}
