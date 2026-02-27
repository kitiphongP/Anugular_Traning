import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:"",
        loadComponent: () => import('./features/pages/main.component').then(
            (m) => m.MainComponent)
    }
];
