import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../core/product.model';
import { ProductsService } from '../../core/products.service';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a routerLink="/products">← До списку</a>
    <h2>{{ productId() ? 'Редагування товару' : 'Новий товар' }}</h2>

    @if (loading()) {
      <p>Loading...</p>
    }
    @if (error()) {
      <p class="error">{{ error() }}</p>
    }

    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <label>
        Назва
        <input formControlName="title" placeholder="Name" />
      </label>
      @if (invalid('title')) {
        <small class="error">Назва обов'язкова (мінімум 2 символи).</small>
      }

      <label>
        Ціна
        <input formControlName="price" type="number" placeholder="Price" />
      </label>
      @if (invalid('price')) {
        <small class="error">Ціна має бути не менше 1.</small>
      }

      <label>
        Категорія
        <input formControlName="category" placeholder="Category" />
      </label>
      @if (invalid('category')) {
        <small class="error">Категорія обов'язкова.</small>
      }

      <label>
        Кількість на складі
        <input formControlName="stock" type="number" placeholder="Stock" />
      </label>
      @if (invalid('stock')) {
        <small class="error">Вкажіть ціле число від 0.</small>
      }

      <button type="submit" [disabled]="form.invalid || saving()">Save</button>
    </form>
  `,
})
export class ProductFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(ProductsService);

  productId = signal<number | null>(null);
  loading = signal(false);
  saving = signal(false);
  error = signal('');

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    price: [0, [Validators.required, Validators.min(1)]],
    category: ['', Validators.required],
    stock: [0, [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      return;
    }
    this.productId.set(Number(id));
    this.loading.set(true);
    this.service.get(Number(id)).subscribe({
      next: (product) => {
        this.form.patchValue(product);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Не вдалося завантажити товар.');
        this.loading.set(false);
      },
    });
  }

  invalid(name: 'title' | 'price' | 'category' | 'stock') {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value: Product = this.form.getRawValue();
    const id = this.productId();
    const request = id === null ? this.service.create(value) : this.service.update(id, value);

    this.saving.set(true);
    request.subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => {
        this.error.set('Не вдалося зберегти товар.');
        this.saving.set(false);
      },
    });
  }
}
