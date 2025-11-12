import { Component, input, signal } from '@angular/core';
import type { Character } from '../../../interfaces/chracters.interface';


@Component({
  selector: 'dragonball-character-list',
  templateUrl: './character-list.component.html',
})
export class CharacterListComponent {

  characters = input.required<Character[]>();
  listName = input.required<string>();

  name = signal('');
  power = signal(0);
  noShowCharacter = signal('No tiene suficiente energía para mostrarse en esta lista');
}
