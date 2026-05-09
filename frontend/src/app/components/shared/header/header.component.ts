import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  @ViewChild('logoutDialog') logoutDialog!: ConfirmationDialogComponent;

  get user() { return this.auth.getUser(); }
  get isLoggedIn() { return this.auth.isLoggedIn(); }
  get isAdmin() { return this.auth.isAdmin(); }

  constructor(private auth: AuthService, private router: Router) {}

  confirmLogout() {
    this.logoutDialog.open();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}