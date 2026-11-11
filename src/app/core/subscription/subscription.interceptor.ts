import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { Injector, inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { SubscriptionService } from './subscription.service';

/**
 * MainApi answers 402 SUBSCRIPTION_REQUIRED for every data request of an expired center. The
 * panel then locks its menus and opens the subscription page, whatever it had cached before.
 */
export const subscriptionInterceptor: HttpInterceptorFn = (request, next) => {
  const injector = inject(Injector);
  return next(request).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && isSubscriptionRequired(error)) {
        injector.get(SubscriptionService).markExpired();
        const router = injector.get(Router);
        const url = router.url;
        if (!url.startsWith('/subscription') && !url.startsWith('/support')) {
          void router.navigateByUrl('/subscription');
        }
      }
      return throwError(() => error);
    }),
  );
};

function isSubscriptionRequired(error: HttpErrorResponse): boolean {
  const body = error.error as { error?: { code?: string }; code?: string } | null;
  return (
    error.status === 402 ||
    body?.error?.code === 'SUBSCRIPTION_REQUIRED' ||
    body?.code === 'SUBSCRIPTION_REQUIRED'
  );
}
