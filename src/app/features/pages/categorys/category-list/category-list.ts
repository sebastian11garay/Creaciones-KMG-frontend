import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BehaviorSubject, map, switchMap } from 'rxjs';
import { HttpCategory } from '../../../../core/services/http-category';
import { Router, RouterLink } from "@angular/router";
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-category-list',
  imports: [RouterLink],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryList {
  private httpCategory = inject(HttpCategory);
  private router = inject(Router);

  private refreshTrigger$ = new BehaviorSubject<void>(undefined);

  public categories = toSignal(
    this.refreshTrigger$.pipe(
      switchMap(() => this.httpCategory.getAllCategories()),
      map((data: any) => Array.isArray(data) ? data : (data.categories || data.data || []))
    ),
    { initialValue: [] as any[] }
  );

  onDelete(id: string) {
    if (confirm('¿Estás seguro de que deseas eliminar esta categoría?')) {
      this.httpCategory.deleteCategoryById(id).subscribe({
        next: () => this.refreshTrigger$.next(),
        error: (error: any) => console.error(error)
      });
    }
  }

  onEdit(id: string) {
    this.router.navigateByUrl('/dashboard/category/edit/' + id);
  }

  loadData() {
    this.refreshTrigger$.next();
  }
}

