import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteMaritalStatusComponent } from './delete-marital-status.component';

describe('DeleteMaritalStatusComponent', () => {
  let component: DeleteMaritalStatusComponent;
  let fixture: ComponentFixture<DeleteMaritalStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeleteMaritalStatusComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeleteMaritalStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
