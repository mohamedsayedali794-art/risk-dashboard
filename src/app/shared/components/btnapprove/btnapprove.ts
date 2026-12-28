
import { Answer } from './../../models/pending-action';
import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnInit, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Allpending } from '../../../core/services/allpending';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnswerType } from '../../models/onboardingstatus';

@Component({
  imports: [TranslatePipe,ReactiveFormsModule,TranslatePipe],
  selector: 'app-btnapprove',
  styleUrl: './btnapprove.css',
  templateUrl: './btnapprove.html',
})
export class Btnapprove implements OnInit{
  constructor(private allpending:Allpending ,private fb : FormBuilder,private activatedRoute:ActivatedRoute,private router:Router){}
  answerType = AnswerType
  showAddQuestion = signal<boolean>(false)
  showAddAprove = signal<boolean>(false)
  showAddReject = signal<boolean>(false)
  formQuestion !: FormGroup
  onboardingId =signal<string>('');
  formMaker!: FormGroup
  openAddQuestion(){
    this.showAddQuestion.set(true)
  }

  closeAddQuestion(){
    this.showAddQuestion.set(false)

  }
  ngOnInit(): void {
   this.getOnboardingId()
    this.formQuestion = this.fb.group({
      questionText : ['',Validators.required],
      answerType:['',Validators.required],
      answerText:['',Validators.required],
      weight:[0],
      documentType : this.fb.group({
        name:[''],
        description:[''],
        isRequired: [true],

      })


    })


    this.formMaker = this.fb.group({
      isApproved : [null],
      proposedLimit:[],
      notes:["",Validators.required],
    })

  }

  get f(){
  return this.formQuestion.controls
  }

  getOnboardingId(){
    this.activatedRoute.paramMap.subscribe((param)=>{
      const onboarding = param.get('id')!;
      this.onboardingId.set(onboarding)      
    })

  }

  addQuestion(){

    if(this.formQuestion.invalid){
    return  this.formQuestion.markAllAsTouched();
    }

    this.allpending.AddquestionClient(this.onboardingId(),this.formQuestion.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.formQuestion.reset();
        this.closeAddQuestion();
        alert('Question added successfully!');
      },
      error:(err)=>{
        console.log(err);
        const errorMessage =
        err.error?.errorMessage ||
        err.error?.errors?.[0] ||
        'Something went wrong';
        this.formQuestion.reset();
        this.closeAddQuestion();
      alert(errorMessage);
    
      }

    })
  }

   answerTypeLabel: Record<number,string> = {
    [this.answerType.Text]:'text',
    [this.answerType.YesNo]:'yes,no',
    [this.answerType.ChooseOne]:'ChooseOne'
   };
   
  answerTypeOptions = Object.entries(AnswerType)
    .filter(([key]) => isNaN(Number(key)))
    .map(([key, value]) => ({
      value: Number(value),
      label: this.answerTypeLabel[Number(value)] ?? key
    }));

  openAddAprove(){
  this.showAddAprove.set(true)
  }
  closeAddAprove(){
  this.showAddAprove.set(false);
  this.formMaker.reset();
  }

  AddTomaker(){
    if(this.formMaker.invalid){
      return this.formMaker.markAllAsTouched();
    }
    this.allpending.postMakerDecision(this.onboardingId(),this.formMaker.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.formMaker.reset();
        this.closeAddAprove(); 
        this.router.navigate(['/dashboard']);  
      },
      error:(err)=>{
        console.log(err);
        this.formMaker.reset();
        this.closeAddAprove();       
      }
    })

  }



  openAddReject(){
    this.showAddReject.set(true)

  }
  closeAddReject(){
    this.showAddReject.set(false)
  }

}
