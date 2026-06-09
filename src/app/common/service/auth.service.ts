import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { BehaviorSubject, map, Observable, throwError } from "rxjs";
import { UserModel } from "../models/user.model";
import { LoginPayload } from "../models/login.model";
import { ErrorModel } from "../models/error.model";

@Injectable({
    providedIn: "root"
})
export class AuthService{
    api = "https://localhost:7000/api"
    http = inject(HttpClient);
    private user: BehaviorSubject<UserModel> = new BehaviorSubject<UserModel>({accessToken:null,
        userId: null,
        firstName: null,
        lastName: null,
        role: null,
        expiresAt: null
    } )
    
    isLoggedIn(): Observable<UserModel>{
        if(!this.user.value.accessToken){
            if(localStorage.getItem("authToken")){
                const expiryUtc = localStorage.getItem("expiresAt") ?? "";

                const expiryDate = new Date(expiryUtc);
                const nowUtc = new Date();

                const diffMs = expiryDate.getTime() - nowUtc.getTime();

                const diffMinutes = Math.floor(diffMs / 1000 / 60);
                if(diffMinutes > 0){
                    let user: UserModel = {
                        accessToken: localStorage.getItem("authToken") ,
                        userId: Number(localStorage.getItem("userId")) ,
                        firstName: localStorage.getItem("firstName") ,
                        lastName: localStorage.getItem("lastName") ,
                        role: localStorage.getItem("role"),
                        expiresAt: Number(localStorage.getItem("expiresAt")) 
                    };
                    this.user.next(user);
                }
                else{
                    this.user.next({accessToken:null,
                        userId: null,
                        firstName: null,
                        lastName: null,
                        role: null,
                        expiresAt: null
                    });
                    localStorage.removeItem("authToken");
                    localStorage.removeItem("userId");
                    localStorage.removeItem("firstName");
                    localStorage.removeItem("lastName");
                    localStorage.removeItem("role");
                    localStorage.removeItem("expiresAt");
                }
            }
        }
        return this.user.asObservable();
    }

    a$ = this.user.asObservable();

    login(payload: LoginPayload): Observable<UserModel | ErrorModel>{
        return this.http.post(this.api + "/authentication/login", payload).pipe(
            map((data: any) => {
                console.log("Api Data: ", data)
                if(data.accessToken){
                    let user = {
                        accessToken:data.accessToken,
                        userId: data.userId,
                        firstName: data.firstName,
                        lastName: data.lastName,
                        role: data.role,
                        expiresAt: data.expiresAt
                    };
                    localStorage.setItem("authToken",data.accessToken);
                    localStorage.setItem("userId",data.userId);
                    localStorage.setItem("firstName",data.firstName);
                    localStorage.setItem("lastName",data.lastName);
                    localStorage.setItem("role",data.role);
                    localStorage.setItem("expiresAt",data.expiresAt);
                    this.user.next(user);
                    return user; 
                }
                throw {
                    ErrorMessage: "Token is invalid"
                } as ErrorModel;
            })
        )    
    }

    logout(){
        localStorage.removeItem("authToken");

    }
}