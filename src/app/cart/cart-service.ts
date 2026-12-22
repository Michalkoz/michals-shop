import {Injectable, Signal, signal} from '@angular/core';
import {IProduct} from '../product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

   private readonly _cart = signal<IProduct[]>([]);
   public readonly cart = this._cart.asReadonly();

   addToCart(product: IProduct): Signal<IProduct[]>  {
     this._cart.set([...this._cart(), product])
     return this.cart;
   };
}
