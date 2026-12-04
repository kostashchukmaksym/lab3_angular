import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/product.model';
import { ProductsService } from '../../core/products.service';
import { ProductStatsComponent } from './product-stats.component';

@Component({
  selector: 'app-products-list',
  imports: [RouterLink, ProductStatsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './products-list.component.html',
})
export class ProductsListComponent implements OnInit {
  private readonly service = inject(ProductsService);

  readonly pageSize = 5;

  products = signal<Product[]>([]);
  loading = signal(false);
  error = signal('');
  selectedCategory = signal('');
  page = signal(1);

  categories = computed(() => [...new Set(this.products().map((p) => p.category))].sort());

  filteredProducts = computed(() => {
    const category = this.selectedCategory();
    return category ? this.products().filter((p) => p.category === category) : this.products();
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.filteredProducts().length / this.pageSize)));

  pagedProducts = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.filteredProducts().slice(start, start + this.pageSize);
  });

  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.service.list().subscribe({
      next: (data) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Не вдалося завантажити товари. Перевірте, чи запущено json-server.');
        this.loading.set(false);
      },
    });
  }

  onCategoryChange(event: Event) {
    this.selectedCategory.set((event.target as HTMLSelectElement).value);
    this.page.set(1);
  }

  goTo(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.page.set(page);
    }
  }

  remove(product: Product) {
    if (product.id === undefined || !confirm(`Видалити «${product.title}»?`)) {
      return;
    }
    this.service.delete(product.id).subscribe({
      next: () => {
        this.products.update((items) => items.filter((p) => p.id !== product.id));
        if (this.page() > this.totalPages()) {
          this.page.set(this.totalPages());
        }
      },
      error: () => this.error.set('Не вдалося видалити товар.'),
    });
  }
}
