import {provideTranslateService, TranslateService} from "@ngx-translate/core";
import { ApplicationConfig, importProvidersFrom, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';

import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { headerInterceptor } from "./core/interceptors/header-interceptor";
import { NgxSpinnerModule } from "ngx-spinner";
import { loodingInterceptor } from "./core/interceptors/looding-interceptor";

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes,withViewTransitions(),withInMemoryScrolling({scrollPositionRestoration:'top'})),
    provideHttpClient(withInterceptors([headerInterceptor, loodingInterceptor])),
    importProvidersFrom(NgxSpinnerModule),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: '/assets/i18n/',
        suffix: '.json'
      }),
      fallbackLang: 'en',
      lang: 'en'
    }),
     provideAppInitializer(() => {
      const translate = inject(TranslateService);
      // `lang` and `fallbackLang` from provideTranslateService() are already applied;
      // call addLangs() to register additional languages the user can switch to.
      translate.addLangs(['ar', 'en']);
      translate.use(localStorage.getItem('lang')||'en');
    })
  ]
};
