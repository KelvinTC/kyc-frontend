import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteSearchPurposeComponent } from './delete-search-purpose.component';

describe('DeleteSearchPurposeComponent', () => {
  let component: DeleteSearchPurposeComponent;
  let fixture: ComponentFixture<DeleteSearchPurposeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeleteSearchPurposeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeleteSearchPurposeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
