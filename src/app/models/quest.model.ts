export type QuestCategory =
  | 'Creativity'
  | 'Fitness'
  | 'Learning'
  | 'Food & Cooking'
  | 'Photography'
  | 'Exploration'
  | 'Mindfulness'
  | 'Technology';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type QuestStatus = 'not_started' | 'in_progress' | 'completed';

export type QuestType = 'default' | 'custom';

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  duration: number; // in minutes
  difficulty: Difficulty;
  materials: string[];
  instructions: string[];
  createdAt: string; // ISO date string
  type: QuestType;
}

export interface QuestView extends Quest {
  isSaved: boolean;
  status: QuestStatus;
  savedAt?: string;
  completedAt?: string;
}

export interface QuestFormValue {
  title: string;
  description: string;
  category: QuestCategory;
  duration: number;
  difficulty: Difficulty;
  materials: string[];
  instructions: string[];
}

export interface PersistedQuestState {
  savedQuestIds: string[];
  savedDates: Record<string, string>;
  questStatuses: Record<string, QuestStatus>;
  completionDates: Record<string, string>;
  customQuests: Quest[];
}

export interface CategoryMeta {
  name: QuestCategory;
  description: string;
  icon: string;
  accentColor: string;
  softBg: string;
}

export interface CategoryStat {
  category: QuestCategory;
  icon: string;
  accentColor: string;
  softBg: string;
  completedCount: number;
  totalCount: number;
  percentage: number;
}

export interface ProgressStats {
  totalSaved: number;
  totalCompleted: number;
  totalInProgress: number;
  totalTimeMinutes: number;
  completionRatio: number; // 0 to 100
  categoryBreakdown: CategoryStat[];
  recentCompleted: QuestView[];
  motivationalMessage: string;
  motivationalSubtext: string;
}

export type SortOption = 'recent' | 'duration' | 'difficulty';
export type StatusFilter = 'all' | QuestStatus;
export type DurationFilter = 'all' | 15 | 30 | 60;
