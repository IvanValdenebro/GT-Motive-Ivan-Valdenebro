import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrandsListComponent } from './brands-list.component';
import { BrandStore } from '../../state/brands/brand.store';
import { provideRouter } from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { signal } from '@angular/core';

describe('BrandsListComponent', () => {
  let component: BrandsListComponent;
  let fixture: ComponentFixture<BrandsListComponent>;
  let mockStore: any;

  beforeEach(async () => {
    mockStore = {
      loading: signal(false),
      filteredBrands: signal([
        { Make_ID: 441, Make_Name: 'TOYOTA' },
        { Make_ID: 460, Make_Name: 'FORD' }
      ]),
      setSearchTerm: jasmine.createSpy('setSearchTerm')
    };

    await TestBed.configureTestingModule({
      imports: [BrandsListComponent],
      providers: [
        { provide: BrandStore, useValue: mockStore },
        provideRouter([]),
        provideNoopAnimations()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BrandsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call setSearchTerm when searchTerm signal changes', () => {
    component.searchTerm.set('Toyota');
    expect(mockStore.setSearchTerm).toHaveBeenCalledWith('Toyota');
  });

  it('should track brands by Make_ID', () => {
    const brand = { Make_ID: 441, Make_Name: 'TOYOTA' };
    const result = component.trackByMakeId(0, brand);
    expect(result).toBe(441);
  });

  it('should show loading spinner', () => {
    mockStore.loading.set(true);
    fixture.detectChanges();
    const spinner = fixture.nativeElement.querySelector('mat-spinner');
    expect(spinner).toBeTruthy();
  });
});
