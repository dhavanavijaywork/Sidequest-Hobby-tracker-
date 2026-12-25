import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { QuestService } from '../../core/services/quest.service';
import { ToastService } from '../../core/services/toast.service';
import { CATEGORY_MAP, DIFFICULTY_OPTIONS, QUEST_CATEGORIES } from '../../data/quest-data';
import {
  Difficulty,
  DurationFilter,
  QuestCategory,
  QuestView,
} from '../../models/quest.model';
import { CategoryCardComponent } from '../../shared/components/category-card/category-card.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { QuestCardComponent } from '../../shared/components/quest-card/quest-card.component';
import { SurpriseModalComponent } from '../../shared/components/surprise-modal/surprise-modal.component';
import { DurationPipe } from '../../shared/pipes/duration.pipe';

@Component({
  selector: 'app-discover',
  standalone: true,
  imports: [
    IconComponent,
    CategoryCardComponent,
    QuestCardComponent,
    EmptyStateComponent,
    SurpriseModalComponent,
    DurationPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './discover.component.html',
  styleUrl: './discover.component.css',
})
export class DiscoverComponent {
  private readonly questService = inject(QuestService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);

  private readonly questsSection = viewChild<ElementRef<HTMLElement>>('questsSection');

  protected readonly categories = QUEST_CATEGORIES;
  protected readonly difficulties = DIFFICULTY_OPTIONS;
  protected readonly durationOptions: { label: string; value: DurationFilter }[] = [
    { label: 'Any time', value: 'all' },
    { label: '15 min or less', value: 15 },
    { label: '30 min or less', value: 30 },
    { label: '1 hour or less', value: 60 },
  ];

  // Local filter signals
  protected readonly selectedCategory = signal<QuestCategory | 'all'>('all');
  protected readonly selectedDifficulty = signal<Difficulty | 'all'>('all');
  protected readonly selectedDuration = signal<DurationFilter>('all');

  // Surprise modal state
  protected readonly surpriseOpen = signal(false);
  protected readonly surpriseQuestId = signal<string | null>(null);

  // Derived signals from QuestService
  protected readonly categoryCounts = this.questService.categoryCounts;
  protected readonly dailyQuest = this.questService.dailyQuest;
  protected readonly searchQuery = this.questService.searchQuery;

  protected readonly dailyCategoryMeta = computed(() => {
    const daily = this.dailyQuest();
    return daily ? CATEGORY_MAP[daily.category] : null;
  });

  // Always reads live quest state so Save/Status updates reflect inside the modal
  protected readonly surpriseQuest = computed<QuestView | null>(() => {
    const id = this.surpriseQuestId();
    if (!id) {
      return null;
    }
    return this.questService.getQuestById(id) ?? null;
  });

  protected readonly filteredQuests = computed(() =>
    this.questService.filterDiscoverQuests(
      this.selectedCategory(),
      this.selectedDifficulty(),
      this.selectedDuration(),
      this.searchQuery(),
    ),
  );

  protected readonly hasActiveFilters = computed(
    () =>
      this.selectedCategory() !== 'all' ||
      this.selectedDifficulty() !== 'all' ||
      this.selectedDuration() !== 'all' ||
      this.searchQuery().trim().length > 0,
  );

  onCategorySelect(category: QuestCategory): void {
    const next = this.selectedCategory() === category ? 'all' : category;
    this.selectedCategory.set(next);

    if (next !== 'all') {
      this.questsSection()?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  onDifficultyChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as Difficulty | 'all';
    this.selectedDifficulty.set(value);
  }

  onDurationChange(event: Event): void {
    const raw = (event.target as HTMLSelectElement).value;
    this.selectedDuration.set(raw === 'all' ? 'all' : (Number(raw) as DurationFilter));
  }

  resetFilters(): void {
    this.selectedCategory.set('all');
    this.selectedDifficulty.set('all');
    this.selectedDuration.set('all');
    this.questService.clearSearch();
  }

  onToggleSave(questId: string): void {
    const saved = this.questService.toggleSaveQuest(questId);
    if (saved) {
      this.toastService.show('Saved to My Quests!', 'success');
    } else {
      this.toastService.show('Removed from My Quests.', 'info');
    }
  }

  onStartQuest(questId: string): void {
    this.questService.startQuest(questId);
    this.toastService.show('Adventure started! You can track it in My Quests.', 'success');
    this.router.navigate(['/quests', questId]);
  }

  openDailyDetails(questId: string): void {
    this.router.navigate(['/quests', questId]);
  }

  openSurpriseMe(): void {
    const picked = this.questService.getRandomQuest();
    this.surpriseQuestId.set(picked ? picked.id : null);
    this.surpriseOpen.set(true);
  }

  rerollSurprise(): void {
    const currentId = this.surpriseQuestId() ?? undefined;
    const picked = this.questService.getRandomQuest(currentId);
    this.surpriseQuestId.set(picked ? picked.id : null);
  }

  closeSurprise(): void {
    this.surpriseOpen.set(false);
  }

  onSurpriseViewDetails(questId: string): void {
    this.surpriseOpen.set(false);
    this.router.navigate(['/quests', questId]);
  }
}
