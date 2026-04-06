import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Orderevent } from './orderevent';

describe('Orderevent', () => {
  let component: Orderevent;
  let fixture: ComponentFixture<Orderevent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Orderevent],
    }).compileComponents();

    fixture = TestBed.createComponent(Orderevent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
