import { HttpErrorResponse, HttpEvent, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { catchError, tap, throwError } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const startedAt = performance.now();
  console.log(`[HTTP] ${req.method} ${req.urlWithParams}`);

  return next(req).pipe(
    tap((event: HttpEvent<unknown>) => {
      if (event instanceof HttpResponse) {
        const elapsed = Math.round(performance.now() - startedAt);
        console.log(`[HTTP] ${req.method} ${req.urlWithParams} -> ${event.status} (${elapsed} ms)`);
      }
    }),
    catchError((error: HttpErrorResponse) => {
      console.error(`[HTTP] ${req.method} ${req.urlWithParams} failed: ${error.status} ${error.message}`);
      return throwError(() => error);
    }),
  );
};
