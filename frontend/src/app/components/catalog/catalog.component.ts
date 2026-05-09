import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';  // Add this import
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Product, Category } from '../../models/models';

@Component({ selector: 'app-catalog', templateUrl: './catalog.component.html' })
export class CatalogComponent implements OnInit {
  products: Product[] = [];
  filtered: Product[] = [];
  categories: Category[] = [];
  activeCategory = 0;
  searchTerm = '';
  loading = true;

  constructor(
    public router: Router,  // Change private to public
    private productService: ProductService,
    private categoryService: CategoryService,
    private auth: AuthService,
    private toast: ToastService
  ) {}

  // Rest of your code remains the same...
  get isAdmin() { return this.auth.isAdmin(); }
  get isLoggedIn() { return this.auth.isLoggedIn(); }

  ngOnInit() {
    this.categoryService.getCategories().subscribe(c => this.categories = c);
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: p => { this.products = p; this.filtered = p; this.loading = false; },
      error: () => { this.toast.error('Failed to load products'); this.loading = false; }
    });
  }

  filterByCategory(categoryId: number) {
    this.activeCategory = categoryId;
    this.searchTerm = '';
    if (categoryId === 0) { this.filtered = this.products; return; }
    this.productService.getProductsByCategory(categoryId).subscribe(p => this.filtered = p);
  }

  onSearch() {
    if (!this.searchTerm.trim()) { this.filtered = this.products; return; }
    this.productService.searchProducts(this.searchTerm).subscribe(p => this.filtered = p);
  }

  getStockBadge(stock: number) {
    if (stock === 0) return { label: 'Out of Stock', class: 'badge-out-stock' };
    if (stock < 10) return { label: 'Low Stock', class: 'badge-low-stock' };
    return { label: 'In Stock', class: 'badge-in-stock' };
  }

  deleteProduct(id: number, event: Event) {
    event.stopPropagation();
    if (!confirm('Delete this product?')) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => { this.toast.success('Product deleted'); this.loadProducts(); },
      error: () => this.toast.error('Failed to delete')
    });
  }
}