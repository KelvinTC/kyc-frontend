import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EGovFileUploadComponent } from './e-gov-file-upload.component';

describe('EGovFileUploadComponent', () => {
  let component: EGovFileUploadComponent;
  let fixture: ComponentFixture<EGovFileUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EGovFileUploadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EGovFileUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
