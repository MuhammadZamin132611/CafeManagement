import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Fulllayout } from './fulllayout';

describe('Fulllayout', () => {
  let component: Fulllayout;
  let fixture: ComponentFixture<Fulllayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fulllayout],
    }).compileComponents();

    fixture = TestBed.createComponent(Fulllayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
