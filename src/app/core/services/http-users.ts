import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class HttpUsers {
constructor(private paquita: HttpClient) {}  
createUser (user: any) {
 return this.paquita.post('http://localhost:3000/api/v1/users',user);
}
}
