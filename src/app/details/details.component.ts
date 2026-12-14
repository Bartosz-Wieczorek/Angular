import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { WeatherService } from '../weather.service';
import { Measurement, WeatherLocation } from '../weather.models';

@Component({
  selector: 'app-details',
  imports: [RouterLink, MatCardModule, MatTableModule, MatButtonModule, MatIconModule, MatButtonToggleModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private weatherService = inject(WeatherService);
  private destroyRef = inject(DestroyRef);

  id = signal<number | null>(null);
  location = signal<WeatherLocation | undefined>(undefined);
  measurements = signal<Measurement[]>([]);
  variant = signal<number>(1);

  displayedColumns: string[] = ['date', 'celsius', 'precipitation', 'windSpeed'];

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const id = Number(params.get('id'));
        this.id.set(id);
        this.loadData(id);
      });
  }

  private loadData(id: number): void {
    this.weatherService.getLocation(id).subscribe(l => this.location.set(l));
    this.weatherService.getMeasurements(id).subscribe(m => this.measurements.set(m));
  }
}
