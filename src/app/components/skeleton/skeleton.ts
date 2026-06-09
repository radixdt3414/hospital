import { Component, signal } from '@angular/core';
import { Navbar } from "./navbar/navbar";
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../common/service/auth.service';
import { Login } from "../authentication/login/login";
import { UserModel } from '../../common/models/user.model';

@Component({
  selector: 'app-skeleton',
  imports: [Navbar, RouterOutlet, Login],
  templateUrl: './skeleton.html',
  styleUrl: './skeleton.css',
})
export class Skeleton {
  constructor(private authService: AuthService){
    this.authService.isLoggedIn().subscribe((data: UserModel) =>{
      console.log("Access token: ",  data.accessToken)
      this.isLoggedIn.update(() => data.accessToken != null);
    })  
    // this.isLoggedIn.update(() => this.authService.isLoggedIn());
  }
  isLoggedIn = signal(false);
}
