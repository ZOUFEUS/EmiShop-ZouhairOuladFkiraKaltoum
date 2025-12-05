import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-categories',
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  categories = [
    { name: 'Smartphones', icon: '📱' },    
    { name: 'Laptops', icon: '💼' },        
    { name: 'Casques', icon: '🎧' },        
    { name: 'Montres', icon: '🕒' },       
  ];
}


