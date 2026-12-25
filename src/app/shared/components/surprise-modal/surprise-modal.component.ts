import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { CATEGORY_MAP } from '../../../data/quest-data';
import { QuestView } from '../../../models/quest.model';
import { DurationPipe } from '../../pipes/duration.pipe';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-surprise-modal',
  standalone: true,
  imports: [IconComponent, DurationPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'close.emit()',
  },
  templateUrl: './surprise-modal.component.html',
  styleUrl: './surprise-modal.component.css',
})
export class SurpriseModalComponent {
  readonly quest = input<QuestView | null>(null);

  readonly close = output<void>();
  readonly reroll = output<void>();
  readonly saveClicked = output<string>();
  readonly viewDetails = output<string>();

  protected readonly categoryMeta = computed(() => {
    const q = this.quest();
    return q ? CATEGORY_MAP[q.category] : null;
  });
}
