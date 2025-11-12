import { Component, signal } from "@angular/core";

interface Character {
  id: number,
  name: string,
  power: number
}

@Component({
  templateUrl: './dragonball-page.component.html',
})
export class DragonBallPageComponent {

  title = signal('Dragon Ball Page');
  name = signal('Ghoan');
  power = signal(0);
  addCharacter = signal('Agregar');
  listCharacters = signal('Listado');
  noShowCharacter = signal('No tiene suficiente energía para mostrarse en esta lista');
  characters = signal<Character[]>([
    { name: 'Goku', power: 9001, id: 1 },
    { name: 'Vegeta', power: 8000, id: 2 },
    { name: 'Piccolo', power: 3000, id: 3 },
    { name: 'Yamcha', power: 499, id: 4 }
  ]);

  // powerClasses = computed(() => {
  //   return {
  //     'text-danger': true
  //   }
  // })

  logCharacter() {
    if(!this.name() || !this.power() || this.power() <= 0) {
      return;
    }

    const newCharacter: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power()
    }

    this.characters.update(
      (list) => [...list, newCharacter]
    )

    this.resetFields();
  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
  }
}
