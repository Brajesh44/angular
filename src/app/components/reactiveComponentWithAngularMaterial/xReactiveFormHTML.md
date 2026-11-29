# HTML Reactive Form (Template-Driven Forms)

### 🧩 Angular Reactive Forms – Two Layers

### Reactive Forms in Angular are built in two distinct layers:

1. Core Reactive Forms (Angular Forms API)
2. UI Layer (Angular Material Form Controls)

##### 1️⃣ Core Reactive Forms (FormGroup + FormControlName)

1. 👉 Framework feature
2. 👉 Comes from @angular/forms
3. 👉 Handles form state, validation, and data model

#### _📦 Required Module_

```js
import { ReactiveFormsModule } from '@angular/forms';
```

🔹 Key Building Blocks

| Concept           | Purpose                     |
| ----------------- | --------------------------- |
| `FormGroup`       | Group of form controls      |
| `FormControl`     | Single form field           |
| `FormArray`       | Dynamic list of controls    |
| `formGroup`       | Bind form model to `<form>` |
| `formControlName` | Bind control to input       |
| `Validators`      | Sync / async validations    |

### Example (Pure Reactive Form)

```ts
productForm = new FormGroup({
  productId: new FormControl('', Validators.required),
  title: new FormControl('', Validators.required),
  price: new FormControl(0, Validators.min(1)),
});
```

#### Template (HTML)

```html
<form [formGroup]="productForm">
  <input formControlName="productId" />
  <input formControlName="title" />
  <input formControlName="price" type="number" />
</form>
```

#### 2️⃣ Angular Material + Reactive Forms

1. 👉 UI / Design layer
2. 👉 Comes from @angular/material
3. 👉 Uses Reactive Forms under the hood
4. ⚠️ Angular Material does NOT replace Reactive Forms
   It only enhances the UI

## Required Material Modules

Install Angular Material

```js
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
```

```ts
@Component({
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,

    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatRadioModule,
    MatDatepickerModule,
    MatNativeDateModule,

    MatButtonModule,
    MatTableModule,
  ],
})
export class ProductComponent {}
```

### FULL FEATURE-BASED IMPORT SET (INPUT + TABLE)

```ts
@Component({
  standalone: true,
  imports: [
    // ----------------------------------------
    // Angular core module
    // ----------------------------------------
    CommonModule,
    // ✔ Enables *ngIf, *ngFor, pipes (| async, | date)
    // ✔ Required in standalone components

    // ----------------------------------------
    // Reactive Forms (FormGroup, FormControl)
    // ----------------------------------------
    ReactiveFormsModule,
    // ✔ Required for reactive forms
    // ✔ Enables formGroup, formControlName, Validators
    // ✔ Works with both plain HTML and Angular Material inputs

    // ----------------------------------------
    // Angular Material Form Container
    // ----------------------------------------
    MatFormFieldModule,
    // ✔ Provides <mat-form-field>
    // ✔ Handles labels, hints, errors, floating behavior
    // ✔ Wrapper for Material input components

    // ----------------------------------------
    // Angular Material Input Controls
    // ----------------------------------------
    MatInputModule,
    // ✔ Used for text, number, email, password, textarea
    // ✔ Applied via <input matInput>

    MatSelectModule,
    // ✔ Used for dropdowns
    // ✔ <mat-select> with <mat-option>

    MatCheckboxModule,
    // ✔ Used for boolean inputs (true/false)
    // ✔ <mat-checkbox formControlName="...">

    MatRadioModule,
    // ✔ Used when user must select ONE option
    // ✔ <mat-radio-group>

    MatDatepickerModule,
    // ✔ Used for date input selection
    // ✔ <input matInput [matDatepicker]="picker">

    MatNativeDateModule,
    // ✔ Provides native JS Date support
    // ✔ Required dependency for MatDatepickerModule

    // ----------------------------------------
    // User Actions
    // ----------------------------------------

    MatButtonModule,

    // ✔ Used for actions like Save, Cancel, Submit
    // ✔ <button mat-raised-button>

    // ----------------------------------------
    // Data Display
    // ----------------------------------------
    MatTableModule,
    // ✔ Used to display tabular data
    // ✔ <table mat-table>
    // ✔ Commonly used to render submitted or fetched data
  ],
})
export class ProductComponent {}
```

#### Product.ts File

```ts
productForm = new FormGroup({
  productId: new FormControl('', Validators.required),
  title: new FormControl('', Validators.required),
  brand: new FormControl('', Validators.required),
  manufacturer: new FormControl('', Validators.required),
  price: new FormControl(0, Validators.min(1)),
});
```
