import { computed, inject, InjectionToken } from '@angular/core';
import { signalStore, withComputed, withMethods, withState, patchState, withHooks } from '@ngrx/signals';
import { VehicleService } from '../../core/services/vehicle.service';
import { Brand } from '../../core/models/brand.model';
import { VehicleModel } from '../../core/models/vehicle-model.model';
import { VehicleType } from '../../core/models/vehicle-type.model';
import { forkJoin } from 'rxjs';

type BrandState = {
    brands: Brand[];
    loading: boolean;
    error: string | null;
    searchTerm: string;
    selectedMakeId: number | null;
    models: VehicleModel[];
    vehicleTypes: VehicleType[];
    detailsLoading: boolean;
};

const initialState: BrandState = {
    brands: [],
    loading: false,
    error: null,
    searchTerm: '',
    selectedMakeId: null,
    models: [],
    vehicleTypes: [],
    detailsLoading: false,
};

const BRAND_STATE = new InjectionToken<BrandState>('BrandState', {
    factory: () => initialState,
});

export const BrandStore = signalStore(
    { providedIn: 'root' },
    withState(() => inject(BRAND_STATE)),
    //Que actualice la busqueda cuando cambie el searchTerm
    withComputed(({ brands, searchTerm }) => ({
        filteredBrands: computed(() => {
            //Que no sea casesensitive
            const term = (searchTerm() || '').trim().toLowerCase();
            if (!term) return brands();
            return brands().filter(b => b.Make_Name.toLowerCase().includes(term));
        }),
    })),
    withMethods((store, vehicleService = inject(VehicleService)) => ({
        //Recibir todas las marcas
        getAllBrands() {
            return store.brands();
        },
        //El parametro de busqueda
        setSearchTerm(term: string) {
            patchState(store, { searchTerm: term });
        },
        //Metodo para cargar los modelos y tipos llamando a la API con el ID seleccionado
        loadBrandDetails(makeId: number) {
            patchState(store, {
                selectedMakeId: makeId,
                detailsLoading: true,
                models: [],
                vehicleTypes: [],
                error: null,
            });
            forkJoin({
                models: vehicleService.getModelsForMakeId(makeId),
                vehicleTypes: vehicleService.getVehicleTypesForMakeId(makeId),
            }).subscribe({
                next: ({ models, vehicleTypes }) =>
                    patchState(store, { models, vehicleTypes, detailsLoading: false }),
                error: (err) => patchState(store, { error: String(err), detailsLoading: false }),
            });
        }
    })),
    //Carga una unica vez todas las marcas
    withHooks((store, vehicleService = inject(VehicleService)) => ({
        onInit() {
            patchState(store, { loading: true, error: null });
            vehicleService.getAllBrands().subscribe({
                next: (brands) => patchState(store, { brands, loading: false }),
                error: (err) => patchState(store, { error: String(err), loading: false }),
            });
        },
    }))
);