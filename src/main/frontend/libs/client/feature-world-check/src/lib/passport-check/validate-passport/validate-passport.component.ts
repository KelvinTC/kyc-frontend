import { Component, Output, EventEmitter, OnDestroy, Input } from '@angular/core';
import { PassportCheckEntity, PassportCheckFacade } from '@kyc/search/passport-check/data-access';
import { EnumsService } from '@kyc/shared/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-validate-passport',
  templateUrl: './validate-passport.component.html',
  styleUrls: ['./validate-passport.component.scss']
})
export class ValidatePassportComponent implements OnDestroy {
  @Input() selectedPassportCheck: PassportCheckEntity;
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();
  public countries$ = this.enumsService.getCountryList();
  public genders$ = this.enumsService.getWorldCheckGenders();

  constructor(
    public passportCheckFacade: PassportCheckFacade,
    public enumsService: EnumsService
    ) { }

  onSubmit(valid: boolean){
    this.passportCheckFacade.validatePassport(this.selectedPassportCheck.id,valid);
    this.loadedSubscription = this.passportCheckFacade.loaded$.subscribe((res) => 
    res ? this.closeModal.emit(true) : null
    )
  }

  ngOnDestroy() {
    this.loadedSubscription.unsubscribe();
  }

}
