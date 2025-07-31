import { effect, inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AppLanguage, SUPPORTED_LANGUAGES_ID } from '../settings/language.settings';
import { SPANISH_LANGUAGE_ID } from '../constants/language.constants';


@Injectable({ providedIn: 'root' })
export class LanguageService {
  public translateService = inject(TranslateService);

  languageSignal = signal<string>(
    window.localStorage.getItem('language') || SPANISH_LANGUAGE_ID
  );

  updateLanguage(language: string): void {
    if(SUPPORTED_LANGUAGES_ID.includes(language as AppLanguage)) {
      this.languageSignal.set(language as AppLanguage);
    } else {
      this.languageSignal.set(SPANISH_LANGUAGE_ID);
    }
  }

  constructor() {
    effect(() => {
      window.localStorage.setItem('language', this.languageSignal());
      this.translateService.use(this.languageSignal());
    });
  }
}
