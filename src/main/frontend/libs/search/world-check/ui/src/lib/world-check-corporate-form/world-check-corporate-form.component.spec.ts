import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorldCheckCorporateFormComponent } from './world-check-corporate-form.component';

describe('WorldCheckCorporateFormComponent', () => {
  let component: WorldCheckCorporateFormComponent;
  let fixture: ComponentFixture<WorldCheckCorporateFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WorldCheckCorporateFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WorldCheckCorporateFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
