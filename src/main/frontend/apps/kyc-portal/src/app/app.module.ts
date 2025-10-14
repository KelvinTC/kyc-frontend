import { LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ClarityModule } from '@clr/angular';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { environment } from '../environments/environment';
import {
  LocationStrategy,
  HashLocationStrategy,
  DatePipe
} from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CoreModule } from '@kyc/core';
import {
  AuthDataAccessModule,
  AuthFeature,
} from '@kyc/auth/data-access';
import { CdsModule } from '@cds/angular';
import { registerLocaleData } from '@angular/common';
import localeZw from '@angular/common/locales/en-ZW';
import { NgxSpinnerModule } from 'ngx-spinner';

registerLocaleData(localeZw);

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule, 
    ClarityModule, 
    BrowserAnimationsModule,
    HttpClientModule,
    CoreModule,
    CdsModule,
    AuthDataAccessModule,
    NgxSpinnerModule,
    StoreModule.forRoot(
      { reducers: AuthFeature.reducer },
      {
        metaReducers: AuthFeature.metaReducers,
        runtimeChecks: {
          strictActionImmutability: true,
          strictStateImmutability: true,
        },
      }
    ),
    EffectsModule.forRoot([]),
    StoreDevtoolsModule.instrument({ logOnly: !environment.production }),
    // OAuthModule.forRoot({
    //   resourceServer: {
    //     allowedUrls: [`${environment.baseUrl}`],
    //     sendAccessToken: true,
    //   },
    // }),
    RouterModule.forRoot(
      [
        {
          path: '',
          loadChildren: () =>
            import('@kyc/client/feature-shell').then(
              (module) => module.ClientFeatureShellModule
            ),
        },
      ],
      { onSameUrlNavigation: 'reload', relativeLinkResolution: 'legacy' }
    ),

  ],
  providers: [
  { provide: 'BaseUrl', useValue: environment.baseUrl },
  { provide: LOCALE_ID, useValue: 'en-ZW' },
  {
    provide: LocationStrategy,
    useClass: HashLocationStrategy,
  },
  DatePipe,
],
  bootstrap: [AppComponent],
})
export class AppModule {}
