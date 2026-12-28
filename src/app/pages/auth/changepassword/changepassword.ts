import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink,ReactiveFormsModule],
  selector: 'app-changepassword',
  styleUrl: './changepassword.css',
  templateUrl: './changepassword.html',
})
export class Changepassword implements OnInit{
  constructor(private auth:Auth,private fb:FormBuilder,private router:Router) {}

  formChangePassword!:FormGroup;
  IsSuccess!:boolean;
  errorMessage!:string;
  massageSuccess!:string;
  iserror!:boolean;
  submitted = signal<boolean>(false);
  ngOnInit(): void {
    this.formChangePassword = this.fb.group({
      oldPassword: ['',Validators.required],
      newPassword: ['',Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)],
      confirmNewPassword: ['',Validators.required]
    },
  {validators: this.changePassword}
);
  }

  changePassword(group:FormGroup){
    const newPassword = group.get('newPassword')?.value;
    const confirmNewPassword = group.get('confirmNewPassword')?.value;
  return newPassword === confirmNewPassword ? null : { passwordMismatch: true };
    

  }


  get f(){
    return this.formChangePassword.controls;
  }

  submit():void{
    if(this.formChangePassword.invalid){
      return this.formChangePassword.markAllAsTouched();
    }
    this.submitted.set(true);


    this.auth.changePassword(this.formChangePassword.value).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.IsSuccess = res.isSuccess;
        this.errorMessage = res.errorMessage;
        this.massageSuccess = res.content;
        this.iserror = res.errors
        this.submitted.set(false);

        
        console.log(res.isSuccess);
        console.log(res.message);
        this.formChangePassword.reset();
        window.alert('Done! Password changed successfully');

        if(res.isSuccess){
          this.router.navigate(['/pending-clients']);
        }
      },
      error:(err:any)=>{
        console.log(err);
        this.submitted.set(false);
        window.alert('Error! Failed to change password');

      }
    })






}


}