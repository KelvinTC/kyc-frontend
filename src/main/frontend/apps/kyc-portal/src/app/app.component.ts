import { Component } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RouterEvent } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'kyc-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'kyc-portal';
  typeSelected: string;

  constructor(
    private router: Router,
    private spinnerService: NgxSpinnerService
    ) {
      router.events.subscribe((routerEvent: RouterEvent) => {
        this.checkRouterEvent(routerEvent);
      });
    this.typeSelected = 'ball-fussion';
  }

  public showSpinner(): void {
    this.spinnerService.show();

    setTimeout(() => {
      this.spinnerService.hide();
    }, 5000); // 5 seconds
  }

  checkRouterEvent(routerEvent: RouterEvent): void {
    if (routerEvent instanceof NavigationStart) {
      this.spinnerService.show();
      // setTimeout(() => {
      //   this.spinnerService.hide();
      // }, 5000); 
    }

    if (routerEvent instanceof NavigationEnd ||
      routerEvent instanceof NavigationCancel ||
      routerEvent instanceof NavigationError) {
        this.spinnerService.hide();
        
    }
  }
}
