import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ReviewService } from '../../services/review.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Product, Review } from '../../models/models';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  reviews: Review[] = [];
  quantity = 1;
  loading = true;
  reviewForm = { rating: 5, comment: '' };
  submittingReview = false;

  get isLoggedIn() { return this.auth.isLoggedIn(); }
  get isAdmin() { return this.auth.isAdmin(); }
  get user() { return this.auth.getUser(); }

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private reviewService: ReviewService,
    private auth: AuthService,
    private toast: ToastService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(id).subscribe({
      next: p => { this.product = p; this.loading = false; },
      error: () => { this.toast.error('Product not found'); this.router.navigate(['/catalog']); }
    });
    this.loadReviews(id);
  }

  loadReviews(productId: number) {
    this.reviewService.getProductReviews(productId).subscribe({
      next: r => this.reviews = r,
      error: () => this.reviews = []
    });
  }

  incrementQuantity() {
    if (this.product && this.quantity < this.product.stock) this.quantity++;
  }

  decrementQuantity() {
    if (this.quantity > 1) this.quantity--;
  }

  addToCart() {
    if (!this.isLoggedIn) { this.router.navigate(['/login']); return; }
    const userId = this.auth.getUserId();
    if (!userId) { this.toast.error('Please login first'); return; }
    this.cartService.addToCart(userId, this.product!.id, this.quantity).subscribe({
      next: () => this.toast.success('Added to cart!'),
      error: () => this.toast.error('Failed to add to cart')
    });
  }

  submitReview() {
    if (!this.reviewForm.comment.trim()) {
      this.toast.error('Please write a comment');
      return;
    }

    const currentUser = this.user;
    if (!currentUser) {
      this.toast.error('Please login to submit a review');
      return;
    }

    this.submittingReview = true;

    // Build payload exactly matching what backend expects
    const payload = {
      productId: this.product!.id,
      userId: currentUser.id,
      authorName: `${currentUser.firstName} ${currentUser.lastName}`,
      rating: Number(this.reviewForm.rating),
      comment: this.reviewForm.comment.trim()
    };

    console.log('Submitting review:', payload); // helps debug

    this.reviewService.addReview(payload).subscribe({
      next: r => {
        this.reviews.unshift(r);
        this.reviewForm = { rating: 5, comment: '' };
        this.toast.success('Review submitted!');
        this.submittingReview = false;
        // Reload reviews from server to confirm
        this.loadReviews(this.product!.id);
      },
      error: (err) => {
        console.error('Review submission error:', err);
        // Show the actual backend error if available
        const msg = err?.error?.message || err?.message || 'Failed to submit review';
        this.toast.error(msg);
        this.submittingReview = false;
      }
    });
  }

  stars(n: number) { return Array(Math.max(0, n)).fill(0); }
  emptyStars(n: number) { return Array(Math.max(0, 5 - n)).fill(0); }

  getStockBadge(stock: number) {
    if (stock === 0) return { label: 'Out of Stock', class: 'badge-out-stock' };
    if (stock < 10) return { label: 'Low Stock', class: 'badge-low-stock' };
    return { label: 'In Stock', class: 'badge-in-stock' };
  }
}