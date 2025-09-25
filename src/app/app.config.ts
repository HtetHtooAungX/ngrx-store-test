import { ApplicationConfig, provideZoneChangeDetection, isDevMode, inject, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideStore, Store } from '@ngrx/store';
import { appReducers, AppState, metaReducers } from './ngrx/reducer/taskReducer';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideEffects } from '@ngrx/effects';
import { BookEffect } from './ngrx/effect/BookEffect';
import { provideHttpClient, withFetch, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { AuthEffect } from './ngrx/effect/AuthEffect';
import { authInterceptor } from './interceptor/auth.interceptor';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { FormsModule } from '@angular/forms';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

registerLocaleData(en);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),
    provideEffects( BookEffect, AuthEffect ),
    provideStore(appReducers, {
      metaReducers, 
      runtimeChecks : {
        strictActionImmutability: false,
        strictActionSerializability: false,
        strictActionTypeUniqueness: false,
        strictStateSerializability: false,
        strictStateImmutability: false
      }
    }),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }), provideNzI18n(en_US), importProvidersFrom(FormsModule), provideAnimationsAsync(), provideHttpClient()
]
};
