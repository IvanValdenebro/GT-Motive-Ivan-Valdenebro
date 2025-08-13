import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { VehicleService } from './vehicle.service';
import { Brand } from '../models/brand.model';
import { VehicleModel } from '../models/vehicle-model.model';
import { VehicleType } from '../models/vehicle-type.model';

describe('VehicleService', () => {
  let service: VehicleService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [VehicleService]
    });
    service = TestBed.inject(VehicleService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all brands', () => {
    const mockBrands: Brand[] = [
      { Make_ID: 441, Make_Name: 'TOYOTA' },
      { Make_ID: 460, Make_Name: 'FORD' }
    ];

    service.getAllBrands().subscribe(brands => {
      expect(brands).toEqual(mockBrands);
    });

    const req = httpMock.expectOne('https://vpic.nhtsa.dot.gov/api/vehicles/getallmakes?format=json');
    expect(req.request.method).toBe('GET');
    req.flush({ Results: mockBrands });
  });

  it('should fetch models for make', () => {
    const mockModels: VehicleModel[] = [
      { Make_ID: 441, Make_Name: 'TOYOTA', Model_ID: 1, Model_Name: 'Camry' }
    ];

    service.getModelsForMakeId(441).subscribe(models => {
      expect(models).toEqual(mockModels);
    });

    const req = httpMock.expectOne('https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformakeid/441?format=json');
    expect(req.request.method).toBe('GET');
    req.flush({ Results: mockModels });
  });

  it('should fetch vehicle types for make', () => {
    const mockTypes: VehicleType[] = [
      { VehicleTypeId: 1, VehicleTypeName: 'Passenger Car' }
    ];

    service.getVehicleTypesForMakeId(441).subscribe(types => {
      expect(types).toEqual(mockTypes);
    });

    const req = httpMock.expectOne('https://vpic.nhtsa.dot.gov/api/vehicles/GetVehicleTypesForMakeId/441?format=json');
    expect(req.request.method).toBe('GET');
    req.flush({ Results: mockTypes });
  });
});
