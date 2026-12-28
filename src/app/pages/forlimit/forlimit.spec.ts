import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Forlimit } from './forlimit';

describe('Forlimit', () => {
  let component: Forlimit;
  let fixture: ComponentFixture<Forlimit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Forlimit],
    }).compileComponents();

    fixture = TestBed.createComponent(Forlimit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
