import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NationalitiesListUiComponent } from './nationalities-list-ui.component';

describe('NationalitiesListUiComponent', () => {
  let component: NationalitiesListUiComponent;
  let fixture: ComponentFixture<NationalitiesListUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NationalitiesListUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NationalitiesListUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
