import { AfterViewInit, Component, OnInit, signal } from '@angular/core';
import { Btnlang } from '../../../shared/components/btnlang/btnlang';
import { Auth } from '../../../core/services/auth';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { translate, TranslatePipe } from '@ngx-translate/core';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../../core/models/user';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { initFlowbite } from 'flowbite';

@Component({
  imports: [ReactiveFormsModule, TranslatePipe],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit,AfterViewInit{
  constructor(private auth:Auth ,private fb:FormBuilder,private router:Router) {}
 formLogin !:FormGroup;
 userId = signal<string>('');
 submitted = signal<boolean>(false);
 errorMessage = signal<string>('');
formUser = signal<User | null>(null);

ngAfterViewInit(): void {
      initFlowbite();
    }

 ngOnInit(): void {
   this.formLogin = this.fb.group({
     userName:['',Validators.required],
     password: ['',[Validators.required,Validators.minLength(6)]]
   })
 }

 get f(){
  return this.formLogin.controls;
 }

 submit():void{
  if(this.formLogin.invalid){
   return this.formLogin.markAllAsTouched();
 }
 this.submitted.set(true);

 this.auth.signin(this.formLogin.value).subscribe({
  next:(res:any)=>{
    console.log(res);
    this.formUser.set(res.content);
    console.log(this.formUser());
    this.userId.set(res.content.riskId);
    console.log(res.content.riskId);
    this.submitted.set(false);
    // window.alert('Done! Login successful');
      if (res.isSuccess) {
        const userType = res.content.type;
        localStorage.setItem(
          'accessToken',
          res.content.accessToken
        );

        localStorage.setItem(
          'refreshToken',
          res.content.refreshToken
        );
          localStorage.setItem('userType', userType);

    if (userType === 'Maker') {
       this.router.navigate(['/dashboard']);
    } 
    else if (userType === 'Checker') {
      this.router.navigate(['/pending-checker'])
     
    }
  }


    
  },
  error:(err:any)=>{
    console.log(err);
    this.submitted.set(false);
    this.errorMessage.set(err.error.errorMessage);
  }
 })


}

}
