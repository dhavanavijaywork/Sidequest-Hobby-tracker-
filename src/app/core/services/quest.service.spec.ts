import { TestBed } from '@angular/core/testing';
import { QUEST_STORAGE_KEY, QuestService } from './quest.service';
import { StorageService } from './storage.service';

describe('QuestService', () => {
  let service: QuestService;

  beforeEach(() => {
    window.localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuestService);
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it('loads all 24 default quests across 8 categories on initial launch', () => {
    expect(service.allQuests().length).toBe(24);
    expect(Object.keys(service.categoryCounts()).length).toBe(8);
    expect(service.categoryCounts()['Photography']).toBe(3);
  });

  it('saves a quest and prevents duplicate saved entries', () => {
    const firstSave = service.saveQuest('creat-1');
    const secondSave = service.saveQuest('creat-1');

    expect(firstSave).toBe(true);
    expect(secondSave).toBe(false);
    expect(service.savedQuests().filter((q) => q.id === 'creat-1').length).toBe(1);
    expect(service.progressStats().totalSaved).toBe(1);
  });

  it('marks a quest as completed, automatically saves it, and prevents duplicate completions', () => {
    const first = service.completeQuest('photo-1');
    const originalDate = service.getQuestById('photo-1')?.completedAt;

    const second = service.completeQuest('photo-1');

    expect(first.completed).toBe(true);
    expect(first.alreadyCompleted).toBe(false);
    expect(second.completed).toBe(false);
    expect(second.alreadyCompleted).toBe(true);

    const quest = service.getQuestById('photo-1');
    expect(quest?.isSaved).toBe(true);
    expect(quest?.status).toBe('completed');
    expect(quest?.completedAt).toBe(originalDate);
    expect(service.completedQuests().length).toBe(1);
  });

  it('does not include completed quests in Not Started or In Progress filters', () => {
    service.saveQuest('creat-1');
    service.startQuest('fit-1');
    service.completeQuest('photo-1');

    const notStarted = service.filterAndSortSavedQuests('not_started', 'recent');
    const inProgress = service.filterAndSortSavedQuests('in_progress', 'recent');
    const completed = service.filterAndSortSavedQuests('completed', 'recent');

    expect(notStarted.map((q) => q.id)).toEqual(['creat-1']);
    expect(inProgress.map((q) => q.id)).toEqual(['fit-1']);
    expect(completed.map((q) => q.id)).toEqual(['photo-1']);
  });

  it('creates and edits a custom quest and keeps all views in sync', () => {
    const created = service.createCustomQuest({
      title: 'Sketch the Sunset',
      description: 'Draw the evening clouds using pastel pencils.',
      category: 'Creativity',
      duration: 25,
      difficulty: 'Easy',
      materials: ['Sketchbook', 'Pastels'],
      instructions: ['Step outside', 'Sketch the horizon'],
    });

    expect(created.type).toBe('custom');
    expect(service.allQuests().length).toBe(25);
    expect(service.customQuests().length).toBe(1);

    const updated = service.updateCustomQuest(created.id, {
      title: 'Paint the Sunset',
      description: 'Use watercolors to capture the evening sky.',
      category: 'Creativity',
      duration: 45,
      difficulty: 'Medium',
      materials: ['Watercolors'],
      instructions: ['Wet paper', 'Blend warm tones'],
    });

    expect(updated?.title).toBe('Paint the Sunset');
    expect(service.getQuestById(created.id)?.duration).toBe(45);
    expect(service.getQuestById(created.id)?.difficulty).toBe('Medium');
  });

  it('deletes a custom quest and cleans up its saved and completion state', () => {
    const created = service.createCustomQuest({
      title: 'Write a Haiku',
      description: 'Compose a tiny poem about rain.',
      category: 'Creativity',
      duration: 10,
      difficulty: 'Easy',
      materials: [],
      instructions: ['Count 5-7-5 syllables'],
    });

    service.completeQuest(created.id);
    expect(service.progressStats().totalCompleted).toBe(1);
    expect(service.progressStats().totalSaved).toBe(1);

    const deleted = service.deleteCustomQuest(created.id);
    expect(deleted).toBe(true);
    expect(service.getQuestById(created.id)).toBeUndefined();
    expect(service.progressStats().totalCompleted).toBe(0);
    expect(service.progressStats().totalSaved).toBe(0);
  });

  it('refuses to delete built-in default quests', () => {
    const deleted = service.deleteCustomQuest('creat-1');
    expect(deleted).toBe(false);
    expect(service.getQuestById('creat-1')).toBeDefined();
  });

  it('calculates progress statistics accurately from real state', () => {
    service.saveQuest('creat-1'); // 20 min, not started
    service.startQuest('fit-1'); // 15 min, in progress
    service.completeQuest('photo-1'); // 20 min, completed
    service.completeQuest('learn-2'); // 30 min, completed

    const stats = service.progressStats();
    expect(stats.totalSaved).toBe(4);
    expect(stats.totalInProgress).toBe(1);
    expect(stats.totalCompleted).toBe(2);
    expect(stats.totalTimeMinutes).toBe(50);
    expect(stats.completionRatio).toBe(50);

    const photoStat = stats.categoryBreakdown.find((c) => c.category === 'Photography');
    expect(photoStat?.completedCount).toBe(1);
    expect(photoStat?.totalCount).toBe(3);
  });

  it('persists state across service reloads and handles invalid stored data safely', () => {
    service.completeQuest('mind-1');
    const storage = TestBed.inject(StorageService);
    expect(storage.getItem(QUEST_STORAGE_KEY)).toBeTruthy();

    // Corrupt localStorage and verify clean fallback
    window.localStorage.setItem(QUEST_STORAGE_KEY, '{invalid-json');
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const freshService = TestBed.inject(QuestService);
    expect(freshService.allQuests().length).toBe(24);
    expect(freshService.completedQuests().length).toBe(0);
  });

  it('returns the same daily quest deterministically and excludes completed quests in Surprise Me', () => {
    const dailyA = service.dailyQuest();
    const dailyB = service.dailyQuest();
    expect(dailyA?.id).toBe(dailyB?.id);

    // Complete all quests except one
    const quests = service.allQuests();
    for (let i = 0; i < quests.length - 1; i++) {
      service.completeQuest(quests[i].id);
    }

    const remaining = quests[quests.length - 1];
    expect(service.getRandomQuest()?.id).toBe(remaining.id);

    // Complete the final one
    service.completeQuest(remaining.id);
    expect(service.getRandomQuest()).toBeNull();
  });
});
