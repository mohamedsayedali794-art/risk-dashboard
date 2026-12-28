import { Onboardingstatus } from '../../shared/models/onboardingstatus';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink,TranslatePipe],
  selector: 'app-corporate',
  styleUrl: './corporate.css',
  templateUrl: './corporate.html',
})
export class Corporate {

  onboardingstatus = Onboardingstatus

  changeStatus(e:Event){}

  statuslabel :Record<number,string>={
    [Onboardingstatus.pendingOnClient]:'pendingOnClient',
    [Onboardingstatus.PendingApprovalOnSystem]:'PendingApprovalOnSystem',
    [Onboardingstatus.Approved]:'Approved'
  }

  statusOptions = Object.entries(Onboardingstatus)
  .filter(([key])=>isNaN(Number(key)))
  .map(([key,value])=>({
    value:Number(value),
    label:this.statuslabel[Number(value)] ?? key
  }))
}
