import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductReactiveComponentWithFormControlName } from './product-reactive-component-with-form-control-name';

describe('ProductReactiveComponentWithFormControlName', () => {
  let component: ProductReactiveComponentWithFormControlName;
  let fixture: ComponentFixture<ProductReactiveComponentWithFormControlName>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductReactiveComponentWithFormControlName]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductReactiveComponentWithFormControlName);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
