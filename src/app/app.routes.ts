import { Routes } from '@angular/router';
import { CanActivateGuardFN } from './common/guards/auth.guard';

export const routes: Routes = [
    {
        path: "",
        redirectTo: "home",
        pathMatch: "full"
    },
    {
        path: "home",
        loadComponent: () => import("./components/home/home").then(m => m.Home),
        canActivate: [CanActivateGuardFN]
    }
];
