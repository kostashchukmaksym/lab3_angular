import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { Product } from '../../core/product.model';
import { ProductsService } from '../../core/products.service';
import { ProductsListComponent } from './products-list.component';

const data: Product[] = Array.from({ length: 7 }, (_, i) => ({
  id: i + 1,
  title: `Item ${i + 1}`,
  price: 100 + i,
  category: i % 2 === 0 ? 'A' : 'B',
  stock: i,
}));

describe('ProductsListComponent', () => {
  beforeEach(async () => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    await TestBed.configureTestingModule({
      imports: [ProductsListComponent],
      providers: [
        provideRouter([]),
        { provide: ProductsService, useValue: { list: () => of(data), delete: () => of(undefined) } },
      ],
    }).compileComponents();
  });

  it('should show first page of products', async () => {
    const fixture = TestBed.createComponent(ProductsListComponent);
    await fixture.whenStable();
    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('ul.list li');
    expect(items.length).toBe(5);
  });

  it('should filter by category and reset page', async () => {
    const fixture = TestBed.createComponent(ProductsListComponent);
    await fixture.whenStable();
    const component = fixture.componentInstance;
    component.goTo(2);
    component.onCategoryChange({ target: { value: 'B' } } as unknown as Event);
    await fixture.whenStable();
    expect(component.page()).toBe(1);
    expect(component.filteredProducts().length).toBe(3);
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('ul.list li').length).toBe(3);
  });

  it('should remove product from the list', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const fixture = TestBed.createComponent(ProductsListComponent);
    await fixture.whenStable();
    fixture.componentInstance.remove(data[0]);
    expect(fixture.componentInstance.products().length).toBe(6);
  });
});
