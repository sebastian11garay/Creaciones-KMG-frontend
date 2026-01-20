import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpCategory } from '../../../../core/services/http-category';
import { JsonPipe, LowerCasePipe } from '@angular/common';
import { HttpProduct } from '../../../../core/services/http-product';


@Component({
  selector: 'app-produc-new-form',
  imports: [ReactiveFormsModule,LowerCasePipe,JsonPipe],
  templateUrl: './produc-new-form.html',
  styleUrl: './produc-new-form.css',
})
export class ProducNewForm {
  edad: number =0;
  categories: any[] = [];
  types: string[] = ['Dish', 'Ingredient', 'Addon'];

  //ATRIBUTO PARA ALMACENAR LOS DATOS DEL FORMULARIO
  public formData!: FormGroup;
  
  constructor(
    private httpCategory: HttpCategory,
    private httpProduct: HttpProduct
  ){
    //DEFINIDO EL FORMULARIO
    this.formData = new FormGroup({
      name: new FormControl ('', [Validators.required, Validators.minLength(3)] ),
      description: new FormControl(''),
      category: new FormControl('', [Validators.required]),
      type: new FormControl('dish', [Validators.required]),
      price: new FormControl(0, [Validators.required,Validators.min(0)] ),
      image_url: new FormControl('', [Validators.required, Validators.minLength(10)]),
      stock:new FormControl (0),
      status:new FormControl('active'),

    });
  }

  onSubmit (){
    if(this.formData.valid){
      console.log('envia estos datos al servicio',this.formData.value);

    this.httpProduct.createProduct(this.formData. value).subscribe({
      next:(data : any) =>{
        console.log('crea producto exitosamente');
    },

      error: (err : any)=>{
      console.error('error',err);
  },

      comolete: () =>{
      console.log('accion completada');
      this.formData.reset();
      }
    });
    
     }else{
      console.error('formulario no valido');
    }
  };

onReset(){
  this.formData.setValue({
      name: '',
      description: '',
      category: '',
      type: 'dish',
      price: 0,
      image_url: '', 
      stock: 0,
      status: ""
});
}


ngOnInit (): void{
  this.httpCategory.getAllCategories().subscribe({
    next:(data: any) =>{
      console.log(data.getAllCategories);
      this.categories = data.categories;
    },
    error:(err: any) =>{
      console.error('Error al obtener categorias',err);
    }
  });
}

ngOnChanges(): void{
  console.log('ngOnChanges')
}

ngOnDestroy(): void{
  console.log('ngOnDestroy')
}

ngAfterContentInit(): void{
  console.log('ngAfterContentInit')
}
}