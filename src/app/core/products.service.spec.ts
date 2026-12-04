import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Product } from './product.model';
import { ProductsService } from './products.service';

describe('ProductsService', () => {
  const url = 'http://localhost:3000/products';
  const sample: Product = { id: 1, title: 'A', price: 10, category: 'X', stock: 1 };
  let service: ProductsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should list products', () => {
    service.list().subscribe((data) => expect(data.length).toBe(2));
    const req = httpMock.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush([sample, { ...sample, id: 2, title: 'B' }]);
  });

  it('should get a product by id', () => {
    service.get(1).subscribe((data) => expect(data.title).toBe('A'));
    const req = httpMock.expectOne(`${url}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(sample);
  });

  it('should create a product', () => {
    service.create(sample).subscribe((data) => expect(data.id).toBe(1));
    const req = httpMock.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(sample);
    req.flush(sample);
  });

  it('should update a product', () => {
    service.update(1, sample).subscribe();
    const req = httpMock.expectOne(`${url}/1`);
    expect(req.request.method).toBe('PUT');
    req.flush(sample);
  });

  it('should delete a product', () => {
    service.delete(1).subscribe();
    const req = httpMock.expectOne(`${url}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
