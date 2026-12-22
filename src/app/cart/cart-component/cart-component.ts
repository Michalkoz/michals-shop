import {Component, inject} from '@angular/core';
import {CartService} from '../cart-service';
import {JsonPipe} from '@angular/common';
import {ProductDetailsComponent} from '../../product-details/product-details.component';

@Component({
  selector: 'bot-cart-component',
  imports: [
    JsonPipe,
    ProductDetailsComponent
  ],
  templateUrl: './cart-component.html',
  styleUrl: './cart-component.css',
})
export class CartComponent {

  cartService = inject(CartService)

  cart = this.cartService.cart

}
