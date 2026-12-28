import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Onboardingstatus } from '../../shared/models/onboardingstatus';
import { Allpending } from '../../core/services/allpending';
import { Auth } from '../../core/services/auth';
import { Item } from '../../shared/models/client';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SearchPipe } from '../../shared/pipes/search-pipe';

@Component({
  imports: [TranslatePipe,RouterLink,FormsModule,CommonModule,SearchPipe],
  selector: 'app-instance',
  styleUrl: './instance.css',
  templateUrl: './instance.html',
})
export class Instance implements OnInit {

  constructor(private allpending:Allpending, private auth:Auth){}

  sortDirection = signal<number | null>(null);
  selectedStatus = signal<number | null>(null);
  pageIndex = signal(1);
  pageSize = 10;
  Clients = signal<Item[]>([]);
  allClients = signal<Item[]>([]);
  serchTerm =signal<string>('')


  ngOnInit(): void {
    this.getAllInstant();
    
  }


  getAllInstant(){
  const riskId = this.auth.riskId()

  if(!riskId)return;
    this.allpending.getOnboardingRequests(this.selectedStatus(),this.sortDirection(),1,this.pageIndex(),this.pageSize).subscribe({
      next:(res)=>{
        console.log(res);
        this.Clients.set(res.content.items);
        this.allClients.set(res.content.items);
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }


   changeAscending(direction:number){
    this.sortDirection.set(direction);
    this.getAllInstant()
  }


   onboardingstatus = Onboardingstatus

   changeStatus(e:Event){
    const value = (e.target as HTMLSelectElement).value;
    if(value === ''){
      this.selectedStatus.set(null);
      this.Clients.set(this.allClients())
      return
    }
    const status = Number(value)
    this.selectedStatus.set(status)

    this.Clients.set(
      this.allClients().filter(item=>
        item.onboardingStatus === status
      )
    )


   }

   statuslabel : Record<number,string> = {
    [Onboardingstatus.pendingOnClient]:'pendingOnClient',
    [Onboardingstatus.PendingApprovalOnSystem]:'PendingApprovalOnSystem'
   }

  statusOptions = Object.entries(Onboardingstatus)
  .filter(([key])=>isNaN(Number(key)))
  .map(([key,value])=>({
    value:Number(value),
    label:this.statuslabel[Number(value)] ?? key
  }))
}
