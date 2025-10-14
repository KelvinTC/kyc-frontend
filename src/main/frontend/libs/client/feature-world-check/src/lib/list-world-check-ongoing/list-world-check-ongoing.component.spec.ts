import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListWorldCheckOngoingComponent } from './list-world-check-ongoing.component';

describe('ListWorldCheckOngoingComponent', () => {
  let component: ListWorldCheckOngoingComponent;
  let fixture: ComponentFixture<ListWorldCheckOngoingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListWorldCheckOngoingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListWorldCheckOngoingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
