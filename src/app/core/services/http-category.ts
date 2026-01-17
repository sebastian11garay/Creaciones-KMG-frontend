import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class HttpCategory {
  constructor( private http: HttpClient){}
  
  createCategory( category: any ){
  return this.http.post('http://localhost:3000/api/v1/category', category);
  }


}
