import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () =>
        import('./features/resumen-regional/resumen-regional.routes').then(m => m.DEPARTAMENTO_ROUTES)
    }
];
