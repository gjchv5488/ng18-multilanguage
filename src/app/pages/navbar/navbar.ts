import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { ChangeLangSelectComponent } from '../change-lang-select/change-lang-select.component';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive,
    TranslateModule,
    CommonModule,
    ChangeLangSelectComponent
  ],
  templateUrl: './navbar.html',
})
export class Navbar {

}
