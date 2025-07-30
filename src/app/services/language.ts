import { effect, inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AppLanguage, DEFAULT_LANGUAGE_ID, SUPPORTED_LANGUAGES_ID } from '../constants/language';

@Injectable({ providedIn: 'root' })
export class Language {
  public translateService = inject(TranslateService);

  languageSignal = signal<string>(
    window.localStorage.getItem('language') || DEFAULT_LANGUAGE_ID
  );

  // Actualizamos idioma de la app si el valor es válido
  updateLanguage(language: string): void {
    // Verificar si el idioma recibido está dentro de los idiomas permitidos (usando type assertion)
    if(SUPPORTED_LANGUAGES_ID.includes(language as AppLanguage)) {
      this.languageSignal.set(language as AppLanguage);
    } else {
      this.languageSignal.set(DEFAULT_LANGUAGE_ID);
    }
  }

  constructor() {
    effect(() => {
      const lang = this.languageSignal();
      window.localStorage.setItem('language', lang);
      this.translateService.use(lang);
    });
  }
}
