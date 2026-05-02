import { Routes } from '@angular/router';
import { ArchitecturePage } from './pages/architecture/architecture';

export const routes: Routes = [
  {
    path: '',
    component: ArchitecturePage,
    title: 'Resinter Construcción',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
