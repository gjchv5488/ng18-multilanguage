import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Language } from '../../services/language';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { AppLanguage, DEFAULT_LANGUAGE_NAME, LANGUAGE_NAMES } from '../../constants/language';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive,
    TranslateModule,
    CommonModule
  ],
  templateUrl: './navbar.html',
})
export class Navbar {
  languageService = inject(Language);

  // Asignamos el valor del idioma seleccionado
  toggleLanguage(lang: string): void {
    if(this.languageService.languageSignal() !== lang) {
      this.languageService.updateLanguage(lang);
    }
  }

  // Devolvemos el nombre del idioma según su ID
  getLanguageName(lang: string): string {
    return LANGUAGE_NAMES[lang as AppLanguage] || DEFAULT_LANGUAGE_NAME;
  }
}
