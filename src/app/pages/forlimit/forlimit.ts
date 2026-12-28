import { Allpending } from './../../core/services/allpending';
import { CommonModule } from '@angular/common';
import { Onboardingstatus } from '../../shared/models/onboardingstatus';
import { Component, computed, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { SearchPipe } from '../../shared/pipes/search-pipe';
import { Auth } from '../../core/services/auth';
import { Item } from '../../shared/models/client';

@Component({
  imports: [TranslatePipe,RouterLink,CommonModule,FormsModule,SearchPipe],
  selector: 'app-forlimit',
  styleUrl: './forlimit.css',
  templateUrl: './forlimit.html',
})
export class Forlimit implements OnInit {
  constructor(private allpending:Allpending,private auth:Auth){}
  
  onboardingstatus = Onboardingstatus;
  sortDirection = signal<number | null>(null);
  selectedStatus = signal<number | null>(null);
  pageIndex = signal(1);
  pageSize = 10;
  Clients = signal<Item[]>([]);
  allClients =signal<Item[]>([]);
  serchTerm =signal<string>('')
  // totalPages = computed(() => Math.ceil(this.totalCount() / this.pageSize));
  ngOnInit(): void {
    this.getAllFullLimit();
  }

  getAllFullLimit(){
    const riskId = this.auth.riskId();
    if(!riskId){
      return
    }
    this.allpending.getOnboardingRequests(this.selectedStatus(),this.sortDirection(),2,this.pageIndex(),this.pageSize).subscribe({
      next:(res)=>{
        console.log(res);
        this.Clients.set(res.content.items);
        this.allClients.set(res.content.items);
        console.log(this.Clients());

        


        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

  changeAscending(direction:number){
    this.sortDirection.set(direction);
    this.getAllFullLimit()
  }

  changeStatus(e:Event){
  const value = (e.target as HTMLSelectElement).value;

  if (value === '') {
    this.selectedStatus.set(null);
    this.Clients.set(this.allClients());
    return;
  }

  const status = Number(value);

  this.selectedStatus.set(status);

  this.Clients.set(
    this.allClients().filter(
      item => item.onboardingStatus === status
    )
  );
  }

  statusLabel :Record<number,string> ={
    [Onboardingstatus.pendingOnClient]:'pendingOnClient',
    [Onboardingstatus.PendingApprovalOnSystem]:'PendingApprovalOnSystem',
    [Onboardingstatus.Approved]:'Approved'
  }

  statusOptions = Object.entries(Onboardingstatus)
  .filter(([key])=>isNaN(Number(key)))
  .map(([key,value])=>({
    value : Number(value),
    label:this.statusLabel[Number(value)] ?? key
  }))

}
