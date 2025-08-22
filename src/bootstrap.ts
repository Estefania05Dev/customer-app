// import { bootstrapApplication } from '@angular/platform-browser';
// import { appConfig } from './app/app.config';
// import { AppComponent } from './app/app.component';

// bootstrapApplication(AppComponent, appConfig)
//   .catch((err) => console.error(err));

import { bootstrapApplication } from '@angular/platform-browser';
import { CustomerListComponent } from './app/customer/customer-list/customer-list.component';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(CustomerListComponent, {
  providers: [provideHttpClient()],
}).catch(err => console.error(err));