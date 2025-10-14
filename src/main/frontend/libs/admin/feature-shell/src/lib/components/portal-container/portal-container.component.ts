import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthFacade } from '@kyc/auth/data-access';

@Component({
  selector: 'kyc-portal-container',
  templateUrl: './portal-container.component.html',
  styleUrls: ['./portal-container.component.scss']
})
export class PortalContainerComponent {
  demoCollapsible = true;

  constructor(
    public authFacade: AuthFacade,
    private router: Router,
    ) { }

  public goToMyAccount() {
    this.router.navigate(['admin/my-account']);
  }

}
