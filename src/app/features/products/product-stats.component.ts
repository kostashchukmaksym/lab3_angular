import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Product } from '../../core/product.model';

@Component({
  selector: 'app-product-stats',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="stats">
      <h3>Статистика</h3>
      <p>Кількість товарів: {{ count() }}</p>
      <p>Середня ціна: {{ averagePrice() }} грн</p>
      <p>Загальний запас: {{ totalStock() }} шт.</p>
    </section>
  `,
})
export class ProductStatsComponent {
  products = input.required<Product[]>();

  count = computed(() => this.products().length);
  totalStock = computed(() => this.products().reduce((sum, p) => sum + p.stock, 0));
  averagePrice = computed(() => {
    const items = this.products();
    return items.length ? Math.round(items.reduce((sum, p) => sum + p.price, 0) / items.length) : 0;
  });
}
