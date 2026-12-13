import { Routes } from '@angular/router';
import { LegacyView } from './legacy-directives/legacy-view/legacy-view';
import { ModernView } from './v21-modern/modern-view/modern-view';

export const routes: Routes = [
    { path: '', redirectTo: 'modern', pathMatch: 'full' },
  { path: 'modern', component: ModernView },
  { path: 'legacy', component: LegacyView }
];
