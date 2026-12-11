import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WeatherService } from '../weather.service';
import { Measurement, WeatherLocation } from '../weather.models';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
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
