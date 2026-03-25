import { HttpInterceptorFn } from '@angular/common/http';
import { userKey } from '../const/appointment-const';

export const loginInterceptor: HttpInterceptorFn = (req, next) => {
  const key = sessionStorage.getItem(userKey);
  if(key){
    const clone = req.clone({
      setHeaders: { Authorization: `Bearer ${key}` }      
    });
    return next(clone);
  }
  return next(req);
};
