import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Something went wrong.';

      if (error.error) {
        if (typeof error.error.message === 'string') {
          message = error.error.message;
        }

        if (Array.isArray(error.error.message)) {
          message = error.error.message.join('\n');
        }
      }

      snackBar.open(message, 'Close', {
        duration: 5000,
        panelClass: ['snackbar-error'],
      });

      return throwError(() => error);
    }),
  );
};
