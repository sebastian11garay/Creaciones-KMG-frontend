import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpUsers } from '../../../../core/services/http-users';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { BehaviorSubject, switchMap } from 'rxjs';

@Component({
  selector: 'app-user-list',
  imports: [RouterLink, CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  private httpUsers = inject(HttpUsers);

  private refreshTrigger$ = new BehaviorSubject<void>(undefined);

  public users = toSignal(
    this.refreshTrigger$.pipe(switchMap(() => this.httpUsers.getUsers())),
    { initialValue: [] as any[] }
  );

  deleteUser(id: string) {
    if (confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      this.httpUsers.deleteUser(id).subscribe({
        next: () =>
          this.refreshTrigger$.next(),
        error: (err: any) =>
          console.error('Error al eliminar:', err)
      });
    }
  }
}
