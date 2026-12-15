import {
  ApplicationConfig,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import {
  provideRouter,
  withComponentInputBinding
} from '@angular/router';

import {
  provideHttpClient
} from '@angular/common/http';

import {
  registerLocaleData
} from '@angular/common';

import localeEsCR from '@angular/common/locales/es-CR';

import { routes } from './app.routes';

// Registrar los datos regionales de Costa Rica
registerLocaleData(localeEsCR);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    provideRouter(
      routes,
      withComponentInputBinding()
    ),

    provideHttpClient(),

    {
      provide: LOCALE_ID,
      useValue: 'es-CR'
    }
  ]
};