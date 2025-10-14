import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEGovBatchesComponent } from './list-e-gov-batches.component';

describe('ListEGovBatchesComponent', () => {
  let component: ListEGovBatchesComponent;
  let fixture: ComponentFixture<ListEGovBatchesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListEGovBatchesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListEGovBatchesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
