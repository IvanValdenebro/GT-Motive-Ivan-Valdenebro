import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';
import { Brand } from '../models/brand.model';
import { VehicleModel } from '../models/vehicle-model.model';
import { VehicleType } from '../models/vehicle-type.model';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private readonly baseUrl = 'https://vpic.nhtsa.dot.gov/api';
  http = inject(HttpClient);
  constructor() {}

  getAllBrands(): Observable<Brand[]> {
    return this.http
      .get<ApiResponse<Brand>>(`${this.baseUrl}/vehicles/getallmakes?format=json`)
      .pipe(map(resp => resp.Results));
  }

  getModelsForMakeId(makeId: number): Observable<VehicleModel[]> {
    return this.http
      .get<ApiResponse<VehicleModel>>(`${this.baseUrl}/vehicles/getmodelsformakeid/${makeId}?format=json`)
      .pipe(map(resp => resp.Results));
  }

  getVehicleTypesForMakeId(makeId: number): Observable<VehicleType[]> {
    return this.http
      .get<ApiResponse<VehicleType>>(`${this.baseUrl}/vehicles/GetVehicleTypesForMakeId/${makeId}?format=json`)
      .pipe(map(resp => resp.Results));
  }
}
