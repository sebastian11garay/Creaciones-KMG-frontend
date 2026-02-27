import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, switchMap, take } from 'rxjs';
import { HttpAuth } from './http-auth';

@Injectable({
  providedIn: 'root',
})
export class HttpProduct {
  private http = inject(HttpClient);
  private httpAuth = inject(HttpAuth);
  private apiUrl = 'http://localhost:3000/api/v1/products';

  private getAuthHeaders() {
    return this.httpAuth.currentToken.pipe(
      take(1),
      switchMap(token => {
        const headers = new HttpHeaders({ 'X-Token': token ?? '' });
        return [headers];
      })
    );
  }

  getAllProducts(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  createProduct(newProduct: any): Observable<any> {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.post<any>(this.apiUrl, newProduct, { headers }))
    );
  }

  getProductsId(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  updateProduct(id: string, updateProduct: any): Observable<any> {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.patch<any>(`${this.apiUrl}/${id}`, updateProduct, { headers }))
    );
  }

  deleteProduct(id: string): Observable<any> {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.delete(`${this.apiUrl}/${id}`, { headers }))
    );
  }
}
