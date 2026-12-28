import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class Translate {
    constructor(private translateService:TranslateService){}

    changeDirection(){
        if(localStorage.getItem('lang') === 'ar'){
            document.documentElement.setAttribute('dir','rtl');
            document.documentElement.setAttribute('lang','ar');
        } else {
            document.documentElement.setAttribute('dir','ltr');
            document.documentElement.setAttribute('lang','en');
        }
    }

    changeLang(lang:string){
        localStorage.setItem('lang',lang);
        this.translateService.use(lang);
        this.changeDirection();
    }
}
