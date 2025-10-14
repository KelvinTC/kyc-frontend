import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResolveResultFormComponent } from './resolve-result-form.component';

describe('ResolveResultFormComponent', () => {
  let component: ResolveResultFormComponent;
  let fixture: ComponentFixture<ResolveResultFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResolveResultFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ResolveResultFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
