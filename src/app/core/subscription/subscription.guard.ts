import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SubscriptionService } from './subscription.service';

export const subscriptionGuard: CanActivateFn = async (_route, state) => {
  const subscription = inject(SubscriptionService);
  const router = inject(Router);

  // The status comes from MainApi (the same record the management panel edits), not from a
  // value this browser kept, so an expired center is locked on its very first page.
  await subscription.ensureFresh();

  if (subscription.isLocked()) {
    // Subscription and support stay reachable so a locked customer can still ask for help.
    if (state.url.startsWith('/subscription') || state.url.startsWith('/support')) {
      return true;
    }
    return router.parseUrl('/subscription');
  }

  return true;
};
