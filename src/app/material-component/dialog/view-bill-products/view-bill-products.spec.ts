import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewBillProducts } from './view-bill-products';

describe('ViewBillProducts', () => {
  let component: ViewBillProducts;
  let fixture: ComponentFixture<ViewBillProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewBillProducts],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewBillProducts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
