import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuggestionHeaderComponent } from './suggestion-header.component';

describe('SuggestionHeaderComponent', () => {
  let component: SuggestionHeaderComponent;
  let fixture: ComponentFixture<SuggestionHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SuggestionHeaderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SuggestionHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
