import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { HttpCategory } from '../../../../core/services/http-category';

@Component({
  selector: 'app-category-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './category-edit.html',
  styleUrl: './category-edit.css',
})
export class CategoryEdit implements OnInit, OnDestroy {

  formdata: FormGroup;
  categoryId: string | null = null;
  private routeSub: Subscription | undefined;
  private updateSub: Subscription | undefined;

  constructor(
    private activatedRoute: ActivatedRoute,
    private httpCategory: HttpCategory,
    private router: Router
  ) {
    this.formdata = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      description: new FormControl('', [Validators.required, Validators.minLength(15), Validators.maxLength(150)])
    });
  }

  ngOnInit() {
    this.categoryId = this.activatedRoute.snapshot.paramMap.get('id');

    if (this.categoryId) {
      this.routeSub = this.httpCategory.getCategoryById(this.categoryId).subscribe({
        next: (data: any) => {
          console.log('Categoria cargada:', data);
          this.formdata.patchValue({
            name: data.name,
            description: data.description
          });
        },
        error: (err) => {
          console.error('Error cargando categoría:', err);
        }
      });
    }
  }

  ngOnDestroy(): void {
    if (this.routeSub) this.routeSub.unsubscribe();
    if (this.updateSub) this.updateSub.unsubscribe();
  }

  onSubmit() {
    if (this.formdata.valid && this.categoryId) {
      console.log('Enviando datos:', this.formdata.value);
      this.updateSub = this.httpCategory.updateCategoryById(
        this.categoryId,
        this.formdata.value
      ).subscribe({
        next: (data) => {
          console.log('Categoría actualizada:', data);
          this.formdata.reset();
          this.router.navigateByUrl('/dashboard/category');
        },
        error: (err) => {
          console.error('Error actualizando categoría:', err);
        },
        complete: () => {
          this.formdata.markAllAsTouched();
        }
      });
    } else {
      console.log('Formulario inválido');
      this.formdata.markAllAsTouched();
    }
  }
}

