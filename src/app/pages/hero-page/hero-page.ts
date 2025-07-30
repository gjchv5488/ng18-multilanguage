import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-hero-page',
  imports: [
    TranslateModule,
  ],
  templateUrl: './hero-page.html',
})
export class HeroPage {
  name = signal('Ironman');
  age = signal(45);

  heroDescription = computed(() => {
    const description = `${this.name()} ${this.age()}`
    return description;
  })

}
