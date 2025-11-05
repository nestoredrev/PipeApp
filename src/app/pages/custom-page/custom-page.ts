import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { heroes } from '@data/heros.data';
import type { Hero } from '@interfaces/hero.interface';
import { CanFlyPipe } from '@pipes/can-fly.pipe';
import { HeroColorPipe } from '@pipes/hero-color.pipe';
import { HeroCreatorPipe } from '@pipes/hero-creator.pipe';
import { HeroFilterPipe } from '@pipes/hero-filter.pipe';
import { HeroSortByPipe } from '@pipes/hero-sort-by.pipe';
import { HeroTextColorPipe } from '@pipes/hero-text-color.pipe';
import { ToggleCasePipe } from '@pipes/toggle-case.pipe';


@Component({
  selector: 'app-custom-page',
  imports: [
              ToggleCasePipe, 
              CanFlyPipe, 
              HeroColorPipe, 
              HeroTextColorPipe, 
              TitleCasePipe,
              HeroCreatorPipe,
              HeroSortByPipe,
              HeroFilterPipe
        ],
  templateUrl: './custom-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class CustomPage {

  protected readonly name = signal<string>('Nestor Edrev');
  protected readonly upperCase = signal<boolean>(true);
  protected readonly heroes = signal<Hero[]>(heroes);
  protected readonly selectedSortBy = signal<string>('byName');
  protected readonly searchQuery = signal<string>('');

}
