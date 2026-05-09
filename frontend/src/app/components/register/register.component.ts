import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({ selector: 'app-register', templateUrl: './register.component.html' })
export class RegisterComponent {
  form = { firstName: '', lastName: '', email: '', password: '' };
  loading = false;

  constructor(private auth: AuthService, private router: Router, private toast: ToastService) {}

  register() {
    if (!this.form.firstName || !this.form.lastName || !this.form.email || !this.form.password) {
      this.toast.error('All fields are required'); return;
    }
    if (this.form.password.length < 4) { this.toast.error('Password min 4 characters'); return; }
    this.loading = true;
    this.auth.register(this.form).subscribe({
      next: () => { this.toast.success('Account created! Please login.'); this.router.navigate(['/login']); },
      error: (e) => { this.toast.error(e.error?.message || 'Email already exists'); this.loading = false; }
    });
  }
}