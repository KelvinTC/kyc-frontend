import { Component, Output, EventEmitter, OnDestroy } from '@angular/core';
import { PassportCheckEntity, PassportCheckFacade } from '@kyc/search/passport-check/data-access';
import { EnumsService } from '@kyc/shared/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-passport-check',
  templateUrl: './create-passport-check.component.html',
  styleUrls: ['./create-passport-check.component.scss']
})
export class CreatePassportCheckComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();
  public countries$ = this.enumsService.getCountryList();
  public genders$ = this.enumsService.getWorldCheckGenders();

  constructor(
    public passportCheckFacade: PassportCheckFacade,
    public enumsService: EnumsService
    ) { }

  onSubmit(passportCheck: PassportCheckEntity){
    this.passportCheckFacade.createPassportCheck(passportCheck);
    this.loadedSubscription = this.passportCheckFacade.loaded$.subscribe((res) => 
    res ? this.closeModal.emit(true) : null
    )
  }

  ngOnDestroy() {
    this.loadedSubscription.unsubscribe();
  }

}
