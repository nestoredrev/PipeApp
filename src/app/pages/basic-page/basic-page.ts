import { ChangeDetectionStrategy, Component, effect, inject, LOCALE_ID, signal } from '@angular/core';
import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { LocaleService, SupportedLocales } from '@services/locale';

@Component({
  selector: 'app-basic-page',
  imports: [
    LowerCasePipe,
    UpperCasePipe,
    TitleCasePipe,
    DatePipe
  ],
  templateUrl: './basic-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BasicPage {

  public localeService = inject( LocaleService );
  protected readonly currentLocale = signal( inject(LOCALE_ID) );

  protected readonly nameLower = signal<string>('nestor');
  protected readonly nameUpper = signal<string>('NESTOR');
  protected readonly fullName = signal<string>('NeSToR EdReV');

  protected readonly customDate = signal<Date>( new Date() );

  tickingDateEffect = effect( (onCleanUp) => {
    const interval = setInterval( () => {
      this.customDate.set( new Date() );
    }, 1000 );
    // Cleanup on destroy the component
    onCleanUp(() => clearInterval( interval ));
  } );

  changeLocale( locale: SupportedLocales ) {
    this.localeService.changeLocale( locale );
  }
  
}
