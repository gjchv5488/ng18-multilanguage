import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'hero',
    loadComponent: () =>
      import('./pages/hero-page/hero-page').then(m => m.HeroPage)
  },
  {
    path: 'villain',
    loadComponent: () =>
      import('./pages/villain-page/villain-page').then(m => m.VillainPage)
  },
    {
    path: '**',
    redirectTo: 'hero',
  },
];
