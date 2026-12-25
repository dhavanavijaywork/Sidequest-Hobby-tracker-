import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { QuestService } from '../../core/services/quest.service';
import { ToastService } from '../../core/services/toast.service';
import { SortOption, StatusFilter } from '../../models/quest.model';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { QuestCardComponent } from '../../shared/components/quest-card/quest-card.component';

interface FilterTab {
  label: string;
  value: StatusFilter;
}

@Component({
  selector: 'app-my-quests',
  standalone: true,
  imports: [QuestCardComponent, EmptyStateComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './my-quests.component.html',
  styleUrl: './my-quests.component.css',
})
export class MyQuestsComponent {
  private readonly questService = inject(QuestService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);

  protected readonly statusFilter = signal<StatusFilter>('all');
  protected readonly sortBy = signal<SortOption>('recent');

  protected readonly tabs: FilterTab[] = [
    { label: 'All', value: 'all' },
    { label: 'Not Started', value: 'not_started' },
    { label: 'In Progress', value: 'in_progress' },
    { label: 'Completed', value: 'completed' },
  ];

  protected readonly savedQuests = this.questService.savedQuests;
  protected readonly visibleQuests = computed(() =>
    this.questService.filterAndSortSavedQuests(this.statusFilter(), this.sortBy()),
  );

  protected readonly counts = computed<Record<StatusFilter, number>>(() => {
    const saved = this.savedQuests();
    return {
      all: saved.length,
      not_started: saved.filter((q) => q.status === 'not_started').length,
      in_progress: saved.filter((q) => q.status === 'in_progress').length,
      completed: saved.filter((q) => q.status === 'completed').length,
    };
  });

  setStatusFilter(filter: StatusFilter): void {
    this.statusFilter.set(filter);
  }

  onSortChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as SortOption;
    this.sortBy.set(value);
  }

  onStartQuest(id: string): void {
    if (this.questService.startQuest(id)) {
      this.toastService.show('Quest marked as In Progress. Have fun!', 'info');
    }
  }

  onCompleteQuest(id: string): void {
    const result = this.questService.completeQuest(id);
    if (result.completed) {
      this.toastService.show('Quest completed! Nicely done.', 'success');
    } else if (result.alreadyCompleted) {
      this.toastService.show('This quest is already completed.', 'info');
    }
  }

  onRemoveQuest(id: string): void {
    if (this.questService.removeSavedQuest(id)) {
      this.toastService.show('Removed from your saved collection.', 'info');
    }
  }

  goToDiscover(): void {
    this.router.navigate(['/discover']);
  }
}
