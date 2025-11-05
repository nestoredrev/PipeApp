import { Pipe, type PipeTransform } from '@angular/core';
import { Hero } from '../interfaces/hero.interface';

@Pipe({
  name: 'heroSortBy',
})
export class HeroSortByPipe implements PipeTransform {

  transform(value: Hero[], sortBy: string): Hero[] {
    
    if(!sortBy) return value;
    
    switch (sortBy) {
      case 'byName':
        return value.sort((a, b) => a.name.localeCompare(b.name));
      case 'byCanFly':
        return value.sort((a, b) => Number(b.canFly) - Number(a.canFly));
      case 'byColor':
        return value.sort((a, b) => a.color - b.color);
      case 'byCreator':
        return value.sort((a, b) => a.creator - b.creator);
      default:
        return value;
    }
  }

}
