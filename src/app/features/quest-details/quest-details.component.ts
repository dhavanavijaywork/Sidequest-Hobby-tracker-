import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { QuestService } from '../../core/services/quest.service';
import { ToastService } from '../../core/services/toast.service';
import { CATEGORY_MAP } from '../../data/quest-data';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { DurationPipe } from '../../shared/pipes/duration.pipe';

@Component({
  selector: 'app-quest-details',
  standalone: true,
  imports: [RouterLink, DatePipe, IconComponent, DurationPipe, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quest-details.component.html',
  styleUrl: './quest-details.component.css',
})
export class QuestDetailsComponent implements OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly questService = inject(QuestService);
  private readonly toastService = inject(ToastService);

  private readonly paramSub: Subscription;
  protected readonly questId = signal<string>('');
  protected readonly justCompleted = signal(false);

  protected readonly quest = computed(() => this.questService.getQuestById(this.questId()));

  protected readonly categoryMeta = computed(() => {
    const q = this.quest();
    return q ? CATEGORY_MAP[q.category] : null;
  });

  protected readonly statusLabel = computed(() => {
    switch (this.quest()?.status) {
      case 'in_progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      default:
        return 'Not Started';
    }
  });

  constructor() {
    this.paramSub = this.route.paramMap.subscribe((params) => {
      const id = params.get('id') ?? '';
      this.questId.set(id);
      this.justCompleted.set(false);
    });
  }

  ngOnDestroy(): void {
    this.paramSub.unsubscribe();
  }

  onToggleSave(): void {
    const q = this.quest();
    if (!q) return;

    const saved = this.questService.toggleSaveQuest(q.id);
    if (saved) {
      this.toastService.show('Saved to My Quests!', 'success');
    } else {
      this.toastService.show('Removed from My Quests.', 'info');
    }
  }

  onStartQuest(): void {
    const q = this.quest();
    if (!q) return;

    if (this.questService.startQuest(q.id)) {
      this.toastService.show('Quest started! Added to your active adventures.', 'info');
    }
  }

  onCompleteQuest(): void {
    const q = this.quest();
    if (!q) return;

    const result = this.questService.completeQuest(q.id);
    if (result.completed) {
      this.justCompleted.set(true);
      this.toastService.show('Quest completed! Your progress has been updated.', 'success');
    } else if (result.alreadyCompleted) {
      this.toastService.show('You already completed this quest.', 'info');
    }
  }

  goToDiscover(): void {
    this.router.navigate(['/discover']);
  }
}
