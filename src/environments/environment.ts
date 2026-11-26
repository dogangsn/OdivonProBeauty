export const environment = {
  /** SaaS test console on the subscription page (locks/unlocks the trial). Never for customers. */
  showBillingSimulator: false,
  /**
   * Meta (Facebook/Instagram) Pixel id from Meta Events Manager, e.g. '123456789012345'.
   * Empty: the pixel is not loaded.
   */
  metaPixelId: '1144806594999110',
  /** GA4 web stream "Odivon Beauty" (https://beauty.odivon.com). Empty: GA4 is not loaded. */
  gaMeasurementId: 'G-6NQWFT16BP',
  apiBaseUrl: 'https://mainapi.odivon.com/api/v1',
  firebase: {
    apiKey: 'AIzaSyAu1u-wKeR9RQBhp6lqUvo64ZbQ5fNDIGg',
    authDomain: 'odivon-main-api-a2095.firebaseapp.com',
    projectId: 'odivon-main-api-a2095',
    storageBucket: 'odivon-main-api-a2095.firebasestorage.app',
    messagingSenderId: '845036233177',
    appId: '1:845036233177:web:ba0cbe0dcdb48e197bf9c8',
    measurementId: 'G-MMS2CRNXQP',
  },
};
