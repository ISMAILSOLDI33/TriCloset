import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Order } from '../../models/models';

@Component({ selector: 'app-order-history', templateUrl: './order-history.component.html' })
export class OrderHistoryComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  expandedOrder: number | null = null;

  constructor(private orderService: OrderService, private auth: AuthService, private toast: ToastService) {}

  ngOnInit() {
    this.orderService.getUserOrders(this.auth.getUserId()!).subscribe({
      next: o => { this.orders = o; this.loading = false; },
      error: () => { this.toast.error('Failed to load orders'); this.loading = false; }
    });
  }

  getStatusClass(status: string) {
    const map: any = { PENDING: 'badge-pending', CONFIRMED: 'badge-confirmed', SHIPPED: 'badge-shipped', DELIVERED: 'badge-delivered' };
    return map[status] || 'badge-pending';
  }

  toggleExpand(id: number) {
    this.expandedOrder = this.expandedOrder === id ? null : id;
  }
}