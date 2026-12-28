
import { Content } from '../../shared/models/client';
import { Checkerservices } from './../../core/services/checkerservices';
import { Component, OnInit, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SearchPipe } from '../../shared/pipes/search-pipe';
import { DatePipe } from '@angular/common';
import { PendingAction } from '../../shared/models/pending-action';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ActionType, LimitType, Onboardingstatus } from '../../shared/models/onboardingstatus';
import { endWith } from 'rxjs';
import { Navbar } from '../../shared/components/navbar/navbar';

@Component({
  imports: [TranslatePipe, SearchPipe, DatePipe, FormsModule, RouterLink,Navbar],
  selector: 'app-checker',
  styleUrl: './checker.css',
  templateUrl: './checker.html',
})
export class Checker implements OnInit{
  constructor(private checkerservices:Checkerservices){}
  clients = signal<PendingAction[]>([]);
  allClientStatus = signal<PendingAction[]>([])
  selectStatus = signal<number|null>(null)
  totalCount = signal(0);
    statusActionType = ActionType;
    onboardingstatus = Onboardingstatus;
    limitType = LimitType;
  
  ngOnInit(): void {
    this.getpendingAction()
  }
  searchTerm=signal<string>('')
  selectAscending = signal<number|null>(null)

 

  getpendingAction(){
    this.checkerservices.getallPendingAction(this.selectStatus(),this.selectAscending()).subscribe({
      next:(res)=>{
        console.log(res);
        this.clients.set(res.content.items)
        this.allClientStatus.set(res.content.items)
        this.totalCount.set(res.content.totalCount);
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }
   ActionTypeLabel:Record<number,string>={
    [ActionType.AddQuestion]:'AddQuestion',
    [ActionType.Approve]:'Approve',
    [ActionType.Reject]:'Reject'
  }

  limitTypeLabel : Record<number,string>={
    [this.limitType.InstantLimit]:'InstantLimit',
    [this.limitType.FullLimit]:'FullLimit'
  }

  // labelStatus:Record<number,string>={
  //   [this.onboardingstatus.pendingOnClient]:'pendingOnClient',
  //   [this.onboardingstatus.PendingApprovalOnSystem]:'PendingApprovalOnSystem',
  //   [this.onboardingstatus.Approved]:'Approved',
  //   [this.onboardingstatus.Rejected]:'Rejected',
  //   [this.onboardingstatus.InProgress]:'InProgress'
  // }


  statusOptions = Object.entries(ActionType)
  .filter(([key])=>isNaN(Number(key)))
  .map(([key,value])=>({
    value:Number(value),
    label:this.ActionTypeLabel[Number(value)] ?? key

  }))

  changeStatus(e:Event){
    const value = (e.target as HTMLSelectElement).value;

    if(value === ''){
      this.selectStatus.set(null)
      this.clients.set(this.allClientStatus());
    return
    }

    const status = Number(value);
    this.selectStatus.set(status);
    this.clients.set(
      this.allClientStatus().filter(item=>
        item.actionType === status
      )
    )
    


  }

  changeAscending(e:number){
    this.selectAscending.set(e)
    this.getpendingAction()

  }

}
