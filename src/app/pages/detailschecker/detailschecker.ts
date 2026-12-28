import { ActivatedRoute, RouterLink } from '@angular/router';
import { Component, OnInit, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { Checkerservices } from '../../core/services/checkerservices';
import { Content } from '../../shared/models/pending-action';
import { ActionType, LimitType, ProductType } from '../../shared/models/onboardingstatus';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';


@Component({
  imports: [RouterLink, DatePipe, TranslatePipe, FormsModule,ReactiveFormsModule],
  selector: 'app-detailschecker',
  styleUrl: './detailschecker.css',
  templateUrl: './detailschecker.html',
})
export class Detailschecker implements OnInit {
  constructor(private activatedRoute:ActivatedRoute,private checkerservices:Checkerservices,private fb:FormBuilder){}
  requestId!:string 
  actionType =ActionType
  formClient = signal<Content|null>(null)
  showAddNoteModal = false
  formAddNote !:FormGroup;
  limitType=LimitType
  productType = ProductType

  labelAction:Record<number,string>={
    [this.actionType.AddQuestion]:'AddQuestion',
    [this.actionType.Approve]:'Approve',
    [this.actionType.Reject]:'Reject'
  }

  labelLimitType:Record<number,string>={
    [this.limitType.InstantLimit]:'InstantLimit',
    [this.limitType.FullLimit]:'FullLimit'
  }

  labelProductType: Record<number,string>={
    [this.productType.Corporatre]:'Corporatre',
    [this.productType.WhiteGoods]:'WhiteGoods'
  }


  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((param)=>{  
      this.requestId = param.get('id')!;

    })
    console.log(this.requestId);
    this.getSingleClient()

    this.formAddNote = this.fb.group({
      isApproved:[null],
      notes:['']
    })
    
    
  }
  
  get f(){
  return  this.formAddNote.controls
  }

  submitNote(){
    if(this.formAddNote.invalid){
      return this.formAddNote.markAllAsTouched()
    }
    this.checkerservices.addNoteChecker(this.requestId,this.formAddNote.value).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.formAddNote.reset();
        this.closeAddNoteModal();
        alert(res.isSuccess);
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

  getSingleClient(){
    this.checkerservices.getSingleClientAction(this.requestId).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.formClient.set(res.content)
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

 closeAddNoteModal(){
  this.showAddNoteModal = false
  this.formAddNote.reset()
 }

 openNotechecker(){
  this.showAddNoteModal = true
  

 }

    
 
}
