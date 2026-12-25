import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="toast-stack" aria-live="polite" aria-atomic="true">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast" [class]="'toast toast-' + toast.type" role="status">
          <span class="toast-icon">
            @switch (toast.type) {
              @case ('success') {
                <app-icon name="check-circle" [size]="18" />
              }
              @case ('warning') {
                <app-icon name="alert-circle" [size]="18" />
              }
              @default {
                <app-icon name="info" [size]="18" />
              }
            }
          </span>
          <span class="toast-text">{{ toast.message }}</span>
          <button
            type="button"
            class="toast-close"
            aria-label="Dismiss notification"
            (click)="toastService.dismiss(toast.id)"
          >
            <app-icon name="x" [size]="15" />
          </button>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .toast-stack {
        position: fixed;
        right: 22px;
        bottom: 22px;
        z-index: 200;
        display: flex;
        flex-direction: column;
        gap: 10px;
        max-width: 360px;
        pointer-events: none;
      }

      .toast {
        pointer-events: auto;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 14px;
        background: var(--text-primary);
        color: #FFFFFF;
        border-radius: 14px;
        box-shadow: var(--shadow-lg);
        font-size: 0.875rem;
        font-weight: 500;
        animation: toastIn 220ms var(--ease-out);
      }

      .toast-success .toast-icon {
        color: #6AD2B3;
      }

      .toast-warning .toast-icon {
        color: #F4A261;
      }

      .toast-info .toast-icon {
        color: #B4A0F2;
      }

      .toast-text {
        flex: 1;
        line-height: 1.35;
      }

      .toast-close {
        background: transparent;
        border: none;
        color: rgba(255, 255, 255, 0.7);
        padding: 4px;
        border-radius: 6px;
        display: flex;
      }

      .toast-close:hover {
        color: #FFFFFF;
        background: rgba(255, 255, 255, 0.12);
      }

      @keyframes toastIn {
        from {
          opacity: 0;
          transform: translateY(10px) scale(0.97);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      @media (max-width: 600px) {
        .toast-stack {
          left: 14px;
          right: 14px;
          bottom: 14px;
          max-width: none;
        }
      }
    `,
  ],
})
export class ToastContainerComponent {
  protected readonly toastService = inject(ToastService);
}
