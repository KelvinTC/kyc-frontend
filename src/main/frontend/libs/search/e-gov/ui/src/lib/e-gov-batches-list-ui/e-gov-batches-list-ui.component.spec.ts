import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EGovBatchesListUiComponent } from './e-gov-batches-list-ui.component';

describe('EGovBatchesListUiComponent', () => {
  let component: EGovBatchesListUiComponent;
  let fixture: ComponentFixture<EGovBatchesListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EGovBatchesListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EGovBatchesListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
