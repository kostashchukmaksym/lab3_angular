import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../core/product.model';
import { ProductsService } from '../../core/products.service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a routerLink="/products">← До списку</a>

    @if (loading()) {
      <p>Loading...</p>
    }
    @if (error()) {
      <p class="error">{{ error() }}</p>
    }
    @if (product(); as p) {
      <h2>{{ p.title }}</h2>
      <p>Категорія: {{ p.category }}</p>
      <p>Ціна: {{ p.price }} грн</p>
      <p>На складі: {{ p.stock }} шт.</p>
      <a class="button" [routerLink]="['/products', p.id, 'edit']">Редагувати</a>
      <button type="button" class="danger" (click)="remove(p)">Видалити</button>
    }
  `,
})
export class ProductDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(ProductsService);

  product = signal<Product | null>(null);
  loading = signal(false);
  error = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading.set(true);
    this.service.get(id).subscribe({
      next: (data) => {
        this.product.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load');
        this.loading.set(false);
      },
    });
  }

  remove(product: Product) {
    if (product.id === undefined || !confirm(`Видалити «${product.title}»?`)) {
      return;
    }
    this.service.delete(product.id).subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => this.error.set('Не вдалося видалити товар.'),
    });
  }
}
