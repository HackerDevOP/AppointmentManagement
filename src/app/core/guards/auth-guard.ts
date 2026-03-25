import { CanActivateFn, Router } from '@angular/router';
import { userKey } from '../const/appointment-const';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const key = sessionStorage.getItem(userKey); 
  const router = inject(Router);
  if(!key){
    router.navigate(['/login']);
    return false;
  }  
  return true; // User is authenticated
};
