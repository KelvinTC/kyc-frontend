import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorldCheckDetailsComponent } from './world-check-details.component';

describe('WorldCheckDetailsComponent', () => {
  let component: WorldCheckDetailsComponent;
  let fixture: ComponentFixture<WorldCheckDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WorldCheckDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WorldCheckDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
