import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaCheckDetailsComponent } from './media-check-details.component';

describe('MediaCheckDetailsComponent', () => {
  let component: MediaCheckDetailsComponent;
  let fixture: ComponentFixture<MediaCheckDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MediaCheckDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MediaCheckDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
