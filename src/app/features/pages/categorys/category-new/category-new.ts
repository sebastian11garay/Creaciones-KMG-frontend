import { Component, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpCategory } from '../../../../core/services/http-category';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-category-new',
  imports: [ReactiveFormsModule],
  templateUrl: './category-new.html',
  styleUrl: './category-new.css',
})
export class CategoryNew implements OnDestroy {

  formdata: FormGroup;
  registerSuscribed!: Subscription;

  constructor(
    private httpCategory: HttpCategory,
    private router: Router
  ) {
    this.formdata = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      description: new FormControl('', [Validators.required, Validators.minLength(15), Validators.maxLength(150)])
    });
  }

  ngOnDestroy(): void {
    if (this.registerSuscribed) {
      this.registerSuscribed.unsubscribe();
    }
  }

  OnSubmit() {
    if (this.formdata.valid) {
      console.log(this.formdata.value);
      this.registerSuscribed = this.httpCategory.createCategories(this.formdata.value).subscribe({
        next: (data) => {
          console.log('Categoría creada:', data);
          this.formdata.reset();
          // Navegar a la lista de categorías después de crear
          this.router.navigateByUrl('/dashboard/categories');
        },
        error: (error) => {
          console.error('Error al crear la categoría:', error);
        }
      });
    } else {
      console.log('Formulario inválido');
      this.formdata.markAllAsTouched();
    }
  }
}
