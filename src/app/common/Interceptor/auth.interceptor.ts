import { HttpEvent, HttpHandler, HttpHandlerFn, HttpInterceptor, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";


export const AuthInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) =>{
    let token = localStorage.getItem("authToken");
            console.log("url: ",req.url)
            if(!req.url.includes("login")){
                console.log("Authentication: ",token)
                const clonedReq = req.clone({
                    headers: req.headers.append("Authorization", "Bearer " +  token)
                })
                return next(clonedReq);
            }

    return next(req);
}