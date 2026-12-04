import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Ласкаво просимо</h1>
    <p>SPA на Angular: standalone-компоненти, signals, Reactive Forms, маршрутизація та HttpClient.</p>
    <a class="button" routerLink="/products">Перейти до товарів</a>
  `,
})
export class HomeComponent {}
