import { Allpending } from './../../core/services/allpending';
import { Component, computed, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink,TranslatePipe],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit{
  constructor(private auth: Auth, private router: Router,private allpending:Allpending) {}


  ngOnInit(): void {
    this.totalCount();
  }

  totalCount = computed(()=>this.allpending.count())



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
