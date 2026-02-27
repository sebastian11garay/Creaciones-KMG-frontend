import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpUsers } from '../../../../core/services/http-users';

@Component({
  selector: 'app-user-new-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-new-form.html',
  styleUrl: './user-new-form.css',
})
export class UserNewForm {
  private httpUsers = inject(HttpUsers);
  private router = inject(Router);

  public errorMessage = '';
  public successMessage = '';

  public formData = new FormGroup({
    name: new FormControl('', [Validators.required]),
    username: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    role: new FormControl('registered', [Validators.required]),
    isActive: new FormControl(true),
  });

  onSubmit() {
    if (this.formData.invalid) {
      this.formData.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    this.httpUsers.createUser(this.formData.value).subscribe({
      next: (data) => {
        if (data.msg) {
          this.errorMessage = data.msg;
          return;
        }
        this.successMessage = 'Usuario creado exitosamente';
        setTimeout(() => this.router.navigate(['/dashboard/users']), 1500);
      },
      error: (err) => {
        console.error('Error al crear usuario:', err);
        this.errorMessage = 'No se pudo crear el usuario. Intenta de nuevo.';
      }
    });
  }

  onCancel() {
    this.router.navigate(['/dashboard/users']);
  }

  get nameInvalid() { return this.formData.get('name')?.invalid && this.formData.get('name')?.touched; }
  get usernameInvalid() { return this.formData.get('username')?.invalid && this.formData.get('username')?.touched; }
  get emailInvalid() { return this.formData.get('email')?.invalid && this.formData.get('email')?.touched; }
  get passwordInvalid() { return this.formData.get('password')?.invalid && this.formData.get('password')?.touched; }
}
