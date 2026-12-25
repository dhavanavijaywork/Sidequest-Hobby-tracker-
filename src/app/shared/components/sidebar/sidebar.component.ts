import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { QuestService } from '../../../core/services/quest.service';
import { IconComponent } from '../icon/icon.component';

interface NavItem {
  label: string;
  route: string;
  icon: string;
  badgeKey?: 'saved' | 'completed' | 'custom';
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  private readonly questService = inject(QuestService);

  readonly isOpen = input<boolean>(false);
  readonly closeMobile = output<void>();

  protected readonly savedCount = () => this.questService.savedQuests().length;
  protected readonly completedCount = () => this.questService.completedQuests().length;
  protected readonly customCount = () => this.questService.customQuests().length;

  protected readonly navItems: NavItem[] = [
    { label: 'Discover', route: '/discover', icon: 'compass' },
    { label: 'My Quests', route: '/my-quests', icon: 'bookmark', badgeKey: 'saved' },
    { label: 'Completed', route: '/completed', icon: 'check-circle', badgeKey: 'completed' },
    { label: 'My Creations', route: '/my-creations', icon: 'plus-circle', badgeKey: 'custom' },
    { label: 'Progress', route: '/progress', icon: 'bar-chart' },
  ];

  getBadgeCount(key?: NavItem['badgeKey']): number {
    switch (key) {
      case 'saved':
        return this.savedCount();
      case 'completed':
        return this.completedCount();
      case 'custom':
        return this.customCount();
      default:
        return 0;
    }
  }

  onNavClick(): void {
    this.closeMobile.emit();
  }
}
