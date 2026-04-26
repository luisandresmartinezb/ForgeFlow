import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';

interface PendingUser {
  name: string;
  email: string;
  password: string;
  confirmed: boolean;
}

@Component({
  selector: 'app-login',
  imports: [FormsModule, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  isRegisterMode = false;
  showConfirmation = false;

  name = '';
  email = '';
  password = '';
  error = '';
  message = '';

  constructor(private router: Router) {}

  submit() {
    this.error = '';
    this.message = '';

    if (!this.email.trim() || !this.password.trim()) {
      this.error = 'Completa email y contraseña.';
      return;
    }

    if (this.isRegisterMode) {
      if (!this.name.trim()) {
        this.error = 'Introduce tu nombre.';
        return;
      }

      const user: PendingUser = {
        name: this.name.trim(),
        email: this.email.trim(),
        password: this.password.trim(),
        confirmed: false
      };

      localStorage.setItem('taskforge_pending_user', JSON.stringify(user));
      this.showConfirmation = true;
      this.message = `Te hemos enviado un correo de confirmación a ${user.email}.`;
      return;
    }

    const savedUser = localStorage.getItem('taskforge_registered_user');

    if (!savedUser) {
      this.error = 'No existe una cuenta registrada con ese email.';
      return;
    }

    const user: PendingUser = JSON.parse(savedUser);

    if (user.email !== this.email.trim() || user.password !== this.password.trim()) {
      this.error = 'Email o contraseña incorrectos.';
      return;
    }

    if (!user.confirmed) {
      this.error = 'Debes confirmar tu cuenta antes de entrar.';
      return;
    }

    localStorage.setItem('taskforge_user', JSON.stringify({
      name: user.name,
      email: user.email
    }));

    this.router.navigate(['/dashboard']);
  }

  confirmAccount() {
    const pendingUser = localStorage.getItem('taskforge_pending_user');

    if (!pendingUser) {
      this.error = 'No hay ninguna cuenta pendiente de confirmar.';
      return;
    }

    const user: PendingUser = JSON.parse(pendingUser);
    user.confirmed = true;

    localStorage.setItem('taskforge_registered_user', JSON.stringify(user));
    localStorage.removeItem('taskforge_pending_user');

    this.showConfirmation = false;
    this.isRegisterMode = false;
    this.message = 'Cuenta confirmada correctamente. Ya puedes iniciar sesión.';
    this.name = '';
    this.password = '';
  }

  toggleMode() {
    this.error = '';
    this.message = '';
    this.showConfirmation = false;
    this.isRegisterMode = !this.isRegisterMode;
  }
}
