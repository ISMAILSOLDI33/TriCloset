import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Product, Category } from '../../models/models';
import { ConfirmationDialogComponent } from '../shared/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html'
})
export class CatalogComponent implements OnInit {
  @ViewChild('deleteDialog') deleteDialog!: ConfirmationDialogComponent;

  products: Product[] = [];
  filtered: Product[] = [];
  categories: Category[] = [];
  activeCategory = 0;
  searchTerm = '';
  loading = true;
  productToDelete: number | null = null;

  get isAdmin() { return this.auth.isAdmin(); }
  get isLoggedIn() { return this.auth.isLoggedIn(); }

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private auth: AuthService,
    public router: Router,
    private toast: ToastService
  ) {}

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

  filterByCategory(id: number) {
    this.activeCategory = id;
    this.searchTerm = '';
    if (id === 0) { this.filtered = this.products; return; }
    this.productService.getProductsByCategory(id).subscribe(p => this.filtered = p);
  }

  onSearch() {
    if (!this.searchTerm.trim()) { this.filtered = this.products; return; }
    this.productService.searchProducts(this.searchTerm).subscribe(p => this.filtered = p);
  }

  getStockBadge(stock: number) {
    if (stock === 0) return { label: 'Out of Stock', cls: 'badge-out-stock' };
    if (stock < 10) return { label: 'Low Stock', cls: 'badge-low-stock' };
    return { label: 'In Stock', cls: 'badge-in-stock' };
  }

  // Step 1: store which product to delete and open dialog
  confirmDelete(id: number, event: Event) {
    event.stopPropagation();
    this.productToDelete = id;
    this.deleteDialog.open();
  }

  // Step 2: called when user clicks Confirm in dialog
  deleteProduct() {
    if (this.productToDelete === null) return;
    this.productService.deleteProduct(this.productToDelete).subscribe({
      next: () => {
        this.toast.success('Product deleted');
        this.productToDelete = null;
        this.loadProducts();
      },
      error: () => {
        this.toast.error('Failed to delete');
        this.productToDelete = null;
      }
    });
  }

  getProductImage(product: Product): string {
    const images: Record<string, string> = {
      "Men's T-Shirt":    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
      "Men's Jeans":      'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=400&h=300&fit=crop',
      "Women's Dress":    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=300&fit=crop',
      "Women's Blouse":   'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400&h=300&fit=crop',
      "Kids' Jacket":     'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=300&fit=crop',
      "Kids' Sneakers":   'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
    };
    return images[product.name] || product.imageUrl || `https://picsum.photos/seed/${product.id}/400/300`;
  }
}