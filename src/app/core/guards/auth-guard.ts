import { CanActivateFn } from '@angular/router';
import { HttpAuth } from '../services/http-auth';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { Router } from '@angular/router';


export const authGuard: CanActivateFn = (route, state) => {
  //paso1: INYECTAR LA DEPENDENCIA DE HTTPAUTH PARA VERIFIFCAR EL ESTADO DE AUTENTICACION
  const httpAuth = inject(HttpAuth);
  //paso2: INYECTAR LA DEPENDENCIA DE ROUTER PARA REDIRECCIONAR
  const router = inject(Router);
  //paso3: RETORNAR UN OBSERVABLE QUE EMITE UN BOOLEANO
  return httpAuth.checkStatus().pipe(
    tap((isAuthenticated)=>{
      if(!isAuthenticated){
        router.navigateByUrl('/login');
      }
    })
  );
}
