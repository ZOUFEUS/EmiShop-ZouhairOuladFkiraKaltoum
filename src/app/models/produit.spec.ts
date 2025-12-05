import { Produit } from './produit';

describe('Produit', () => {
  it('should create a product object with images', () => {
    const produit: Produit = {
      id: 1,
      title: 'iPhone 15',
      description: 'Smartphone haut de gamme',
      category: 'Smartphones',
      brand: 'Apple',
      price: 1200,
      rating: 4.8,
      stock: 50,
      image: 'assets/images/iphone15.jpg',
      images: [
        'assets/images/iphone15.jpg',
        'assets/images/iphone15-1.jpg',
        'assets/images/iphone15-2.jpg'
      ]
    };

    expect(produit).toBeTruthy();
    expect(produit.title).toBe('iPhone 15');

    // Vérifie que le tableau d'images existe
    expect(produit.images).toBeTruthy();

    // Utilise l'opérateur "!" pour dire à TypeScript que images n'est pas undefined
    expect(produit.images!.length).toBe(3);
    expect(produit.images!).toContain('assets/images/iphone15-1.jpg');
  });
});
