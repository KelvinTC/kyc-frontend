import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResolveResultComponent } from './resolve-result.component';

describe('ResolveResultComponent', () => {
  let component: ResolveResultComponent;
  let fixture: ComponentFixture<ResolveResultComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResolveResultComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ResolveResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
