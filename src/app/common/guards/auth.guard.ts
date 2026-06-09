import { inject, Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot, UrlTree } from "@angular/router";
import { AuthService } from "../service/auth.service";
import { map, Observable, of, take } from "rxjs";
import { UserModel } from "../models/user.model";


export const CanActivateGuardFN: CanActivateFn  = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<UrlTree | boolean>=>{
    let authService = inject(AuthService);
    let router = inject(Router);
    return authService.isLoggedIn()
        .pipe(
            take(1),
            map((data: UserModel) => {
                if(!data.accessToken){
                    return router.createUrlTree(['/login'])
                }
                return true;
        }));  
}