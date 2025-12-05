import { Injectable } from '@angular/core';
import { Produit } from '../models/produit';
import { Observable, of, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Produit[] = [
    {
      id: 1,
      title: 'HP Laptop',
      description: 'PC portable performant',
      category: 'Laptops',
      brand: 'HP',
      price: 7500,
      rating: 4.5,
      stock: 12,
      image: 'assets/images/laptop-hp.jpg',
      images: [
        'assets/images/laptop-hp.jpg'
      ]
    },
    {
      id: 2,
      title: 'Casque JBL',
      description: 'Casque audio haute qualité',
      category: 'Audio',
      brand: 'JBL',
      price: 850,
      rating: 4.2,
      stock: 30,
      image: 'assets/images/casque-jbl.jpg',
      images: [
        'assets/images/casque-jbl.jpg'
      ]
    },
    {
      id: 3,
      title: 'Samsung Galaxy A55',
      description: 'Smartphone Samsung moderne',
      category: 'Smartphones',
      brand: 'Samsung',
      price: 3999,
      rating: 4.6,
      stock: 15,
      image: 'assets/images/sm.jpg',
      images: [
        'assets/images/sm.jpg'
      ]
    }
  ];

  constructor() {}

  getAllProducts(): Observable<Produit[]> {
    return of(this.products);
  }

  getAllCategories(): Observable<string[]> {
    return of([...new Set(this.products.map(p => p.category))]);
  }

  getAllProductsPromise(): Promise<Produit[]> {
    return firstValueFrom(of(this.products));
  }
 searchProducts(keyword: string): Observable<Produit[]> {
    if (!keyword) return of(this.products);
    const filtered = this.products.filter(p =>
      p.title.toLowerCase().includes(keyword.toLowerCase()) ||
      p.category.toLowerCase().includes(keyword.toLowerCase())
    );
    return of(filtered);
  }

  // --- Version Promise
  searchProductsPromise(keyword: string): Promise<Produit[]> {
    return firstValueFrom(this.searchProducts(keyword));
  }
  getAllCategoriesPromise(): Promise<string[]> {
    const cats = [...new Set(this.products.map(p => p.category))];
    return firstValueFrom(of(cats));
  }
}
