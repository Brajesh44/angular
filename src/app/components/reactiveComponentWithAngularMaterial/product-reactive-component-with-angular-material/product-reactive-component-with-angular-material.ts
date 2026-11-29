import { Component, NgZone, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatTable, MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ProductService } from '../../../services/nonReactiveService/product.service';
import 'zone.js';
import {
  minValueField,
  optionalField,
  requiredField,
  validateForm,
} from '../../../sharedHelper/FormValidator';
import { BehaviorSubject, map, merge, Observable, startWith, Subject, switchMap, tap } from 'rxjs';
import { Products } from '../../nonReactiveComponent/product.model';
import { CommonModule } from '@angular/common';
// ... rest of your imports ...

@Component({
  standalone: true,
  selector: 'app-product-reactive-component-with-angular-material',
  templateUrl: './product-reactive-component-with-angular-material.html',
  styleUrl: './product-reactive-component-with-angular-material.css',
  imports: [
    CommonModule,
    ReactiveFormsModule, // ✅ REQUIRED for formGroup
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,

  ],
})
export class ProductReactiveComponentWithAngularMaterial {
  productForm: FormGroup;
  displayedColumns: string[] = ['productId', 'title', 'brand', 'manufacturer', 'price'];

  constructor(
    private fb: FormBuilder,
    private ngZone: NgZone,
    private productService: ProductService,
  ) {
    this.productForm = this.fb.group({
      productId: requiredField(),
      title: requiredField(),
      brand: optionalField(),
      manufacturer: optionalField(),
      price: minValueField(0, 1),
    });
  }

  // private save$ = new Subject<void>();

  // readonly products$: Observable<Products[]> = this.save$.pipe(
  //   startWith(void 0), // initial load
  //   switchMap(() => this.productService.createProduct(this.productForm.getRawValue() as Products)),
  //   tap(() => this.productForm.reset({ price: 0 })),
  //   switchMap(() => this.productService.getProduct()),
  // );

  // saveProduct(): void {
  //   if (this.productForm.invalid) return;
  //   validateForm(this.productForm);
  //   this.save$.next(); // trigger reactive save + reload
  // }

  //   private reload$ = new BehaviorSubject<void>(undefined);
  //
  //   readonly dataSource$: Observable<MatTableDataSource<Products>> = this.reload$.pipe(
  //     switchMap(() => this.productService.getProduct()),
  //     map((products: Products[]) => new MatTableDataSource(products)), // Convert the array to a MatTableDataSource
  //     startWith(new MatTableDataSource<Products>([])), // Provide initial empty source
  //   );
  //
  //   saveProduct(): void {
  //     if (this.productForm.invalid) return;
  //
  //     this.productService
  //       .createProduct(this.productForm.value as Products)
  //       .pipe(
  //         tap(() => this.productForm.reset({ price: 0 })), // reset form
  //         tap(() => this.ngZone.run(() => this.reload$.next())),
  //       )
  //       .subscribe();
  //   }

  private save$ = new Subject<Products>();


  // The main stream that handles everything

  readonly dataSource$: Observable<MatTableDataSource<Products>> = merge(
    this.save$.pipe(
      switchMap((newProduct) => this.productService.createProduct(newProduct)),
      tap(() => this.productForm.reset({ price: 0 })),
      // After save, trigger a reload immediately within the pipe
      switchMap(() => this.productService.getProduct()),
    ),
  ).pipe(
    // Start the whole process with an initial data fetch
    startWith([] as Products[]), // Start with an empty array or initial load service call
    switchMap(() => this.productService.getProduct()), // Initial fetch
    map((products: Products[]) => new MatTableDataSource(products)),
  );

  // The save method now just pushes the form value into the save$ stream
  saveProduct(): void {
    if (this.productForm.invalid) return;
    this.save$.next(this.productForm.value as Products);
  }
}
