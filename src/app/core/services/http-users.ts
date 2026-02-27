import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { HttpAuth } from './http-auth';
import { map, switchMap, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpUsers {
  private http = inject(HttpClient);
  private httpAuth = inject(HttpAuth);
  private apiUrl = 'http://localhost:3000/api/v1/users';

  private getAuthHeaders() {
    return this.httpAuth.currentToken.pipe(
      take(1),
      switchMap(token => {
        const headers = new HttpHeaders({ 'X-Token': token ?? '' });
        return [headers];
      })
    );
  }

  createUser(user: any) {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.post<any>(this.apiUrl, user, { headers }))
    );
  }

  getUserById(id: string) {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.get<any>(`${this.apiUrl}/${id}`, { headers }))
    );
  }

  // El backend devuelve { users: [...] }, extraemos el array
  getUsers() {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.get<any>(this.apiUrl, { headers })),
      map(response => response.users ?? [])
    );
  }

  deleteUser(id: string) {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.delete(`${this.apiUrl}/${id}`, { headers }))
    );
  }

  updateUser(id: string, user: any) {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.patch<any>(`${this.apiUrl}/${id}`, user, { headers }))
    );
  }
}