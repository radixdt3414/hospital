import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../common/service/auth.service';
import { LoginPayload } from '../../../common/models/login.model';
import { ErrorModel } from '../../../common/models/error.model';
import { UserModel } from '../../../common/models/user.model';
import { Router } from '@angular/router';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatButton ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(private authService: AuthService, private router: Router){}
  loginForm = new FormGroup({
    username : new FormControl("", Validators.required),
    password : new FormControl("", Validators.required)
  })

  submitLoginForm(){ 
    console.log(this.loginForm.valid);
    console.log(this.loginForm);
    if(this.loginForm.valid){
      let loginVal = this.loginForm.getRawValue();
      console.log("val:" + JSON.stringify(loginVal))
      let loginPayload: LoginPayload = {
        username: loginVal.username ?? "",
        password: loginVal.password?? ""
      }
      this.authService.login(loginPayload).subscribe({
        next: (data: UserModel | ErrorModel)=>{
          if("accessToken" in data && data["accessToken"]){
            this.router.navigate(["home"])
          }
        },
        error: (err: ErrorModel)=>{
          console.log("Authentication failed!", err.ErrorMessage);
        }
      })
    }
  }
}
