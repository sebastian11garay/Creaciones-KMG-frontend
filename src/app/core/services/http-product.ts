import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class HttpProduct {
  constructor(private http: HttpClient) {}
  // private http = inject(HttpClient);

  createProduct(){
    return this.http.get('http://localhost:3000/api/v1/product');
  }

  // constructor( private http: HttpClient){}
  
}
