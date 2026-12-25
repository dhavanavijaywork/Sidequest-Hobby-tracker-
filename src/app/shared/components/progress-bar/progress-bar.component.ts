import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './progress-bar.component.html',
  styleUrl: './progress-bar.component.css',
})
export class ProgressBarComponent {
  readonly value = input<number>(0);
  readonly color = input<string>('var(--accent-primary)');
  readonly height = input<number>(10);
  readonly showLabel = input<boolean>(false);
  readonly ariaLabel = input<string>('Progress');

  protected readonly clampedValue = computed(() => {
    const raw = this.value();
    if (Number.isNaN(raw)) {
      return 0;
    }
    return Math.max(0, Math.min(100, Math.round(raw)));
  });
}
