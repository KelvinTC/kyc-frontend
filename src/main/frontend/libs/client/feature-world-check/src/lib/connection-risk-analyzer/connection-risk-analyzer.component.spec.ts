import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnectionRiskAnalyzerComponent } from './connection-risk-analyzer.component';

describe('ConnectionRiskAnalyzerComponent', () => {
  let component: ConnectionRiskAnalyzerComponent;
  let fixture: ComponentFixture<ConnectionRiskAnalyzerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConnectionRiskAnalyzerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConnectionRiskAnalyzerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
