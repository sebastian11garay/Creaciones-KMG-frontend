import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HttpProduct } from '../../../../core/services/http-product';
import { catchError, of } from 'rxjs';

import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-produc-list',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './produc-list.html',
  styleUrl: './produc-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProducList implements OnInit {
  private httpProduct = inject(HttpProduct);
  private router = inject(Router);

  products = signal<any[]>([]);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.httpProduct.getAllProducts().pipe(
      catchError((err) => {
        console.error('Error loading products', err);
        return of([]);
      })
    ).subscribe((response: any) => {
      // Handle array or object with products property
      const data = Array.isArray(response) ? response : (response?.products || response?.data || []);
      this.products.set(data);
    });
  }

  onEdit(id: string): void {
    this.router.navigate(['/dashboard/product/edit', id]);
  }

  onDelete(id: string): void {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      this.httpProduct.deleteProduct(id).subscribe({
        next: () => {
          console.log('Producto eliminado');
          this.loadProducts();
        },
        error: (err) => console.error('Error deleting product', err)
      });
    }
  }
}
