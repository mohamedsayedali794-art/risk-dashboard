import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Dropdown, initFlowbite } from 'flowbite';
import { Auth } from '../../../core/services/auth';
import { Btnlang } from '../btnlang/btnlang';

@Component({
  imports: [RouterLink],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar implements AfterViewInit , OnInit {
  constructor(private auth:Auth, private router:Router) {}
 
  userdata : any = null;
  userName !: string;
  usertype !:string

  ngOnInit(): void {
    const user = localStorage.getItem('user')

  if (user) {
    this.userdata = JSON.parse(user);
    this.userName = this.userdata.fullName;
    this.usertype = this.userdata.type

  }
  }



  ngAfterViewInit(): void {
    initFlowbite();
  }


  logout(): void {
  this.auth.signOut().subscribe({
    next: () => this.clearSession(),
    error: () => this.clearSession(),   
  });
}

private clearSession(): void {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  this.router.navigate(['/auth/login']);
}




}
