import { Component, EventEmitter, Input, OnDestroy, Output } from '@angular/core';
import { PassportCheckEntity, PassportCheckFacade } from '@kyc/search/passport-check/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-validate-passport',
  templateUrl: './validate-passport.component.html',
  styleUrls: ['./validate-passport.component.scss']
})
export class ValidatePassportComponent implements OnDestroy {
  @Input() passportCheck: PassportCheckEntity;
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();


  constructor(
    public passportCheckFacade: PassportCheckFacade
    ) { }


  onSubmit(){
    this.passportCheckFacade.validatePassport(this.passportCheck.id);
    this.loadedSubscription = this.passportCheckFacade.loaded$.subscribe((res) => 
    res ? this.closeModal.emit(true) : null
    )
  }

  ngOnDestroy() {
    this.loadedSubscription.unsubscribe();
  }

}
