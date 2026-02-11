import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../interfaces/user';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ResponseLogin } from '../interfaces/response-login';
import { Router } from '@angular/router';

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
    return this.http.post<Partial<User>>('http://localhost:3000/api/auth/register', credentials);
  }

  login(credentials: Partial<User>): Observable<ResponseLogin> {
    return this.http.post<ResponseLogin>('http://localhost:3000/api/auth/login', credentials).pipe(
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

}
