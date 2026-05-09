import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/order.service';
import { ToastService } from '../../services/toast.service';
import { Order } from '../../models/models';

@Component({ selector: 'app-manage-orders', templateUrl: './manage-orders.component.html' })
export class ManageOrdersComponent implements OnInit {
  orders: Order[] = [];
  filtered: Order[] = [];
  loading = true;
  statusFilter = '';
  expandedOrder: number | null = null;
  statuses = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED'];

  constructor(private orderService: OrderService, private toast: ToastService) {}

  ngOnInit() {
    this.orderService.getAllOrders().subscribe({
      next: o => { this.orders = o; this.filtered = o; this.loading = false; },
      error: () => { this.toast.error('Failed to load orders'); this.loading = false; }
    });
  }

  filterByStatus(status: string) {
    this.statusFilter = status;
    this.filtered = status ? this.orders.filter(o => o.status === status) : this.orders;
  }

  updateStatus(order: Order, status: string) {
    this.orderService.updateOrderStatus(order.id, status).subscribe({
      next: updated => {
        order.status = updated.status;
        this.toast.success('Status updated!');
      },
      error: () => this.toast.error('Failed to update status')
    });
  }

  getStatusClass(status: string) {
    const map: any = { PENDING: 'badge-pending', CONFIRMED: 'badge-confirmed', SHIPPED: 'badge-shipped', DELIVERED: 'badge-delivered' };
    return map[status] || 'badge-pending';
  }

  toggleExpand(id: number) { this.expandedOrder = this.expandedOrder === id ? null : id; }
}