import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { email, form } from '@angular/forms/signals';
import { HttpUsers } from '../../../../core/services/http-users';

@Component({
  selector: 'app-user-new-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-new-form.html',
  styleUrl: './user-new-form.css',
})
export class UserNewForm {
  formData! : FormGroup;

  constructor(private fulanito: HttpUsers) {
    this.formData = new FormGroup ({
      name: new FormControl(''),
      username: new FormControl(''),
      email: new FormControl(''),
      password: new FormControl(''),
      role: new FormControl('registered'),
      isActive: new FormControl('')
    });
  }

  onSubmit(){
    console.log(this.formData.value);
    this.fulanito.createUser(this.formData.value). subscribe({
      next: (data) => {
      console.log(data);
      },

      error: () => {
        console.error();
      },

      complete: () => {
        console.log('Limpie los campos del formulario');
      }
    });
  }
}
