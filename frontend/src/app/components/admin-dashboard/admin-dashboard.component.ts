import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { ToastService } from '../../services/toast.service';
import { Product, Order } from '../../models/models';

@Component({ selector: 'app-admin-dashboard', templateUrl: './admin-dashboard.component.html' })
export class AdminDashboardComponent implements OnInit {
  products: Product[] = [];
  orders: Order[] = [];
  loading = true;

  get totalSales() { return this.orders.reduce((s, o) => s + o.totalAmount, 0); }
  get lowStock() { return this.products.filter(p => p.stock < 10).length; }

  constructor(private productService: ProductService, private orderService: OrderService, private toast: ToastService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(p => this.products = p);
    this.orderService.getAllOrders().subscribe({
      next: o => { this.orders = o; this.loading = false; },
      error: () => this.loading = false
    });
  }

  getStatusClass(status: string) {
    const map: any = { PENDING: 'badge-pending', CONFIRMED: 'badge-confirmed', SHIPPED: 'badge-shipped', DELIVERED: 'badge-delivered' };
    return map[status] || 'badge-pending';
  }
}