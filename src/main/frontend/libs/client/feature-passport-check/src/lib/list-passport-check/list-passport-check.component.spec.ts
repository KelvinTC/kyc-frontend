import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPassportCheckComponent } from './list-passport-check.component';

describe('ListPassportCheckComponent', () => {
  let component: ListPassportCheckComponent;
  let fixture: ComponentFixture<ListPassportCheckComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListPassportCheckComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListPassportCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
