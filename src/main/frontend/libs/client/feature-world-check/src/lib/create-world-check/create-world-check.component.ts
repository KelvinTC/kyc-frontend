import { Component, Output, EventEmitter, OnDestroy } from '@angular/core';
import { WorldCheckFacade, WorldCheckEntity, WorldCheckCreateContext } from '@kyc/search/world-check/data-access';
import { EnumsService } from '@kyc/shared/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-world-check',
  templateUrl: './create-world-check.component.html',
  styleUrls: ['./create-world-check.component.scss']
})
export class CreateWorldCheckComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();
  public countries$ = this.enumsService.getCountryList();
  public genders$ = this.enumsService.getWorldCheckGenders();

  constructor(
    public worldCheckFacade: WorldCheckFacade,
    public enumsService: EnumsService
    ) { }

  onSubmit(worldCheck: WorldCheckCreateContext){
    this.worldCheckFacade.createWorldCheck(worldCheck);
    this.loadedSubscription = this.worldCheckFacade.loaded$.subscribe((res) => 
    res ? this.closeModal.emit(true) : null
    )
  }

  ngOnDestroy() {
    this.loadedSubscription.unsubscribe();
  }

}
