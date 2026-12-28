import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Btnlang } from './btnlang';

describe('Btnlang', () => {
  let component: Btnlang;
  let fixture: ComponentFixture<Btnlang>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Btnlang],
    }).compileComponents();

    fixture = TestBed.createComponent(Btnlang);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
