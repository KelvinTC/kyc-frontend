import {
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { EGovFacade } from '@kyc/search/e-gov/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-create-e-gov-by-file-upload',
  templateUrl: './create-e-gov-by-file-upload.component.html',
  styleUrls: ['./create-e-gov-by-file-upload.component.scss']
})
export class CreateEGovByFileUploadComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  private eGovLoadedSubscription = new Subscription();

  constructor(public eGovFacade: EGovFacade) { }


  onSubmit(context: FormData) {
    this.eGovFacade.createEGovByFile(context);
    this.eGovLoadedSubscription = this.eGovFacade.loaded$.subscribe(
      (res) => (res ? this.closeModal.emit(true) : null)
    );
    
  }

  ngOnDestroy() {
    this.eGovLoadedSubscription.unsubscribe();
  }

}
