import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Produit } from '../../models/produit';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-liste-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './liste-products.html',
  styleUrls: ['./liste-products.css'],
})
export class ListeProducts {
  products: Produit[] = [
    {
      id: 1,
      title: 'Laptop HP',
      description: 'Portable HP avec processeur Intel i7',
      category: 'Laptops',
      brand: 'HP',
      price: 8500,
      rating: 4.5,
      stock: 10,
      image: 'assets/images/laptop-hp.jpg',
      images: [
        'assets/images/laptop-hp.jpg'
      ]
    },
    {
      id: 2,
      title: 'Casque JBL',
      description: 'Casque audio Bluetooth JBL',
      category: 'Casques',
      brand: 'JBL',
      price: 400,
      rating: 4.2,
      stock: 25,
      image: 'assets/images/casque-jbl.jpg',
      images: [
        'assets/images/casque-jbl.jpg'
      ]
    },
    {
      id: 3,
  title: 'Smartphone Samsung Galaxy S23',
  description: 'Smartphone Samsung Galaxy S23 avec écran AMOLED et triple caméra',
  category: 'Smartphones',
  brand: 'Samsung',
  price: 6200,
  rating: 4.6,
  stock: 15,
  image: 'assets/images/sm.jpg',
  images: [
    'assets/images/sm.jpg',
  ]
    },
    {
      id: 4,
      title: 'Gaming Mouse',
      description: 'Souris gaming RGB pour PC',
      category: 'Accessoires',
      brand: 'Logitech',
      price: 250,
      rating: 4.3,
      stock: 50,
      image: 'assets/images/gaming-mouse.jpg',
      images: [
        'assets/images/gaming-mouse.jpg'
      ]
    }
  ];

  keyword: string = '';

  get filteredProducts(): Produit[] {
    if (!this.keyword) return this.products;
    return this.products.filter(p =>
      p.title.toLowerCase().includes(this.keyword.toLowerCase()) ||
      p.category.toLowerCase().includes(this.keyword.toLowerCase())
    );
  }
}
