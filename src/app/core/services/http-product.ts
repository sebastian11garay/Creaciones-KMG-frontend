import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class HttpProduct {
  constructor(private http: HttpClient) {}
  // private http = inject(HttpClient);

  createProduct(newProduct: any){
    return this.http.post('http://localhost:3000/api/v1/product',newProduct);
  }

  // constructor( private http: HttpClient){}
  
}
