import { Component, computed, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-villain-page',
  imports: [
    TranslateModule
  ],
  templateUrl: './villain-page.html',
})
export class VillainPage {
  name = signal('Megamente');
  age = signal(50);

  heroDescription = computed(() => {
    const desc = `${this.name()} ${this.age()}`;
    return desc;
  });

}
