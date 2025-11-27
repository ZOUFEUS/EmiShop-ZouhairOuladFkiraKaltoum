import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListProduit } from './list-produit/list-produit';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ListProduit],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('app-test');
}
