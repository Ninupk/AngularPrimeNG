import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimeDemo } from './prime-demo';

describe('PrimeDemo', () => {
  let component: PrimeDemo;
  let fixture: ComponentFixture<PrimeDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimeDemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrimeDemo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
