import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetsRecordComponent } from './pets-record.component';

describe('PetsRecordComponent', () => {
  let component: PetsRecordComponent;
  let fixture: ComponentFixture<PetsRecordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PetsRecordComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PetsRecordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
