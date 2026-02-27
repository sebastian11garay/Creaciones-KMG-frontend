import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpUsers } from '../../../../core/services/http-users';

@Component({
  selector: 'app-user-edit-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-edit-form.html',
  styleUrl: './user-edit-form.css',
})
export class UserEditForm implements OnInit {
  private httpUsers = inject(HttpUsers);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  public userId = '';
  public errorMessage = '';
  public successMessage = '';
  public cargando = true;

  public formData = new FormGroup({
    name: new FormControl('', [Validators.required]),
    username: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl(''),   // Opcional al editar
    role: new FormControl('registered', [Validators.required]),
    isActive: new FormControl(true),
  });

  ngOnInit() {
    this.userId = this.route.snapshot.paramMap.get('id') ?? '';

    if (!this.userId) {
      this.router.navigate(['/dashboard/users']);
      return;
    }

    this.httpUsers.getUserById(this.userId).subscribe({
      next: (data: any) => {
        const user = data.userFound ?? data;
        this.formData.patchValue({
          name: user.name,
          username: user.username,
          email: user.email,
          role: user.role,
          isActive: user.isActive,
        });
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar usuario:', err);
        this.errorMessage = 'No se pudo cargar el usuario.';
        this.cargando = false;
      }
    });
  }

  onSubmit() {
    if (this.formData.invalid) {
      this.formData.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    // Solo enviar password si fue modificado
    const payload: any = { ...this.formData.value };
    if (!payload.password) {
      delete payload.password;
    }

    this.httpUsers.updateUser(this.userId, payload).subscribe({
      next: (data: any) => {
        if (data?.msg) {
          this.errorMessage = data.msg;
          return;
        }
        this.successMessage = 'Usuario actualizado correctamente';
        setTimeout(() => this.router.navigate(['/dashboard/users']), 1500);
      },
      error: (err) => {
        console.error('Error al actualizar usuario:', err);
        this.errorMessage = 'No se pudo actualizar el usuario. Intenta de nuevo.';
      }
    });
  }

  onCancel() {
    this.router.navigate(['/dashboard/users']);
  }

  get nameInvalid() { return this.formData.get('name')?.invalid && this.formData.get('name')?.touched; }
  get usernameInvalid() { return this.formData.get('username')?.invalid && this.formData.get('username')?.touched; }
  get emailInvalid() { return this.formData.get('email')?.invalid && this.formData.get('email')?.touched; }
}
