import { Injectable, signal } from '@angular/core';

export type SupportedLocales = 'es' | 'en' | 'bg';

@Injectable({
  providedIn: 'root'
})
export class LocaleService {

  private currentLocale = signal<SupportedLocales>('es');

  constructor() {

    this.currentLocale.set(
      localStorage.getItem('locale') as SupportedLocales || 'es'
    )

  }

  get locale() {
    return this.currentLocale();
  }

  changeLocale(newLocale: SupportedLocales) {
    localStorage.setItem('locale', newLocale);
    this.currentLocale.set(newLocale);
    window.location.reload();
  }

}
