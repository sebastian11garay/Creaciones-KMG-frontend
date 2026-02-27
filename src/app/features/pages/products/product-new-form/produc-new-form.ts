import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, of } from 'rxjs';
import { HttpCategory } from '../../../../core/services/http-category';
import { HttpProduct } from '../../../../core/services/http-product';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-produc-new-form',
  imports: [ReactiveFormsModule],
  templateUrl: './produc-new-form.html',
  styleUrl: './produc-new-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProducNewForm implements OnInit {
  private httpCategory = inject(HttpCategory);
  private httpProduct = inject(HttpProduct);
  private route = inject(ActivatedRoute);

  categories = signal<any[]>([]);
  types: string[] = ['Dish', 'Ingredient', 'Addon'];

  formData = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    description: new FormControl('', [Validators.required, Validators.minLength(10)]),
    category: new FormControl('', [Validators.required]),
    type: new FormControl('Dish', [Validators.required]),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    stock: new FormControl(0),
    status: new FormControl('active'),

  });

  isEdit = false;

  ngOnInit(): void {
    this.isEdit = this.route.snapshot.params['id'] !== undefined;
    console.log(this.isEdit, this.route.snapshot.params['id'])
    this.httpCategory.getAllCategories().pipe(
      catchError(() => of([]))
    ).subscribe((response: any) => {
      // Manejar si la API devuelve un arreglo directamente o un objeto con propiedad
      const data = Array.isArray(response) ? response : (response?.categories || response?.data || []);
      this.categories.set(data);
    });

    if (this.isEdit) {
      const id = this.route.snapshot.paramMap.get('id');
      this.loadProductData(id!);
    }
  }

  crearNew() {
    if (this.formData.valid) {
      this.httpProduct.createProduct(this.formData.value).subscribe({
        next: (data) => {
          console.log('Producto creado exitosamente', data);
          this.formData.reset();
        },
        error: (err) => {
          console.error('Error creando producto', err);
        },
      });
    } else {
      this.formData.markAllAsTouched();
    }
  }

  actualizarProduct() {
    const id = this.route.snapshot.paramMap.get('id');
    if (this.formData.valid && id) {
      console.log('Actualizando producto con datos:', this.formData.value);
      this.httpProduct.updateProduct(id, this.formData.value).subscribe({
        next: (data) => {
          console.log('Producto actualizado exitosamente', data);
        },
        error: (err) => console.error('Error actualizando producto', err)
      });
    } else {
      console.error('Formulario no válido o ID ausente');
      this.formData.markAllAsTouched();
    }
  }

  onSubmit() {
    if (this.isEdit) {
      this.actualizarProduct();
    } else {
      this.crearNew();
    }
  }

  private loadProductData(id: string) {
    this.httpProduct.getProductsId(id).subscribe({
      next: (product: any) => {
        // Asumiendo que la API devuelve { product: { ... } } o directamente el objeto
        const productData = product.product || product.productFound;

        console.log(product);

        this.formData.setValue({
          name: productData.name,
          description: productData.description,
          category: productData.category,
          type: '',
          price: productData.price,
          stock: productData.stock,
          status: productData.status,
        });
      },
      error: (err) => console.error('Error cargando producto', err)
    });
  }


  onReset() {
    this.formData.setValue({
      name: '',
      description: '',
      category: '',
      type: 'Dish',
      price: 0,
      stock: 0,
      status: 'active',
    });
  }
}