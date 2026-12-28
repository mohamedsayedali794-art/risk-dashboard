import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Btnapprove } from './btnapprove';

describe('Btnapprove', () => {
  let component: Btnapprove;
  let fixture: ComponentFixture<Btnapprove>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Btnapprove],
    }).compileComponents();

    fixture = TestBed.createComponent(Btnapprove);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
