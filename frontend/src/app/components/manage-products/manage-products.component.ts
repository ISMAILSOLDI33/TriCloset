import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { ToastService } from '../../services/toast.service';
import { Product, Category } from '../../models/models';

@Component({ selector: 'app-manage-products', templateUrl: './manage-products.component.html' })
export class ManageProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  loading = true;
  showModal = false;
  editingProduct: Product | null = null;
  saving = false;

  form: any = { name: '', reference: '', description: '', price: 0, stock: 0, imageUrl: '', category: { id: null } };

  constructor(private productService: ProductService, private categoryService: CategoryService, private toast: ToastService) {}

  ngOnInit() {
    this.categoryService.getCategories().subscribe(c => this.categories = c);
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: p => { this.products = p; this.loading = false; },
      error: () => { this.toast.error('Failed to load'); this.loading = false; }
    });
  }

  openCreate() {
    this.editingProduct = null;
    this.form = { name: '', reference: '', description: '', price: 0, stock: 0, imageUrl: '', category: { id: this.categories[0]?.id } };
    this.showModal = true;
  }

  openEdit(product: Product) {
    this.editingProduct = product;
    this.form = { ...product, category: { id: product.category?.id } };
    this.showModal = true;
  }

  save() {
    if (!this.form.name || !this.form.price) { this.toast.error('Name and price are required'); return; }
    this.saving = true;
    const obs = this.editingProduct
      ? this.productService.updateProduct(this.editingProduct.id, this.form)
      : this.productService.createProduct(this.form);

    obs.subscribe({
      next: () => {
        this.toast.success(this.editingProduct ? 'Product updated!' : 'Product created!');
        this.showModal = false;
        this.loadProducts();
        this.saving = false;
      },
      error: () => { this.toast.error('Failed to save'); this.saving = false; }
    });
  }

  delete(id: number) {
    if (!confirm('Delete this product?')) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => { this.toast.success('Deleted!'); this.loadProducts(); },
      error: () => this.toast.error('Failed to delete')
    });
  }
}