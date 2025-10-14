import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListWorldCheckComponent } from './list-world-check.component';

describe('ListWorldCheckComponent', () => {
  let component: ListWorldCheckComponent;
  let fixture: ComponentFixture<ListWorldCheckComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListWorldCheckComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListWorldCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
