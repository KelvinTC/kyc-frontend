import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorldCheckResultDetailsComponent } from './world-check-result-details.component';

describe('WorldCheckResultDetailsComponent', () => {
  let component: WorldCheckResultDetailsComponent;
  let fixture: ComponentFixture<WorldCheckResultDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WorldCheckResultDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WorldCheckResultDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
