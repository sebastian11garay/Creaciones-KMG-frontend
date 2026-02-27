import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpAuth } from '../../../core/services/http-auth';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  formData!: FormGroup

  constructor(private httpAuth: HttpAuth) {
    this.formData = new FormGroup({
      name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(8)]),
      username: new FormControl('', [Validators.required])

    });
  }

  onSubmit() {
    if (this.formData.valid) {
      console.log(this.formData.value);

      this.httpAuth.register(this.formData.value).subscribe({
        next: (data) => {
          console.log('Registro exitoso', data)
        },
        error: (error) => {
          console.error('Registro fallido', error)
        },
        complete: () => {
          console.log('Registro completado')
          this.formData.reset()
        }

      })


    } else {
      console.log('Formulario inválido');
      this.formData.markAllAsTouched
    }
  }

  onReset() {
    this.formData.reset();
    this.formData.markAllAsTouched();
  }
}


