import { importProvidersFrom } from '@angular/core';
import { HttpClient, HttpBackend } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { MultiTranslateHttpLoader } from 'ngx-translate-multi-http-loader';

//TODO: Cargar el loader por defecto (configurando los multiples archivos)
const httpLoaderFactory = (http: HttpBackend) => new MultiTranslateHttpLoader(http, [
  { prefix: './languages/', suffix: '/hero-page.json' },
  { prefix: './languages/', suffix: '/villain-page.json' },
  { prefix: './languages/', suffix: '/navbar-page.json' }
]);

export const provideLanguage = () =>
  importProvidersFrom([
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: httpLoaderFactory,
        deps: [HttpBackend]
      }
    })
  ]);
