import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { QuestService } from '../../core/services/quest.service';
import { ToastService } from '../../core/services/toast.service';
import { CATEGORY_MAP, DIFFICULTY_OPTIONS, QUEST_CATEGORIES } from '../../data/quest-data';
import { Difficulty, QuestCategory, QuestView } from '../../models/quest.model';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { DurationPipe } from '../../shared/pipes/duration.pipe';

function nonBlankValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  return value.length > 0 ? null : { blank: true };
}

function minTrimmedLengthValidator(min: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();
    if (value.length === 0) {
      return null; // Let required handle empty
    }
    return value.length >= min ? null : { minlength: { requiredLength: min, actualLength: value.length } };
  };
}

@Component({
  selector: 'app-my-creations',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    DatePipe,
    IconComponent,
    DurationPipe,
    EmptyStateComponent,
    ConfirmationDialogComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './my-creations.component.html',
  styleUrl: './my-creations.component.css',
})
export class MyCreationsComponent {
  private readonly fb = inject(FormBuilder);
  private readonly questService = inject(QuestService);
  private readonly toastService = inject(ToastService);

  protected readonly categories = QUEST_CATEGORIES;
  protected readonly difficulties = DIFFICULTY_OPTIONS;
  protected readonly customQuests = this.questService.customQuestViews;

  protected readonly formVisible = signal(false);
  protected readonly editingQuestId = signal<string | null>(null);
  protected readonly pendingDeleteQuest = signal<QuestView | null>(null);
  protected readonly submitted = signal(false);

  protected readonly questForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, nonBlankValidator, minTrimmedLengthValidator(3)]],
    description: ['', [Validators.required, nonBlankValidator]],
    category: ['' as QuestCategory | '', [Validators.required]],
    duration: [20, [Validators.required, Validators.min(1)]],
    difficulty: ['' as Difficulty | '', [Validators.required]],
    materialsText: [''],
    instructionsText: ['', [Validators.required, nonBlankValidator]],
  });

  getCategoryMeta(category: QuestCategory) {
    return CATEGORY_MAP[category];
  }

  openCreateForm(): void {
    this.editingQuestId.set(null);
    this.resetForm();
    this.formVisible.set(true);
  }

  openEditForm(quest: QuestView): void {
    this.editingQuestId.set(quest.id);
    this.submitted.set(false);
    this.questForm.setValue({
      title: quest.title,
      description: quest.description,
      category: quest.category,
      duration: quest.duration,
      difficulty: quest.difficulty,
      materialsText: quest.materials.join('\n'),
      instructionsText: quest.instructions.join('\n'),
    });
    this.formVisible.set(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelForm(): void {
    this.formVisible.set(false);
    this.editingQuestId.set(null);
    this.resetForm();
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.questForm.invalid) {
      this.questForm.markAllAsTouched();
      return;
    }

    const raw = this.questForm.getRawValue();
    const materials = this.parseLines(raw.materialsText, true);
    const instructions = this.parseLines(raw.instructionsText, false);

    const payload = {
      title: raw.title,
      description: raw.description,
      category: raw.category as QuestCategory,
      duration: Number(raw.duration),
      difficulty: raw.difficulty as Difficulty,
      materials,
      instructions,
    };

    const editingId = this.editingQuestId();
    if (editingId) {
      const updated = this.questService.updateCustomQuest(editingId, payload);
      if (updated) {
        this.toastService.show(`Updated "${updated.title}"!`, 'success');
      }
    } else {
      const created = this.questService.createCustomQuest(payload);
      this.toastService.show(`Created "${created.title}"! It's now live everywhere.`, 'success');
    }

    this.cancelForm();
  }

  requestDelete(quest: QuestView): void {
    this.pendingDeleteQuest.set(quest);
  }

  deleteMessage(title: string): string {
    return `Are you sure you want to delete "${title}"? This will also remove it from your saved list and progress history.`;
  }

  cancelDelete(): void {
    this.pendingDeleteQuest.set(null);
  }

  confirmDelete(): void {
    const target = this.pendingDeleteQuest();
    if (!target) return;

    if (this.questService.deleteCustomQuest(target.id)) {
      this.toastService.show(`Deleted "${target.title}".`, 'info');
      if (this.editingQuestId() === target.id) {
        this.cancelForm();
      }
    }
    this.pendingDeleteQuest.set(null);
  }

  isFieldInvalid(name: keyof typeof this.questForm.controls): boolean {
    const control = this.questForm.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  private resetForm(): void {
    this.submitted.set(false);
    this.questForm.reset({
      title: '',
      description: '',
      category: '',
      duration: 20,
      difficulty: '',
      materialsText: '',
      instructionsText: '',
    });
  }

  private parseLines(text: string, allowCommaSplit: boolean): string[] {
    if (!text.trim()) {
      return [];
    }
    const splitter = allowCommaSplit ? /[\n,]+/ : /\n+/;
    return text
      .split(splitter)
      .map((line) => line.replace(/^\d+[.)]\s*/, '').trim())
      .filter(Boolean);
  }
}
