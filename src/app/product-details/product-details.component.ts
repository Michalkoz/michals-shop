import {Component, input} from '@angular/core';
import {IProduct} from '../product.model';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'product-details',
  imports: [CurrencyPipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {

  product = input.required<IProduct>();
}
