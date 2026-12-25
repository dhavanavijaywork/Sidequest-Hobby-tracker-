import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { QuestService } from '../../core/services/quest.service';
import { CATEGORY_MAP } from '../../data/quest-data';
import { QuestCategory } from '../../models/quest.model';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { ProgressBarComponent } from '../../shared/components/progress-bar/progress-bar.component';
import { DurationPipe } from '../../shared/pipes/duration.pipe';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [RouterLink, DatePipe, IconComponent, DurationPipe, ProgressBarComponent, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './progress.component.html',
  styleUrl: './progress.component.css',
})
export class ProgressComponent {
  private readonly questService = inject(QuestService);
  private readonly router = inject(Router);

  protected readonly stats = this.questService.progressStats;

  getCategoryMeta(category: QuestCategory) {
    return CATEGORY_MAP[category];
  }

  goToDiscover(): void {
    this.router.navigate(['/discover']);
  }
}
