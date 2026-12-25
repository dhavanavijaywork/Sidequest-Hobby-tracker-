import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { QuestService } from '../../core/services/quest.service';
import { CATEGORY_MAP } from '../../data/quest-data';
import { QuestCategory } from '../../models/quest.model';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { DurationPipe } from '../../shared/pipes/duration.pipe';

@Component({
  selector: 'app-completed',
  standalone: true,
  imports: [RouterLink, DatePipe, IconComponent, DurationPipe, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './completed.component.html',
  styleUrl: './completed.component.css',
})
export class CompletedComponent {
  private readonly questService = inject(QuestService);
  private readonly router = inject(Router);

  protected readonly completedQuests = this.questService.completedQuests;
  protected readonly totalTimeMinutes = computed(() =>
    this.completedQuests().reduce((sum, quest) => sum + quest.duration, 0),
  );

  getCategoryMeta(category: QuestCategory) {
    return CATEGORY_MAP[category];
  }

  goToDiscover(): void {
    this.router.navigate(['/discover']);
  }
}
