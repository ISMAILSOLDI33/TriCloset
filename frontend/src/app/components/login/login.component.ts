import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = ''; password = ''; loading = false;

  constructor(private auth: AuthService, private router: Router, private toast: ToastService) {}

  login() {
    if (!this.email || !this.password) { this.toast.error('Please fill all fields'); return; }
    this.loading = true;
    this.auth.login(this.email, this.password).subscribe({
      next: user => {
        this.auth.saveUser(user);
        this.toast.success(`Welcome back, ${user.firstName}!`);
        this.router.navigate([user.role === 'ADMIN' ? '/admin' : '/catalog']);
      },
      error: () => { this.toast.error('Invalid credentials'); this.loading = false; }
    });
  }
}