import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { ClrLoadingState } from '@clr/angular';
import { Observable } from 'rxjs';

@Component({
  selector: 'kyc-e-gov-file-upload',
  templateUrl: './e-gov-file-upload.component.html',
  styleUrls: ['./e-gov-file-upload.component.scss']
})
export class EGovFileUploadComponent  {
  @Input() btnState$: Observable<ClrLoadingState>;
  @Input() title: string;
  @Output() formValue = new EventEmitter();
  @Output() closeModal = new EventEmitter();
  @ViewChild('egovFile') csvFile: ElementRef;
  public file: File;
  public opened = true;


  public fileChange(event) {
    this.file = event.srcElement.files[0];
  }

  public clearSelectedFile() {
    this.csvFile.nativeElement.value = null;
  }

  public onSubmit() {
    const formData: FormData = new FormData();
    formData.append('file', this.file);
    formData.append('originalFileName', this.file.name);
    this.formValue.emit(formData);
  }

}
