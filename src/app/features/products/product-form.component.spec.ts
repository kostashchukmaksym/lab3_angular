import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductsService } from '../../core/products.service';
import { ProductFormComponent } from './product-form.component';

describe('ProductFormComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFormComponent],
      providers: [provideRouter([]), { provide: ProductsService, useValue: {} }],
    }).compileComponents();
  });

  it('should be invalid when empty', () => {
    const fixture = TestBed.createComponent(ProductFormComponent);
    expect(fixture.componentInstance.form.invalid).toBe(true);
  });

  it('should be valid with correct values', () => {
    const fixture = TestBed.createComponent(ProductFormComponent);
    fixture.componentInstance.form.setValue({ title: 'Mouse', price: 800, category: 'Peripherals', stock: 12 });
    expect(fixture.componentInstance.form.valid).toBe(true);
  });

  it('should reject price below 1 and fractional stock', () => {
    const fixture = TestBed.createComponent(ProductFormComponent);
    fixture.componentInstance.form.setValue({ title: 'Mouse', price: 0, category: 'P', stock: 1.5 });
    expect(fixture.componentInstance.form.controls.price.errors?.['min']).toBeTruthy();
    expect(fixture.componentInstance.form.controls.stock.errors?.['pattern']).toBeTruthy();
  });
});
