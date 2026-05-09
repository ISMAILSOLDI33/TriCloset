import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Toast } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toasts$ = new BehaviorSubject<Toast[]>([]);
  toasts = this.toasts$.asObservable();

  show(message: string, type: 'success' | 'error' | 'info' = 'info') {
    const current = this.toasts$.value;
    this.toasts$.next([...current, { message, type }]);
    setTimeout(() => {
      const updated = this.toasts$.value.filter(t => t.message !== message);
      this.toasts$.next(updated);
    }, 3000);
  }

  success(msg: string) { this.show(msg, 'success'); }
  error(msg: string) { this.show(msg, 'error'); }
  info(msg: string) { this.show(msg, 'info'); }
}