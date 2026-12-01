import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  NgxUiLoaderModule,
  NgxUiLoaderConfig,
  SPINNER,
  POSITION,
  PB_DIRECTION,
  NgxUiLoaderHttpModule,
  NgxUiLoaderRouterModule,
} from 'ngx-ui-loader';
import { routes } from './app.routes';
import { tokenInterceptor } from './services/token-interceptor-interceptor';

const ngxUiLoaderConfig: NgxUiLoaderConfig = {
  fgsColor: '#7b1fa2',
  fgsSize: 100,
  fgsType: SPINNER.squareJellyBox,
  pbColor: '#7b1fa2',
  text: 'Loading...',
  textColor: '#ffffff',
  textPosition: POSITION.centerCenter,
  hasProgressBar: false
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([tokenInterceptor])),
    importProvidersFrom(
      NgxUiLoaderModule.forRoot(ngxUiLoaderConfig),
      NgxUiLoaderRouterModule,
      NgxUiLoaderHttpModule.forRoot({ showForeground: true })
    ),
  ],
};