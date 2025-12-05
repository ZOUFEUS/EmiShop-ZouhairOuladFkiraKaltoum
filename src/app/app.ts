import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { Categories } from "./components/categories/categories";
import { SearchBar } from "./components/search-bar/search-bar";
import { ListeProducts } from "./components/liste-products/liste-products";
import { Panier } from "./components/panier/panier";
import { Auth } from "./components/auth/auth";
import { Footer } from "./components/footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Categories, SearchBar, ListeProducts, Panier, Auth, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('emiShop');
}
