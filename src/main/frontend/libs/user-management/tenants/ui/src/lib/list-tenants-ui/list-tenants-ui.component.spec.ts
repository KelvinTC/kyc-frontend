import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTenantsUiComponent } from './list-tenants-ui.component';

describe('ListTenantsUiComponent', () => {
  let component: ListTenantsUiComponent;
  let fixture: ComponentFixture<ListTenantsUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListTenantsUiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListTenantsUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
