import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CurrencyPipe, DecimalPipe, PercentPipe } from '@angular/common';

@Component({
  selector: 'app-numbers-page',
  imports: [
    DecimalPipe,
    PercentPipe,
    CurrencyPipe
  ],
  templateUrl: './numbers-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NumbersPage {

  protected readonly totalSells = signal(2_567_789.32631); // Separar con _ los miles y usar 2 decimales
  protected readonly percent = signal(0.4856);

}
