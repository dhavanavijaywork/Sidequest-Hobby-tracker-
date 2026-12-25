import { Injectable, computed, inject, signal } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import {
  CATEGORY_MAP,
  DEFAULT_QUESTS,
  QUEST_CATEGORIES,
} from '../../data/quest-data';
import {
  CategoryStat,
  Difficulty,
  DurationFilter,
  PersistedQuestState,
  ProgressStats,
  Quest,
  QuestCategory,
  QuestFormValue,
  QuestStatus,
  QuestView,
  SortOption,
  StatusFilter,
} from '../../models/quest.model';
import { StorageService } from './storage.service';

export const QUEST_STORAGE_KEY = 'sidequest_state_v1';

const DIFFICULTY_RANK: Record<Difficulty, number> = {
  Easy: 1,
  Medium: 2,
  Hard: 3,
};

const EMPTY_STATE: PersistedQuestState = {
  savedQuestIds: [],
  savedDates: {},
  questStatuses: {},
  completionDates: {},
  customQuests: [],
};

@Injectable({
  providedIn: 'root',
})
export class QuestService {
  private readonly storage = inject(StorageService);

  // Core persisted state signals (single source of truth)
  private readonly _savedQuestIds = signal<string[]>([]);
  private readonly _savedDates = signal<Record<string, string>>({});
  private readonly _questStatuses = signal<Record<string, QuestStatus>>({});
  private readonly _completionDates = signal<Record<string, string>>({});
  private readonly _customQuests = signal<Quest[]>([]);

  // UI search state powered by RxJS debounce stream into a Signal
  private readonly searchInput$ = new Subject<string>();
  private readonly _searchQuery = signal<string>('');
  readonly searchQuery = this._searchQuery.asReadonly();

  // Public read-only custom quests signal
  readonly customQuests = this._customQuests.asReadonly();

  // Combined quests (built-in + custom) mapped with user progress state
  readonly allQuests = computed<QuestView[]>(() => {
    const savedSet = new Set(this._savedQuestIds());
    const savedDates = this._savedDates();
    const statuses = this._questStatuses();
    const completionDates = this._completionDates();

    const combined: Quest[] = [...DEFAULT_QUESTS, ...this._customQuests()];

    return combined.map((quest) => ({
      ...quest,
      isSaved: savedSet.has(quest.id),
      status: statuses[quest.id] ?? 'not_started',
      savedAt: savedDates[quest.id],
      completedAt: completionDates[quest.id],
    }));
  });

  readonly customQuestViews = computed<QuestView[]>(() =>
    this.allQuests()
      .filter((quest) => quest.type === 'custom')
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  );

  readonly savedQuests = computed<QuestView[]>(() =>
    this.allQuests().filter((quest) => quest.isSaved),
  );

  readonly completedQuests = computed<QuestView[]>(() =>
    this.allQuests()
      .filter((quest) => quest.status === 'completed')
      .sort((a, b) => (b.completedAt ?? '').localeCompare(a.completedAt ?? '')),
  );

  readonly inProgressQuests = computed<QuestView[]>(() =>
    this.allQuests().filter((quest) => quest.status === 'in_progress'),
  );

  readonly categoryCounts = computed<Record<QuestCategory, number>>(() => {
    const counts = QUEST_CATEGORIES.reduce(
      (acc, meta) => {
        acc[meta.name] = 0;
        return acc;
      },
      {} as Record<QuestCategory, number>,
    );

    for (const quest of this.allQuests()) {
      counts[quest.category] = (counts[quest.category] ?? 0) + 1;
    }

    return counts;
  });

  readonly dailyQuest = computed<QuestView | null>(() => {
    const quests = this.allQuests();
    if (quests.length === 0) {
      return null;
    }
    const today = this.getLocalDateKey();
    const hash = this.hashString(today);
    return quests[hash % quests.length];
  });

  readonly progressStats = computed<ProgressStats>(() => {
    const all = this.allQuests();
    const saved = this.savedQuests();
    const completed = this.completedQuests();
    const inProgress = this.inProgressQuests();

    const totalSaved = saved.length;
    const totalCompleted = completed.length;
    const totalInProgress = inProgress.length;
    const totalTimeMinutes = completed.reduce((sum, quest) => sum + quest.duration, 0);

    const completedAmongSaved = saved.filter((quest) => quest.status === 'completed').length;
    const completionRatio =
      totalSaved > 0 ? Math.min(100, Math.round((completedAmongSaved / totalSaved) * 100)) : 0;

    const categoryBreakdown: CategoryStat[] = QUEST_CATEGORIES.map((meta) => {
      const inCategory = all.filter((quest) => quest.category === meta.name);
      const completedInCategory = inCategory.filter((quest) => quest.status === 'completed').length;
      const totalCount = inCategory.length;
      const percentage =
        totalCount > 0 ? Math.round((completedInCategory / totalCount) * 100) : 0;

      return {
        category: meta.name,
        icon: meta.icon,
        accentColor: meta.accentColor,
        softBg: meta.softBg,
        completedCount: completedInCategory,
        totalCount,
        percentage,
      };
    });

    const { message, subtext } = this.getMotivationalCopy(totalCompleted, completionRatio);

    return {
      totalSaved,
      totalCompleted,
      totalInProgress,
      totalTimeMinutes,
      completionRatio,
      categoryBreakdown,
      recentCompleted: completed.slice(0, 5),
      motivationalMessage: message,
      motivationalSubtext: subtext,
    };
  });

  constructor() {
    this.hydrateFromStorage();

    this.searchInput$
      .pipe(debounceTime(150), distinctUntilChanged())
      .subscribe((term) => {
        this._searchQuery.set(term);
      });
  }

  setSearchQuery(query: string, immediate = false): void {
    if (immediate) {
      this._searchQuery.set(query);
    } else {
      this.searchInput$.next(query);
    }
  }

  clearSearch(): void {
    this._searchQuery.set('');
  }

  getQuestById(id: string): QuestView | undefined {
    return this.allQuests().find((quest) => quest.id === id);
  }

  getCategoryMeta(category: QuestCategory) {
    return CATEGORY_MAP[category];
  }

  filterDiscoverQuests(
    category: QuestCategory | 'all',
    difficulty: Difficulty | 'all',
    maxDuration: DurationFilter,
    query: string,
  ): QuestView[] {
    const normalizedQuery = query.trim().toLowerCase();

    return this.allQuests().filter((quest) => {
      if (category !== 'all' && quest.category !== category) {
        return false;
      }
      if (difficulty !== 'all' && quest.difficulty !== difficulty) {
        return false;
      }
      if (maxDuration !== 'all' && quest.duration > maxDuration) {
        return false;
      }
      if (normalizedQuery) {
        const haystack =
          `${quest.title} ${quest.description} ${quest.category} ${quest.difficulty}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });
  }

  filterAndSortSavedQuests(statusFilter: StatusFilter, sortBy: SortOption): QuestView[] {
    const filtered = this.savedQuests().filter((quest) => {
      if (statusFilter === 'all') {
        return true;
      }
      return quest.status === statusFilter;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'duration':
          return a.duration - b.duration || a.title.localeCompare(b.title);
        case 'difficulty':
          return (
            DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty] ||
            a.title.localeCompare(b.title)
          );
        case 'recent':
        default: {
          const dateA = a.savedAt ?? a.createdAt;
          const dateB = b.savedAt ?? b.createdAt;
          return dateB.localeCompare(dateA);
        }
      }
    });
  }

  saveQuest(id: string): boolean {
    if (!this.questExists(id)) {
      return false;
    }
    if (this._savedQuestIds().includes(id)) {
      return false;
    }

    const now = new Date().toISOString();
    this._savedQuestIds.update((ids) => [...ids, id]);
    this._savedDates.update((dates) => ({ ...dates, [id]: now }));
    this.persistState();
    return true;
  }

  removeSavedQuest(id: string): boolean {
    if (!this._savedQuestIds().includes(id)) {
      return false;
    }

    this._savedQuestIds.update((ids) => ids.filter((existing) => existing !== id));
    this._savedDates.update((dates) => {
      const next = { ...dates };
      delete next[id];
      return next;
    });

    // If the quest was only in progress (not completed), reset its status to not_started
    if (this._questStatuses()[id] === 'in_progress') {
      this._questStatuses.update((statuses) => {
        const next = { ...statuses };
        delete next[id];
        return next;
      });
    }

    this.persistState();
    return true;
  }

  toggleSaveQuest(id: string): boolean {
    if (this._savedQuestIds().includes(id)) {
      this.removeSavedQuest(id);
      return false;
    }
    this.saveQuest(id);
    return true;
  }

  startQuest(id: string): boolean {
    if (!this.questExists(id)) {
      return false;
    }

    const currentStatus = this._questStatuses()[id] ?? 'not_started';
    if (currentStatus === 'completed') {
      // Never downgrade an already completed quest
      return false;
    }

    // Ensure it is saved when started
    if (!this._savedQuestIds().includes(id)) {
      const now = new Date().toISOString();
      this._savedQuestIds.update((ids) => [...ids, id]);
      this._savedDates.update((dates) => ({ ...dates, [id]: now }));
    }

    this._questStatuses.update((statuses) => ({
      ...statuses,
      [id]: 'in_progress',
    }));

    this.persistState();
    return true;
  }

  completeQuest(id: string): { completed: boolean; alreadyCompleted: boolean } {
    if (!this.questExists(id)) {
      return { completed: false, alreadyCompleted: false };
    }

    // Prevent duplicate completion records
    if (this._questStatuses()[id] === 'completed' && this._completionDates()[id]) {
      return { completed: false, alreadyCompleted: true };
    }

    const now = new Date().toISOString();

    // Completing a quest automatically saves it if not already saved
    if (!this._savedQuestIds().includes(id)) {
      this._savedQuestIds.update((ids) => [...ids, id]);
      this._savedDates.update((dates) => ({ ...dates, [id]: now }));
    }

    this._questStatuses.update((statuses) => ({
      ...statuses,
      [id]: 'completed',
    }));

    this._completionDates.update((dates) => ({
      ...dates,
      [id]: dates[id] ?? now,
    }));

    this.persistState();
    return { completed: true, alreadyCompleted: false };
  }

  createCustomQuest(formValue: QuestFormValue): Quest {
    const now = new Date().toISOString();
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    const newQuest: Quest = {
      id,
      title: formValue.title.trim(),
      description: formValue.description.trim(),
      category: formValue.category,
      duration: Number(formValue.duration),
      difficulty: formValue.difficulty,
      materials: formValue.materials.map((item) => item.trim()).filter(Boolean),
      instructions: formValue.instructions.map((item) => item.trim()).filter(Boolean),
      createdAt: now,
      type: 'custom',
    };

    this._customQuests.update((list) => [newQuest, ...list]);
    this.persistState();
    return newQuest;
  }

  updateCustomQuest(id: string, formValue: QuestFormValue): Quest | null {
    const existing = this._customQuests().find((quest) => quest.id === id);
    if (!existing) {
      // Built-in quests cannot be edited
      return null;
    }

    const updated: Quest = {
      ...existing,
      title: formValue.title.trim(),
      description: formValue.description.trim(),
      category: formValue.category,
      duration: Number(formValue.duration),
      difficulty: formValue.difficulty,
      materials: formValue.materials.map((item) => item.trim()).filter(Boolean),
      instructions: formValue.instructions.map((item) => item.trim()).filter(Boolean),
    };

    this._customQuests.update((list) =>
      list.map((quest) => (quest.id === id ? updated : quest)),
    );
    this.persistState();
    return updated;
  }

  deleteCustomQuest(id: string): boolean {
    const existing = this._customQuests().find((quest) => quest.id === id);
    if (!existing) {
      // Prevent deleting built-in sample activities
      return false;
    }

    this._customQuests.update((list) => list.filter((quest) => quest.id !== id));
    this._savedQuestIds.update((ids) => ids.filter((savedId) => savedId !== id));

    this._savedDates.update((dates) => {
      const next = { ...dates };
      delete next[id];
      return next;
    });

    this._questStatuses.update((statuses) => {
      const next = { ...statuses };
      delete next[id];
      return next;
    });

    this._completionDates.update((dates) => {
      const next = { ...dates };
      delete next[id];
      return next;
    });

    this.persistState();
    return true;
  }

  getRandomQuest(excludeId?: string): QuestView | null {
    const uncompleted = this.allQuests().filter((quest) => quest.status !== 'completed');
    if (uncompleted.length === 0) {
      return null;
    }

    const pool =
      excludeId && uncompleted.length > 1
        ? uncompleted.filter((quest) => quest.id !== excludeId)
        : uncompleted;

    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex];
  }

  private questExists(id: string): boolean {
    return (
      DEFAULT_QUESTS.some((quest) => quest.id === id) ||
      this._customQuests().some((quest) => quest.id === id)
    );
  }

  private hydrateFromStorage(): void {
    const saved = this.storage.getItem<Partial<PersistedQuestState>>(QUEST_STORAGE_KEY);
    if (!saved || typeof saved !== 'object') {
      this.applyState(EMPTY_STATE);
      return;
    }

    const customQuests = Array.isArray(saved.customQuests)
      ? saved.customQuests.filter((item): item is Quest => this.isValidCustomQuest(item))
      : [];

    const validIds = new Set([
      ...DEFAULT_QUESTS.map((q) => q.id),
      ...customQuests.map((q) => q.id),
    ]);

    const savedQuestIds = Array.isArray(saved.savedQuestIds)
      ? Array.from(new Set(saved.savedQuestIds.filter((id): id is string => typeof id === 'string' && validIds.has(id))))
      : [];

    const savedDates: Record<string, string> = {};
    if (saved.savedDates && typeof saved.savedDates === 'object') {
      for (const [id, date] of Object.entries(saved.savedDates)) {
        if (validIds.has(id) && typeof date === 'string') {
          savedDates[id] = date;
        }
      }
    }

    const questStatuses: Record<string, QuestStatus> = {};
    if (saved.questStatuses && typeof saved.questStatuses === 'object') {
      for (const [id, status] of Object.entries(saved.questStatuses)) {
        if (
          validIds.has(id) &&
          (status === 'not_started' || status === 'in_progress' || status === 'completed')
        ) {
          questStatuses[id] = status;
        }
      }
    }

    const completionDates: Record<string, string> = {};
    if (saved.completionDates && typeof saved.completionDates === 'object') {
      for (const [id, date] of Object.entries(saved.completionDates)) {
        if (validIds.has(id) && typeof date === 'string') {
          completionDates[id] = date;
        }
      }
    }

    this.applyState({
      savedQuestIds,
      savedDates,
      questStatuses,
      completionDates,
      customQuests,
    });
  }

  private applyState(state: PersistedQuestState): void {
    this._savedQuestIds.set(state.savedQuestIds);
    this._savedDates.set(state.savedDates);
    this._questStatuses.set(state.questStatuses);
    this._completionDates.set(state.completionDates);
    this._customQuests.set(state.customQuests);
  }

  private persistState(): void {
    const payload: PersistedQuestState = {
      savedQuestIds: this._savedQuestIds(),
      savedDates: this._savedDates(),
      questStatuses: this._questStatuses(),
      completionDates: this._completionDates(),
      customQuests: this._customQuests(),
    };
    this.storage.setItem(QUEST_STORAGE_KEY, payload);
  }

  private isValidCustomQuest(candidate: unknown): candidate is Quest {
    if (!candidate || typeof candidate !== 'object') {
      return false;
    }
    const q = candidate as Record<string, unknown>;
    return (
      typeof q['id'] === 'string' &&
      typeof q['title'] === 'string' &&
      typeof q['description'] === 'string' &&
      typeof q['category'] === 'string' &&
      q['category'] in CATEGORY_MAP &&
      typeof q['duration'] === 'number' &&
      q['duration'] > 0 &&
      (q['difficulty'] === 'Easy' || q['difficulty'] === 'Medium' || q['difficulty'] === 'Hard') &&
      Array.isArray(q['materials']) &&
      Array.isArray(q['instructions']) &&
      typeof q['createdAt'] === 'string' &&
      q['type'] === 'custom'
    );
  }

  private getLocalDateKey(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private hashString(value: string): number {
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
      hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
    }
    return hash;
  }

  private getMotivationalCopy(
    totalCompleted: number,
    completionRatio: number,
  ): { message: string; subtext: string } {
    if (totalCompleted === 0) {
      return {
        message: "You're just getting started. Keep exploring!",
        subtext: 'Pick a quick 15-minute quest today to spark your momentum.',
      };
    }
    if (totalCompleted <= 2) {
      return {
        message: 'Great first steps! Curiosity looks good on you.',
        subtext: 'Every tiny adventure adds a fresh memory to your week.',
      };
    }
    if (totalCompleted <= 6 || completionRatio < 60) {
      return {
        message: "Nice work! You're building a habit of trying new things.",
        subtext: 'Branch into a new category to keep your streak playful.',
      };
    }
    return {
      message: 'Look at you go! Your curiosity is unstoppable.',
      subtext: 'You are turning ordinary free time into something genuinely memorable.',
    };
  }
}
