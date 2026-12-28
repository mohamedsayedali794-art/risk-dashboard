
// import { Onboardingstatus } from './../../../shards/models/onboardingstatus';
import { ClientDocument, Questionnaire, RecentAction, riskQuestions } from '../../../shared/models/singleclient';


import { AfterViewInit, Component, computed, input, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Allpending } from '../../../core/services/allpending';
import { Item } from '../../../shared/models/client';
import { Content} from '../../../shared/models/singleclient';
import { CommonModule, NgClass } from '@angular/common';
import { Gender, Onboardingstatus } from '../../../shared/models/onboardingstatus';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ThisReceiver } from '@angular/compiler';
import { translate, TranslatePipe } from '@ngx-translate/core';
import { Btnlang } from '../../../shared/components/btnlang/btnlang';
import { initFlowbite } from 'flowbite';
import { Btnapprove } from '../../../shared/components/btnapprove/btnapprove';


@Component({
  imports: [RouterLink, NgClass, CommonModule, ReactiveFormsModule, TranslatePipe, Btnapprove],
  selector: 'app-detailsclient',
  styleUrl: './detailsclient.css',
  templateUrl: './detailsclient.html',
})
export class Detailsclient implements OnInit,AfterViewInit{
  constructor(private activatedRoute:ActivatedRoute,private allpending: Allpending,private fb : FormBuilder) {}

  ngAfterViewInit(): void {
      initFlowbite();
    }
  Onboardingstatus = Onboardingstatus;
  Genderonboarding = Gender
  showHistoryModal = false
  showAddQuestion = signal(false);
  userId!: string;
  formQuestion !:FormGroup;
  recentActions=signal<RecentAction[]>([])
  items = computed<riskQuestions[]>(()=>{
    return this.userdata()?.riskQuestions  ?? [];
  })
  userdata =signal<Content | null>(null)
  allquestionnaire = computed(()=>{
    // return this.userdata()?.questionnaire?.filter((val)=> val.documents) ?? []
   return (this.userdata()?.questionnaire ?? []).flatMap((q:any) =>
      (q.documents ?? []).map((d:any) => ({
        ...d,
        questionId: q.questionId,
        questionText: q.questionText,
      }))
    )
  });
//   recentActions = computed<RecentAction[]>(()=>{
//  return     this.userdata()?.recentActions ?? [];
//   })
  showNationalIdModal = false;
  // selectedNationalIdPath = '';
  nationalIdImages: { title: string; url: string }[] = [];
  selfImage: { title: string; url: string }[] = [];

  // itemId = computed(()=>{
  //   return this.userdata()?.pendingForRisk?.map(q=>q.itemId) ?? []
  // })
  genderLabel:Record<Gender,string>={
    [Gender.Male]:'male',
    [Gender.Female]:'female'
  }
  showSelfModal = false
  openSelfImg(){
    this.showSelfModal = true;
    const c = this.userdata();
    this.selfImage= [
      {title:'img',url:c?.selfieImg ??''}
    ].filter((img)=>img.url)
  }
  closeSelfImg(){
    this.showSelfModal = false;
    this.selfImage = []

  }



ngOnInit(): void {
this.activatedRoute.paramMap.subscribe((param)=>{
     console.log(param.get('id'));
    this.userId = param.get('id')!;
    })

  this.getData();
  this.formQuestion = this.fb.group({
  questionText: ['', Validators.required],
  answerType: [''],
  answerText: [''],
  weight: [0],
  documentType: this.fb.group({
    name: [''],
    description: [''],
    isRequired: [true],
  }),
});
this.getHistory();
this.getData();
}



getData(){
  this.allpending.getSingleClient(this.userId).subscribe({
    next:(res:any)=>{
      this.userdata.set(res.content)
      console.log( this.userdata());     
    },
    error:(err)=>{
      console.log(err);   
    }
  })
}

getHistory(){
  this.allpending.getHistoryClient(this.userId).subscribe({
    next:(res)=>{
      console.log("responsehistory",res);
      this.recentActions.set(res.content)
      console.log(this.recentActions());
      
      
    },
    error:(err)=>{
      console.log(err);
      
    }
  })
}


/****************************post note*************************************************************/ 
notes : FormControl = new FormControl('');
status:FormControl = new FormControl('');
documentId: FormControl = new FormControl('');


submitdata(e :Event){
  e.preventDefault();
    console.log('Submit clicked');
  const notes = this.notes?.value ;
  const status = this.status?.value;
  const documentId = this.documentId?.value

  if(!notes || !status || !documentId){
    return;
  } 
  const Data ={
    notes,
    status,
    documentId,
  }

  this.allpending.AddNoteClient(this.userId,Data).subscribe({
    next: (res)=>{
      console.log(res);
       console.log('Success:', res);
       this.notes.reset();
       this.status.reset();
       this.showAddNoteModal = false
      
      
    },
    error:(err)=>{
      console.log(err);
      
    }
  })
  
  
}
showAddNoteModal = false;

openAddNoteModal(documentId:string) {
  this.showAddNoteModal = true;
  this.documentId.setValue(documentId)
}

closeAddNoteModal() {
  this.showAddNoteModal = false;
}
selectStatus :Record<number,string> = {
  [Onboardingstatus.pendingOnClient] : 'pendingOnClient',
  [Onboardingstatus.PendingApprovalOnSystem] : 'PendingApprovalOnSystem',
  [Onboardingstatus.Approved]:'Approved',
}
statusOptions = Object.entries(Onboardingstatus)
.filter(([key])=>isNaN(Number(key)))
.map(([key,value])=>({
  value:Number(value),
  label:this.selectStatus[Number(value)] ?? key
}));
/****************************post note*************************************************************/ 


addQuestion(){   
   if(this.formQuestion.invalid){
    return this.formQuestion.markAllAsTouched();
  }

 const formValue = this.formQuestion.value
  
  const data = {
    questionText :formValue.questionText ,
    answerType :formValue.answerType,
     answers: [
    {
      answerText: formValue.answerText,
      weight: formValue.weight,
      documentType: formValue.documentType
    }
  ]
  };

  console.log(data,formValue);
  

  this.allpending.AddquestionClient(this.userId,data).subscribe({
    next : (res)=>{
      console.log('SUCCESS:',res);
      this.formQuestion.reset();
      this.closeAddQuestion();
      window.alert('Risk question added successfully')
      this.getData()

      
    },
    error:(err)=>{
      console.log(err);
      
    }
  })





}
get f(){
  return  this.formQuestion.controls ;
  }


openNationalId(){
 this.showNationalIdModal = true;
 const c = this.userdata();
 this.nationalIdImages = [
    { title: 'Front', url: c?.nationalIdFrontImg ?? '' },
    { title: 'Back',  url: c?.nationalIdBackImg ?? '' },
  ].filter(img => img.url);

}
closeNationalId() {
  this.showNationalIdModal = false;
 this.nationalIdImages = [];
}


/******************************popp image question***********************************************/ 
showDocumentModal = false;

selectedDocumentPath = '';

openDocument(path: string) {
  this.selectedDocumentPath = path;
  this.showDocumentModal = true;
}

closeDocument() {
  this.showDocumentModal = false;
  this.selectedDocumentPath = '';
}
/****************************popp image question***********************************************************************/ 

  openAddQuestion() {
    this.showAddQuestion.set(true);
  }

  closeAddQuestion() {
    this.showAddQuestion.set(false);
  }
}
