import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductReactiveComponentWithAngularMaterial } from './product-reactive-component-with-angular-material';

describe('ProductReactiveComponentWithAngularMaterial', () => {
  let component: ProductReactiveComponentWithAngularMaterial;
  let fixture: ComponentFixture<ProductReactiveComponentWithAngularMaterial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductReactiveComponentWithAngularMaterial]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductReactiveComponentWithAngularMaterial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
