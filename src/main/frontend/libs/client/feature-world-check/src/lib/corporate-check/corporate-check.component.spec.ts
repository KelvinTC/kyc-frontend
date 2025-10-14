import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorporateCheckComponent } from './corporate-check.component';

describe('CorporateCheckComponent', () => {
  let component: CorporateCheckComponent;
  let fixture: ComponentFixture<CorporateCheckComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CorporateCheckComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CorporateCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
