import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './components/nonReactiveComponent/product';
import { ProductReactiveComponentWithAngularMaterial } from './components/reactiveComponentWithAngularMaterial/product-reactive-component-with-angular-material/product-reactive-component-with-angular-material';
import { ProductReactiveComponentWithFormControlName } from './components/reactiveComponentWithFormControlName/product-reactive-component-with-form-control-name/product-reactive-component-with-form-control-name';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Product,
    ProductReactiveComponentWithAngularMaterial,
    ProductReactiveComponentWithFormControlName,
  ],

  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('MyAngulerProject');
}
