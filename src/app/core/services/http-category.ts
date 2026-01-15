import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class HttpCategory {
  constructor( private http: HttpClient){}
  
  getAllCategorues(){
  return this.http.get('http://localhost:3000/api/v1/categories');
  }
}
