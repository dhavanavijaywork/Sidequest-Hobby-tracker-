import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CategoryMeta, QuestCategory } from '../../../models/quest.model';
import { HighlightDirective } from '../../directives/highlight.directive';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-category-card',
  standalone: true,
  imports: [IconComponent, HighlightDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './category-card.component.html',
  styleUrl: './category-card.component.css',
})
export class CategoryCardComponent {
  readonly category = input.required<CategoryMeta>();
  readonly count = input<number>(0);
  readonly active = input<boolean>(false);

  readonly selectCategory = output<QuestCategory>();

  onSelect(): void {
    this.selectCategory.emit(this.category().name);
  }
}
