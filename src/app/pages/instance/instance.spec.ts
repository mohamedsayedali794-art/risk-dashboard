import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Instance } from './instance';

describe('Instance', () => {
  let component: Instance;
  let fixture: ComponentFixture<Instance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Instance],
    }).compileComponents();

    fixture = TestBed.createComponent(Instance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
