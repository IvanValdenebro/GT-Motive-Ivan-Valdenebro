import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrandsDetailComponent } from './brands-detail.component';
import { BrandStore } from '../../state/brands/brand.store';
import { provideRouter } from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { signal } from '@angular/core';
import { ComponentRef } from '@angular/core';

describe('BrandsDetailComponent', () => {
  let component: BrandsDetailComponent;
  let fixture: ComponentFixture<BrandsDetailComponent>;
  let mockStore: any;

  beforeEach(async () => {
    mockStore = {
      detailsLoading: signal(false),
      models: signal([
        { Make_ID: 441, Make_Name: 'TOYOTA', Model_ID: 1, Model_Name: 'Camry' }
      ]),
      vehicleTypes: signal([
        { VehicleTypeId: 1, VehicleTypeName: 'Passenger Car' }
      ]),
      loadBrandDetails: jasmine.createSpy('loadBrandDetails')
    };

    await TestBed.configureTestingModule({
      imports: [BrandsDetailComponent],
      providers: [
        { provide: BrandStore, useValue: mockStore },
        provideRouter([]),
        provideNoopAnimations()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BrandsDetailComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load brand details when makeId changes', () => {
    const componentRef = fixture.componentRef as ComponentRef<BrandsDetailComponent>;
    componentRef.setInput('makeId', 441);
    componentRef.setInput('name', 'Toyota');

    fixture.detectChanges();

    expect(mockStore.loadBrandDetails).toHaveBeenCalledWith(441);
  });

  it('should render the brand name in the title', () => {
    const componentRef = fixture.componentRef as ComponentRef<BrandsDetailComponent>;
    componentRef.setInput('name', 'Toyota');

    fixture.detectChanges();

    const h2: HTMLHeadingElement | null = fixture.nativeElement.querySelector('h2.title');
    expect(h2?.textContent?.trim()).toBe('Toyota');
  });

  it('should show loading when detailsLoading is true', () => {
    mockStore.detailsLoading.set(true);
    fixture.detectChanges();

    const spinner = fixture.nativeElement.querySelector('mat-spinner');
    expect(spinner).toBeTruthy();
  });

  it('should display models', () => {
    mockStore.detailsLoading.set(false);
    fixture.detectChanges();

    const modelItems = fixture.nativeElement.querySelectorAll('mat-list-item');
    expect(modelItems.length).toBe(1);
    expect(modelItems[0].textContent?.trim()).toBe('Camry');
  });
});
