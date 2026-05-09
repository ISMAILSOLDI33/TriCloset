import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Cart } from '../../models/models';

@Component({ selector: 'app-cart', templateUrl: './cart.component.html' })
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  loading = true;
  checkingOut = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private auth: AuthService,
    private router: Router,
    private toast: ToastService
  ) {}

  get total() {
    return this.cart?.items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0) || 0;
  }

  ngOnInit() {
    const userId = this.auth.getUserId()!;
    this.cartService.getCart(userId).subscribe({
      next: c => { this.cart = c; this.loading = false; },
      error: () => { this.toast.error('Failed to load cart'); this.loading = false; }
    });
  }

  updateQty(itemId: number, qty: number) {
    if (qty < 1) return;
    this.cartService.updateQuantity(itemId, qty).subscribe({
      next: c => this.cart = c,
      error: () => this.toast.error('Failed to update')
    });
  }

  removeItem(itemId: number) {
    if (!confirm('Remove this item?')) return;
    this.cartService.removeFromCart(itemId).subscribe({
      next: () => {
        this.cart!.items = this.cart!.items.filter(i => i.id !== itemId);
        this.toast.success('Item removed');
      },
      error: () => this.toast.error('Failed to remove')
    });
  }

  checkout() {
    if (!this.cart?.items.length) { this.toast.error('Cart is empty'); return; }
    this.checkingOut = true;
    this.orderService.checkout(this.auth.getUserId()!).subscribe({
      next: () => {
        this.toast.success('Order placed successfully!');
        this.router.navigate(['/orders']);
      },
      error: () => { this.toast.error('Checkout failed'); this.checkingOut = false; }
    });
  }
}