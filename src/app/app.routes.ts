import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'discover',
      },
      {
        path: 'discover',
        loadComponent: () =>
          import('./features/discover/discover.component').then((m) => m.DiscoverComponent),
        data: { title: 'Discover' },
      },
      {
        path: 'my-quests',
        loadComponent: () =>
          import('./features/my-quests/my-quests.component').then((m) => m.MyQuestsComponent),
        data: { title: 'My Quests' },
      },
      {
        path: 'quests/:id',
        loadComponent: () =>
          import('./features/quest-details/quest-details.component').then(
            (m) => m.QuestDetailsComponent,
          ),
        data: { title: 'Quest Details' },
      },
      {
        path: 'completed',
        loadComponent: () =>
          import('./features/completed/completed.component').then((m) => m.CompletedComponent),
        data: { title: 'Completed' },
      },
      {
        path: 'my-creations',
        loadComponent: () =>
          import('./features/my-creations/my-creations.component').then(
            (m) => m.MyCreationsComponent,
          ),
        data: { title: 'My Creations' },
      },
      {
        path: 'progress',
        loadComponent: () =>
          import('./features/progress/progress.component').then((m) => m.ProgressComponent),
        data: { title: 'Progress' },
      },
      {
        path: '**',
        redirectTo: 'discover',
      },
    ],
  },
];
