import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Pendingclients } from './pendingclients';

describe('Pendingclients', () => {
  let component: Pendingclients;
  let fixture: ComponentFixture<Pendingclients>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pendingclients],
    }).compileComponents();

    fixture = TestBed.createComponent(Pendingclients);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
