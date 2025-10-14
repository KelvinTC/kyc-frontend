import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateEGovByFileUploadComponent } from './create-e-gov-by-file-upload.component';

describe('CreateEGovByFileUploadComponent', () => {
  let component: CreateEGovByFileUploadComponent;
  let fixture: ComponentFixture<CreateEGovByFileUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateEGovByFileUploadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateEGovByFileUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
