import { Component } from '@angular/core';
import { ToastService } from '../../../services/toast.service';
import { Toast } from '../../../models/models';

@Component({
  selector: 'app-toast',
  template: `
    <div class="toast-container">
      <div *ngFor="let toast of toasts" class="toast-item" [ngClass]="'toast-' + toast.type">
        <span class="material-symbols-outlined">
          {{ toast.type === 'success' ? 'check_circle' : toast.type === 'error' ? 'error' : 'info' }}
        </span>
        {{ toast.message }}
      </div>
    </div>
  `
})
export class ToastComponent {
  toasts: Toast[] = [];
  constructor(private toastService: ToastService) {
    this.toastService.toasts.subscribe(t => this.toasts = t);
  }
}