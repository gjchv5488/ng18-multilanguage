import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { AppLanguage, LANGUAGE_NAMES, SUPPORTED_LANGUAGES_ID } from '../../settings/language.settings';
import { SPANISH_LANGUAGE_NAME } from '../../constants/language.constants';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-change-lang-select',
  imports: [
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
  ],
  templateUrl: './change-lang-select.component.html',
  styleUrls: ['./change-lang-select.component.scss']
})
export class ChangeLangSelectComponent {
  languageService = inject(LanguageService);
  supportedLanguages = SUPPORTED_LANGUAGES_ID;

  // Asignamos el valor del idioma seleccionado
  toggleLanguage(lang: string): void {
    if(this.languageService.languageSignal() !== lang) {
      this.languageService.updateLanguage(lang);
    }
  }

  // Devolvemos el nombre del idioma según su ID
  getLanguageName(lang: string): string {
    return LANGUAGE_NAMES[lang as AppLanguage] || SPANISH_LANGUAGE_NAME;
  }
 }
