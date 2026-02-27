import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { BehaviorSubject, map, Observable, of, switchMap, tap, throwError } from 'rxjs';
import { User } from '../interfaces/user';
import { ResponseLogin } from '../interfaces/response-login';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class HttpAuth {
  //1 BehaviatorSubject para manejar los datos del usuario y token (fuente de persistencia de datos)
  private currentUser = new BehaviorSubject<null | Partial<User>>(null);
  private cureentToken = new BehaviorSubject<null | string>(null);

  //2  definir el observable para datos actuales
  public currentUsers = this.currentUser.asObservable();
  public currentToken = this.cureentToken.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.getLocalStorageData();
  }

  register(credentials: Partial<User>): Observable<Partial<User>> {
    return this.http.post<Partial<User>>('http://localhost:3000/api/v1/auth/register', credentials);
  }

  login(credentials: Partial<User>): Observable<ResponseLogin> {
    return this.http.post<any>('http://localhost:3000/api/v1/auth/login', credentials).pipe(
      switchMap(data => {
        // El backend devuelve {msg} cuando hay un error (usuario no existe, contraseña inválida)
        if (data.msg) {
          return throwError(() => new Error(data.msg));
        }
        return of(data as ResponseLogin);
      }),
      tap(data => {
        if (data.token && data.user) {
          this.cureentToken.next(data.token);
          this.currentUser.next(data.user);
          this.saveLocalStorageData(data.token, data.user);
          this.router.navigate(['/dashboard']);
        }
      })
    );
  }

  saveLocalStorageData(token: string, userData: any) {
    localStorage.setItem('token', token);  //TOKEN STORAGE
    localStorage.setItem('user', JSON.stringify(userData)); //USER DATA STORAGE
    this.cureentToken.next(token);
    this.currentUser.next(userData);
  }

  getLocalStorageData() {
    const token = localStorage.getItem('token');
    this.cureentToken.next(token ? token : null);

    const user = localStorage.getItem('user');
    this.currentUser.next(user ? JSON.parse(user) : null);

    return {
      token, user
    }
  }

  clearLocalStorage() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.cureentToken.next(null);
    this.currentUser.next(null);
  }

  logout() {
    this.clearLocalStorage();
    this.router.navigate(['/login']);
  }

  checkStatus(): Observable<boolean> {
    const { token } = this.getLocalStorageData()
    if (!token) {
      this.clearLocalStorage();
      return of(false);
    }

    return this.http.get<any>('http://localhost:3000/api/v1/auth/renew-token').pipe(
      map((response) => {
        if (!response.token && !response.user) {
          return false;
        }

        this.saveLocalStorageData(response.token, response.user);
        return true;
      }),
      catchError((error) => {
        console.error('Error al renovar sesión:', error)
        return of(false);
      })
    );
  }
}


