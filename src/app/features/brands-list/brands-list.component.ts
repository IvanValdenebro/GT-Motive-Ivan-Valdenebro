import { Component, inject, signal, effect } from '@angular/core';
import { BrandStore } from '../../state/brands/brand.store';
import { RouterLink } from '@angular/router';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-brands-list',
  standalone: true,
  imports: [RouterLink, ScrollingModule, MatListModule, MatFormFieldModule, MatInputModule, MatProgressSpinnerModule],
  templateUrl: './brands-list.component.html',
  styleUrl: './brands-list.component.scss'
})
export class BrandsListComponent {
  store = inject(BrandStore);

  // Señal para el término de búsqueda
  searchTerm = signal<string>('');

  // Sincroniza el store con la señal
  private readonly _syncSearch = effect(() => {
    this.store.setSearchTerm(this.searchTerm());
  });

  trackByMakeId = (_: number, brand: { Make_ID: number }) => brand.Make_ID;
}
