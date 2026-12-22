import {Component, inject, input, InputSignal} from '@angular/core';
import {IProduct} from '../product.model';
import {CurrencyPipe} from '@angular/common';
import {CartService} from '../cart/cart-service';

@Component({
  selector: 'product-details',
  imports: [CurrencyPipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {

  cartService = inject(CartService)

  product = input.required<IProduct>();

  protected addToCart1(product7: IProduct ) {
    this.cartService.addToCart(product7)
  }
}
