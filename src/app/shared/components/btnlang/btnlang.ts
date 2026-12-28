import { Component } from '@angular/core';
import { Translate } from '../../../core/services/translate';

@Component({
  imports: [],
  selector: 'app-btnlang',
  styleUrl: './btnlang.css',
  templateUrl: './btnlang.html',
})
export class Btnlang {
  constructor(private translate: Translate) {}

  isLanguageMenuOpen = false;
  chang(lang:string){
    this.translate.changeLang(lang);
  }
  

  

}
