import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe, TitleCasePipe } from '@angular/common';
import { Card } from '@components/card/card';
import { interval, tap } from 'rxjs';

const client1 = {
  name: 'Nestor',
  age: 36,
  gender: 'male'
};

const client2 = { 
  name: 'Maria',
  age: 28,
  gender: 'female'
};

@Component({
  selector: 'app-uncommon-page',
  imports: [  
    Card, 
    I18nSelectPipe, 
    I18nPluralPipe, 
    SlicePipe, 
    JsonPipe,
    KeyValuePipe,
    TitleCasePipe,
    AsyncPipe
  ],
  templateUrl: './uncommon-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class UncommonPage {

  protected readonly client = signal(client1);

  public invitationMap = {
    'male': 'invitarlo',
    'female': 'invitarla'
  }

  changeClient(): void {

    if(this.client() === client1) {
      this.client.set(client2);
      return;
    }

    this.client.set(client1);
  }


  //i18nPluralPipe example
  protected clients = signal<string[]>(['Nestor', 'Maria', 'Juan', 'Ana', 'Luis', 'Carmen', 'Pedro']);

  public clientsMap = {
    '=0': 'no tenemos ningún cliente esperando.',
    '=1': 'tenemos un cliente esperando.',
    '=2': 'tenemos dos clientes esperando.',
    'other': 'tenemos # clientes esperando.'
  }

  deleteClient(): void {
    this.clients.update( clients => clients.slice(1) );
  }

  //KeyValuePipe example
  profile = {
    name: 'Nestor',
    age: 36,
    address: 'Orihuela, Spain',
    occupation: 'Software Developer'
  }

  //AsyncPipe example works with promises and observables
  protected promiseValue:Promise<string> = new Promise( (resolve, reject) => {
    setTimeout( () => {
      resolve('The data has arrived!');
    }, 2000);
  } )

  myObservableTimmer = interval(3500).pipe(
    tap( value => console.log('Timmer: ', value) )
  );


}
