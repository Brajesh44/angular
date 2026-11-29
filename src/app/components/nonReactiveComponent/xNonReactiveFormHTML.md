#  HTML non-Reactive Form (Template-Driven Forms)

**_This is a template-driven form because it uses ngModel.
Reactive forms require formGroup and formControlName._**

```html
is it reactive form of HTML


Template driven Form
<h2>Create product</h2>
<div class="product-form">
  <input type="text" placeholder="Product Id" [(ngModel)]="productsProperties.productId" />
  <input type="text" placeholder="Title" [(ngModel)]="productsProperties.title" />
  <input type="text" placeholder="Brand" [(ngModel)]="productsProperties.brand" />
  <input type="text" placeholder="Manufacturer" [(ngModel)]="productsProperties.manufacturer" />
  <input type="number" placeholder="Price" [(ngModel)]="productsProperties.price" />
</div>
<button type="button" (click)="saveProduct()">Save</button>

<h2>Product List</h2>

<table border="10">
  <thead>
    <tr>
      <th>Product Id</th>
      <th>Title</th>
      <th>Brand</th>
      <th>Manufacturer</th>
      <th>Price</th>
    </tr>
  </thead>
  <tbody>
    <tr *ngFor="let p of productsx">
      <td>{{ p.productId }}</td>
      <td>{{ p.title }}</td>
      <td>{{ p.brand }}</td>
      <td>{{ p.manufacturer }}</td>
      <td>{{ p.price }}</td>
    </tr>
  </tbody>
</table>
```

#### Why this is ❌ NOT Reactive Form

1️⃣ Uses [(ngModel)]

```html
<input [(ngModel)]="productsProperties.productId" />

👉 ngModel = Template-Driven Forms
Reactive Forms never use ngModel.
```

### 2️⃣ No <form [formGroup]>
```html
<form [formGroup]="productForm">
  
  Your template does not have this.
```

### 3️⃣ No formControlName
```html
<input formControlName="title" />

```
### 4️⃣ Uses FormsModule in ts file
```js
FormsModule
```
```js
ReactiveFormsModule
```
### 3️⃣ Use async pipe is not used in template
```html
<tr *ngFor="let p of productsx">
```
### So what is this exactly? ✅

```HTML
<h2>Create product</h2>

<form [formGroup]="productForm" (ngSubmit)="saveProduct()">
  <input type="text" placeholder="Product Id" formControlName="productId" />
  <input type="text" placeholder="Title" formControlName="title" />
  <input type="text" placeholder="Brand" formControlName="brand" />
  <input type="text" placeholder="Manufacturer" formControlName="manufacturer" />
  <input type="number" placeholder="Price" formControlName="price" />

  <button type="submit">Save</button>
</form>

<h2>Product List</h2>

<table border="10">
  <tr *ngFor="let p of products$ | async">
    <td>{{ p.productId }}</td>
    <td>{{ p.title }}</td>
    <td>{{ p.brand }}</td>
    <td>{{ p.manufacturer }}</td>
    <td>{{ p.price }}</td>
  </tr>
</table>


```
