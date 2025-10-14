import { Component, Output, EventEmitter, OnDestroy, OnInit } from '@angular/core';
import { EmployerIndustriesFacade } from '@kyc/fcb/parameters/employer-industries/data-access';
import { LoanPurposesFacade } from '@kyc/fcb/parameters/loan-purposes/data-access';
import { NationalitiesFacade } from '@kyc/fcb/parameters/nationalities/data-access';
import { OccupationClassesFacade } from '@kyc/fcb/parameters/occupation-classes/data-access';
import { PropertyDensitiesFacade } from '@kyc/fcb/parameters/property-densities/data-access';
import { PropertyOwnershipsFacade } from '@kyc/fcb/parameters/property-ownerships/data-access';
import { SalariesFacade } from '@kyc/fcb/parameters/salaries/data-access';
import { SearchPurposesFacade } from '@kyc/fcb/parameters/search-purposes/data-access';
import { FcbEntity, FcbFacade } from '@kyc/search/fcb/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-fcb',
  templateUrl: './create-fcb.component.html',
  styleUrls: ['./create-fcb.component.scss']
})
export class CreateFcbComponent implements OnInit, OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();

  constructor( 
    public fcbFacade: FcbFacade,
    public employerIndustryFacade: EmployerIndustriesFacade,
    public loanPurposeFacade: LoanPurposesFacade,
    public occupationClassFacade: OccupationClassesFacade,
    public propertyDensityFacade: PropertyDensitiesFacade,
    public propertyOwnershipFacade: PropertyOwnershipsFacade,
    public salaryFacade: SalariesFacade,
    public nationalityFacade: NationalitiesFacade,
    public searchPurposeFacade: SearchPurposesFacade
    ) { }

  ngOnInit(): void {
    this.employerIndustryFacade.init();
    this.loanPurposeFacade.init();
    this.occupationClassFacade.init();
    this.propertyDensityFacade.init();
    this.propertyOwnershipFacade.init();
    this.salaryFacade.init();
    this.nationalityFacade.init();
    this.searchPurposeFacade.init();
  }

  onSubmit(fcb: FcbEntity){
    this.fcbFacade.createNewFcb(fcb);
    this.loadedSubscription = this.fcbFacade.loaded$.subscribe((res) => 
    res ? this.closeModal.emit(true) : null
    )
  }

  ngOnDestroy() {
    this.loadedSubscription.unsubscribe();
  }

}
