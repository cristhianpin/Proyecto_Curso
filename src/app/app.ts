import { Component, signal } from '@angular/core';
import { Menu } from './Menu/menu/menu';
import { Footer } from './Footer/footer';

@Component({
  imports: [Menu, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('mi-proyecto-curso');
}
