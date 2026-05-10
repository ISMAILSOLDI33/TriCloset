import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Review } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private base = 'http://localhost:8080/api/reviews';

  constructor(private http: HttpClient) {}

  addReview(review: {
    productId: number;
    userId: number;
    authorName: string;
    rating: number;
    comment: string;
  }): Observable<Review> {
    return this.http.post<Review>(this.base, review);
  }

  getProductReviews(productId: number): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.base}/product/${productId}`);
  }
}