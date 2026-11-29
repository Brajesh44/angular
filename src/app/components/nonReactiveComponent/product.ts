import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/nonReactiveService/product.service';
import { Products } from './product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  productsProperties: Products = {
    productId: '',
    title: '',
    brand: '',
    manufacturer: '',
    price: 0,
  };
  productsx?: Products[] = [];
  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef,
  ) {
    console.log('xxxxxxxxxx');
  }
  ngOnInit(): void {
    this.loadProducts();
  }

  saveProduct() {
    this.productService.createProduct(this.productsProperties).subscribe({
      next: () => {
        this.productsProperties = {
          productId: '',
          title: '',
          brand: '',
          manufacturer: '',
          price: 0,
        };
        this.loadProducts();
      },
      error: (err) => console.error(err),
    });
  }

  loadProducts() {
    this.productService.getProduct().subscribe({
      next: (data) => {
        ((this.productsx = data), this.cdr.detectChanges());
      },
      error: (err) => console.error(err),
    });
  }
}
