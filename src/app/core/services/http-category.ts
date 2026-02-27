import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, switchMap, take } from 'rxjs';
import { HttpAuth } from './http-auth';

@Injectable({
  providedIn: 'root',
})
export class HttpCategory {
  private http = inject(HttpClient);
  private httpAuth = inject(HttpAuth);
  private apiUrl = 'http://localhost:3000/api/v1/category';

  private getAuthHeaders() {
    return this.httpAuth.currentToken.pipe(
      take(1),
      switchMap(token => {
        const headers = new HttpHeaders({ 'X-Token': token ?? '' });
        return [headers];
      })
    );
  }

  getAllCategories(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  getCategoryById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  updateCategoryById(id: string, data: any): Observable<any> {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.patch<any>(`${this.apiUrl}/${id}`, data, { headers }))
    );
  }

  createCategory(data: any): Observable<any> {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.post<any>(this.apiUrl, data, { headers }))
    );
  }

  deleteCategoryById(id: string): Observable<any> {
    return this.getAuthHeaders().pipe(
      switchMap(headers => this.http.delete<any>(`${this.apiUrl}/${id}`, { headers }))
    );
  }
}
