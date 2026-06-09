import { Component } from '@angular/core';
import { AuthService } from '../../common/service/auth.service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(private authService: AuthService){}
  clickAdmin(){
    this.authService.temp().subscribe(() =>{
      console.log("Admin pass");
    })
  }
}
