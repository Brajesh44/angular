import { Routes } from '@angular/router';
import { Product } from './components/nonReactiveComponent/product';
import { ProductReactiveComponentWithAngularMaterial } from './components/reactiveComponentWithAngularMaterial/product-reactive-component-with-angular-material/product-reactive-component-with-angular-material';
import { ProductReactiveComponentWithFormControlName } from './components/reactiveComponentWithFormControlName/product-reactive-component-with-form-control-name/product-reactive-component-with-form-control-name';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: Product },
  { path: 'products', component: ProductReactiveComponentWithAngularMaterial },
  { path: 'products', component: ProductReactiveComponentWithFormControlName },
];
