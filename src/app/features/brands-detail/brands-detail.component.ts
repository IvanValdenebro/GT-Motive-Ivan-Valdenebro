import { Component, Input, OnDestroy, OnInit, inject, input, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BrandStore } from '../../state/brands/brand.store';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-brands-detail',
  standalone: true,
  imports: [RouterLink, MatChipsModule, MatListModule, MatCardModule, MatProgressSpinnerModule],
  templateUrl: './brands-detail.component.html',
  styleUrl: './brands-detail.component.scss'
})
export class BrandsDetailComponent implements OnInit {
  //Ahora se puede coger el param de la ruta sin tener que suscribirse gracias a provideRouter(routes, withComponentInputBinding())
  @Input() makeId?: number;
  @Input() name?: string;

  store = inject(BrandStore);


  ngOnInit() {
    this.store.loadBrandDetails(Number(this.makeId));
  }

}
