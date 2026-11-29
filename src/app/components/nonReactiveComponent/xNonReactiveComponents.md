### What “Reactive” means in Angular 🚦
#### 🟢 In Angular, reactive usually means:

## What
<li><span style="color: green;">
This component uses Observables but is not reactive because 
it relies on manual subscriptions, 
template-driven forms, and explicit change detection.
</span></li>
 

Data flows via Observables
<ol>
  <li><span style="color: green;">UI updates via async pipe</span></li>
  <li><span style="color: yellow;">No manual subscribe() in component</span></li>
  <li><span style="color: green;">No manual ChangeDetectorRef.detectChanges()</span></li>
  <li><span style="color: green;">Often paired with Reactive Forms (FormGroup, FormControl)</span></li>
</ol>

## Why
### ❌ Why your TS file is  NOT reactive
Manual subscribe() in component


```ts
this.productService.getProduct().subscribe(...)

👉 This is imperative, not reactive.
```
#### ❌Manual change detection
```ts
this.cdr.detectChanges();

If Angular were truly reactive, you wouldn’t need this at all.
```
#### Using FormsModule (Template-driven forms)
```ts
imports: [CommonModule, FormsModule]

Reactive approach = ReactiveFormsModule.
```
#### 4️⃣ State stored as plain variables
```ts
productsx?: Products[] = [];
Reactive state = Observable<Products[]>.
```
## What a ✅ Reactive version looks like
1️⃣ Make data reactive (Observable)
```ts
products$!: Observable<Products[]>;
```

#### 2️⃣ Don’t subscribe in component
```ts
loadProducts() {
  this.products$ = this.productService.getProduct();
}
```

### 3️⃣ Use async pipe in template
```html
<tr *ngFor="let product of products$ | async">
```
### 4️⃣ Reactive Forms instead of FormsModule
```ts
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
```
```ts
productForm = this.fb.group({
  productId: [''],
  title: [''],
  brand: [''],
  manufacturer: [''],
  price: [0],
});
```
### 5️⃣ Save product reactively

```ts
saveProduct() {
  this.productService
    .createProduct(this.productForm.value)
    .pipe(switchMap(() => this.productService.getProduct()))
    .subscribe();
}
👉 Still one subscription, but stream-driven.
```


