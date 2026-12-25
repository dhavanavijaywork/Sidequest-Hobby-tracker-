import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { Router } from '@angular/router';
import { QuestService } from '../../../core/services/quest.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.css',
})
export class TopbarComponent {
  private readonly questService = inject(QuestService);
  private readonly router = inject(Router);

  readonly pageTitle = input<string>('Discover');
  readonly menuToggle = output<void>();

  protected readonly searchQuery = this.questService.searchQuery;
  protected readonly greeting = this.computeGreeting();

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.questService.setSearchQuery(value);
  }

  onSearchSubmit(event: Event): void {
    event.preventDefault();
    if (!this.router.url.startsWith('/discover')) {
      this.router.navigate(['/discover']);
    }
  }

  clearSearch(inputEl: HTMLInputElement): void {
    inputEl.value = '';
    this.questService.clearSearch();
    inputEl.focus();
  }

  private computeGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) {
      return 'Good morning, Maya';
    }
    if (hour < 17) {
      return 'Good afternoon, Maya';
    }
    return 'Good evening, Maya';
  }
}
