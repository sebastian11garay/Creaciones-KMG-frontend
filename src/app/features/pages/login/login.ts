import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpAuth } from '../../../core/services/http-auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  formData!: FormGroup;

  constructor(
    private httpAuth: HttpAuth,
    private router: Router

  ) {
    this.formData = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)])

    });
  }

  onSubmit() {
    if (this.formData.valid) {
      console.log(this.formData.value);

      this.httpAuth.login(this.formData.value).subscribe({
        next: data => {
          console.log('Inicio de sesión exitoso', data);
        },

        error: (error) => {
          console.error('Error al iniciar sesión:', error.message);
        },

        complete: () => {
          console.log('Proceso de inicio de sesión completado');
        }
      })


    } else {
      console.log('Formulario inválido');
      this.formData.markAllAsTouched();
    }
  }

  onReset() {
    this.formData.reset();
    this.formData.markAllAsTouched();
  }
}

