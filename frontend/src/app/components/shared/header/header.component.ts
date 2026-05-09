import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-header',
  template: `
    <nav class="sidebar">
      <div class="sidebar-header">
        <h2>🛍️ E-Store</h2>
        <div style="font-size:12px; color:rgba(255,255,255,0.6); margin-top:4px;" *ngIf="user">
          {{ user.firstName }} · {{ user.role }}
        </div>
      </div>
      <div class="sidebar-nav">
        <a class="sidebar-item" routerLink="/catalog" routerLinkActive="active">
          <span class="material-symbols-outlined">shopping_bag</span> Catalog
        </a>
        <ng-container *ngIf="isLoggedIn && !isAdmin">
          <a class="sidebar-item" routerLink="/cart" routerLinkActive="active">
            <span class="material-symbols-outlined">shopping_cart</span> Cart
          </a>
          <a class="sidebar-item" routerLink="/orders" routerLinkActive="active">
            <span class="material-symbols-outlined">receipt_long</span> My Orders
          </a>
        </ng-container>
        <ng-container *ngIf="isAdmin">
          <a class="sidebar-item" routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">
            <span class="material-symbols-outlined">dashboard</span> Dashboard
          </a>
          <a class="sidebar-item" routerLink="/admin/products" routerLinkActive="active">
            <span class="material-symbols-outlined">inventory_2</span> Products
          </a>
          <a class="sidebar-item" routerLink="/admin/orders" routerLinkActive="active">
            <span class="material-symbols-outlined">receipt_long</span> Orders
          </a>
          <a class="sidebar-item" routerLink="/cart" routerLinkActive="active">
            <span class="material-symbols-outlined">shopping_cart</span> Cart
          </a>
        </ng-container>
        <ng-container *ngIf="!isLoggedIn">
          <a class="sidebar-item" routerLink="/login" routerLinkActive="active">
            <span class="material-symbols-outlined">login</span> Login
          </a>
          <a class="sidebar-item" routerLink="/register" routerLinkActive="active">
            <span class="material-symbols-outlined">person_add</span> Register
          </a>
        </ng-container>
        <button *ngIf="isLoggedIn" class="sidebar-item" (click)="logout()" style="color:#ffb4ab;">
          <span class="material-symbols-outlined">logout</span> Logout
        </button>
      </div>
    </nav>

    <!-- Mobile bottom nav -->
    <nav class="bottom-nav">
      <a class="bottom-nav-item" routerLink="/catalog" routerLinkActive="active">
        <span class="material-symbols-outlined" style="font-size:22px">shopping_bag</span>
        <span>Catalog</span>
      </a>
      <a class="bottom-nav-item" routerLink="/cart" routerLinkActive="active" *ngIf="isLoggedIn">
        <span class="material-symbols-outlined" style="font-size:22px">shopping_cart</span>
        <span>Cart</span>
      </a>
      <a class="bottom-nav-item" routerLink="/orders" routerLinkActive="active" *ngIf="isLoggedIn && !isAdmin">
        <span class="material-symbols-outlined" style="font-size:22px">receipt_long</span>
        <span>Orders</span>
      </a>
      <a class="bottom-nav-item" routerLink="/admin" routerLinkActive="active" *ngIf="isAdmin">
        <span class="material-symbols-outlined" style="font-size:22px">dashboard</span>
        <span>Admin</span>
      </a>
      <a class="bottom-nav-item" routerLink="/login" routerLinkActive="active" *ngIf="!isLoggedIn">
        <span class="material-symbols-outlined" style="font-size:22px">login</span>
        <span>Login</span>
      </a>
      <button class="bottom-nav-item" (click)="logout()" *ngIf="isLoggedIn" style="color:#ba1a1a">
        <span class="material-symbols-outlined" style="font-size:22px">logout</span>
        <span>Logout</span>
      </button>
    </nav>
  `
})
export class HeaderComponent {
  get user() { return this.auth.getUser(); }
  get isLoggedIn() { return this.auth.isLoggedIn(); }
  get isAdmin() { return this.auth.isAdmin(); }

  constructor(private auth: AuthService, private router: Router) {}

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}