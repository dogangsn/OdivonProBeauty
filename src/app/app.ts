import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { capturePartnerFromUrl } from './core/partner/partner-code';
import { UpdateBanner } from './shared/components/update-banner/update-banner';
import { CookieConsentBanner } from './shared/components/cookie-consent/cookie-consent';
import { TopLoader } from './shared/loader/top-loader';

@Component({
  imports: [RouterOutlet, UpdateBanner, CookieConsentBanner, TopLoader],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor() {
    // Satış ortağı bağlantısı (odivon.com → ?partner=KOD): salon sahibinin ilk girişine kadar saklanır.
    if (typeof window !== 'undefined') capturePartnerFromUrl(window.location.search);
  }
}
