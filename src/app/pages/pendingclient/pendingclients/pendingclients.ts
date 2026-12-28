

import { Component, computed, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { Allpending } from '../../../core/services/allpending';
import { Auth } from '../../../core/services/auth';
import { Item } from '../../../shared/models/client';
import { DatePipe, NgClass }from '@angular/common';
import { Onboardingstatus } from '../../../shared/models/onboardingstatus';
import { SearchPipe } from '../../../shared/pipes/search-pipe';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';


@Component({
  imports: [RouterLink, NgClass,DatePipe,FormsModule,TranslatePipe,SearchPipe],
  selector: 'app-pendingclients',
  styleUrl: './pendingclients.css',
  templateUrl: './pendingclients.html',
})
export class Pendingclients implements OnInit{

  constructor(private allpending:Allpending,private auth:Auth) { }

  ngOnInit(): void {
  this.loadPending();
  }

  Onboardingstatus = Onboardingstatus;
  allonpendingclient!:Item[]
  allonpendingrisk!:Item[]
  searchTerm = signal<string>('');
  clients=signal<Item[]>([]);
  pageIndex = signal(1);
  pageSize = 10;
  totalCount = signal(0);
  totalPages = computed(() => Math.ceil(this.totalCount() / this.pageSize));
  allClients =signal<Item[]>([]);
   selectedStatus = signal<number | null>(null);
  sortDirection = signal<number | null>(null);
  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  statusLabel: Record<number, string> = {
    [Onboardingstatus.pendingOnClient]: 'Pending on Client',
    [Onboardingstatus.PendingApprovalOnSystem]: 'PendingApprovalOnSystem',
    [Onboardingstatus.InProgress]:'In Progress'

  };
 
statusOptions = Object.entries(Onboardingstatus)
  .filter(([key]) => isNaN(Number(key)))
  .map(([key, value]) => ({
    value: Number(value),
    label: this.statusLabel[Number(value)] ?? key
  }));

loadPending() {
  const riskId = this.auth.riskId();
  if (!riskId) return;

  this.allpending.getOnboardingRequests(this.selectedStatus(),this.sortDirection(),null,this.pageIndex(), this.pageSize).subscribe({
    next: res => {
      this.allonpendingclient = res.content.items.filter((item:Item)=> item.onboardingStatus === Onboardingstatus.pendingOnClient)
      this.allonpendingrisk =res.content.items.filter((item:Item)=>item.onboardingStatus === Onboardingstatus.PendingApprovalOnSystem)
      this.allClients.set(res.content.items);
      this.clients.set(res.content.items);
      this.totalCount.set(res.content.totalCount);
      console.log(this.clients);
      console.log(res.content);
      console.log(res.content.totalCount);
      
    },
  });
}



goTo(page: number) {
  if (page < 1 || page > this.totalPages()) return;
  this.pageIndex.set(page);
  this.loadPending();
}


changeStatus(e: Event) {
  const value = (e.target as HTMLSelectElement).value;

  if (value === '') {
    this.selectedStatus.set(null);
    this.clients.set(this.allClients());
    return;
  }

  const status = Number(value);

  this.selectedStatus.set(status);

  this.clients.set(
    this.allClients().filter(
      item => item.onboardingStatus === status
    )
  );
}

changeAscending(direction :number){
  this.sortDirection.set(direction);
  this.loadPending()

}

}