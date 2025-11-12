import { Component, inject, signal } from "@angular/core";
import { CharacterListComponent } from "../../components/dragonball/character-list/character-list.component";
import { CharacterAddComponent } from "../../components/dragonball/character-add/character-add.component";
import { DragonBallService } from "../../services/dragonball.service";

@Component({
  selector: 'dragonball-super',
  templateUrl: './dragonball-super-page.component.html',
  imports: [CharacterListComponent, CharacterAddComponent],
})


export class DragonBallSuperPageComponent {

  title = signal('Dragon Ball Page');
  name = signal('');
  power = signal(0);
  addCharacter = signal('Agregar');
  noShowCharacter = signal('No tiene suficiente energía para mostrarse en esta lista');

  // constructor( public dragonBallService: DragonBallService ) {}

  public dragonBallService = inject(DragonBallService);

}
