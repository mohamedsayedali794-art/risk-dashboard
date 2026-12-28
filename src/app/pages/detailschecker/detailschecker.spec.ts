import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Detailschecker } from './detailschecker';

describe('Detailschecker', () => {
  let component: Detailschecker;
  let fixture: ComponentFixture<Detailschecker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detailschecker],
    }).compileComponents();

    fixture = TestBed.createComponent(Detailschecker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
