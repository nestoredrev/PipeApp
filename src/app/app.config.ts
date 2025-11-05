import { ApplicationConfig, provideBrowserGlobalErrorListeners, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

// Import Spanish locale data
import localeEs from '@angular/common/locales/es';
import localeBg from '@angular/common/locales/bg';
import { registerLocaleData } from '@angular/common';
import { LocaleService } from './services/locale';
registerLocaleData( localeEs, 'es' );
registerLocaleData( localeBg, 'bg' );

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    { 
      provide: LOCALE_ID, 
      //useValue: 'es'
      deps: [LocaleService],
      useFactory: (localeService: LocaleService) => localeService.locale,
    }
  ]
};
