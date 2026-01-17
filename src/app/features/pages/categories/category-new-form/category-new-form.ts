import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpCategory } from '../../../../core/services/http-category';

@Component({
  selector: 'app-category-new-form',
  imports: [ReactiveFormsModule],
  templateUrl: './category-new-form.html',
  styleUrl: './category-new-form.css',
})
export class CategoryNewForm {
  formData!: FormGroup
  
  constructor(private httpCategory: HttpCategory){
    this.formData = new FormGroup({
      name: new FormControl(''),
      description: new FormControl(''),
      image: new FormControl(''),
      stock: new FormControl(''),
      isActive: new FormControl(true),

    });
  }
  onSubmit(){
    console.log(this.formData.value);
    this.httpCategory.createCategory(this.formData.value).subscribe({
      next:(data) => {
        console.log(data);
      },
      error:(error) => {
        console.error(error);
      },
      complete:() => {
        console.log('limpie los campos del formulario');
      }
    });
  }
}
