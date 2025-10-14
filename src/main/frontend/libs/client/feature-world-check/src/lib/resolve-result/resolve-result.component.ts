import { Component, Output, EventEmitter, OnDestroy, ChangeDetectorRef, OnInit, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WorldCheckFacade, WorldCheckEntity, Result, WorldCheckResolveContext } from '@kyc/search/world-check/data-access';
import { EnumsService } from '@kyc/shared/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-resolve-result',
  templateUrl: './resolve-result.component.html',
  styleUrls: ['./resolve-result.component.scss']
})
export class ResolveResultComponent implements OnInit, OnDestroy {
  @Input() caseResult: Result;
  @Input() worldCheck: WorldCheckEntity;
  @Output() closeModal = new EventEmitter<boolean>();

  public loadedSubscription = new Subscription();
  public toolkit$ = this.enumsService.getWorldCheckToolkit();


  constructor(
    public worldCheckFacade: WorldCheckFacade,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    public enumsService: EnumsService
    ) { }

    ngOnInit(): void {
      this.getCase();
      
    }
  
    getCase(){
      this,this.worldCheckFacade.getWorldCheckById(this.route.snapshot.paramMap.get('caseSystemId'));
      this.cdr.detectChanges();
    }

  onSubmit(worldCheck: WorldCheckResolveContext){
    this.worldCheckFacade.updateWorldCheck(worldCheck);
    this.loadedSubscription = this.worldCheckFacade.loaded$.subscribe((res) => 
    res ? this.closeModal.emit(true) : null
    )
  }

  ngOnDestroy() {
    this.loadedSubscription.unsubscribe();
  }

}
