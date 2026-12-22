import {Component, inject, signal} from '@angular/core';
import {ProductDetailsComponent} from '../product-details/product-details.component';
import {IProduct} from '../product.model';
import {CartService} from '../cart/cart-service';
import {JsonPipe} from '@angular/common';

@Component({
  selector: 'bot-catalog',
  imports: [
    ProductDetailsComponent,
    JsonPipe
  ],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})
export class CatalogComponent {

  cartService = inject(CartService)

  // signal - kontener na dane typu IProudct lista,

products = signal<IProduct[]>([
  {
    id: 2,
    description: 'A friendly robot head with two eyes and smile -- great ' +
      'for domestic use.',
    name: 'Friendly Bot',
    imageName: 'head-friendly.png',
    category: 'Heads',
    price: 945.0,
    discount: 0.2
  },
  {
    id: 3,
    description: 'A super friendly robot head with two eyes and smile -- great ' +
      'for domestic use.',
    name: 'Not friendly Bot',
    imageName: 'head-friendly.png',
    category: 'Heads',
    price: 945.0,
    discount: 0.2
  }
  ])

  // get cart() { return this.cartService.cart()}
   cart = this.cartService.cart
}

