import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORY_MAP } from '../../../data/quest-data';
import { CategoryMeta, QuestView } from '../../../models/quest.model';
import { HighlightDirective } from '../../directives/highlight.directive';
import { DurationPipe } from '../../pipes/duration.pipe';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-quest-card',
  standalone: true,
  imports: [RouterLink, IconComponent, DurationPipe, HighlightDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quest-card.component.html',
  styleUrl: './quest-card.component.css',
})
export class QuestCardComponent {
  readonly quest = input.required<QuestView>();
  readonly showStatusActions = input<boolean>(false);

  readonly saveToggled = output<string>();
  readonly startClicked = output<string>();
  readonly completeClicked = output<string>();
  readonly removeClicked = output<string>();

  protected readonly categoryMeta = computed<CategoryMeta>(
    () => CATEGORY_MAP[this.quest().category],
  );

  protected readonly difficultyClass = computed(
    () => `badge badge-${this.quest().difficulty.toLowerCase()}`,
  );

  protected readonly statusLabel = computed(() => {
    switch (this.quest().status) {
      case 'in_progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      default:
        return 'Not Started';
    }
  });

  protected readonly statusClass = computed(() => {
    switch (this.quest().status) {
      case 'in_progress':
        return 'badge badge-status-in-progress';
      case 'completed':
        return 'badge badge-status-completed';
      default:
        return 'badge badge-status-not-started';
    }
  });

  onToggleSave(event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.saveToggled.emit(this.quest().id);
  }

  onStart(): void {
    this.startClicked.emit(this.quest().id);
  }

  onComplete(): void {
    this.completeClicked.emit(this.quest().id);
  }

  onRemove(): void {
    this.removeClicked.emit(this.quest().id);
  }
}
