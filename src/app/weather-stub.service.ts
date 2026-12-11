import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Measurement, WeatherLocation } from './weather.models';
import { WeatherService } from './weather.service';

@Injectable()
export class WeatherStubService extends WeatherService {

  private locations: WeatherLocation[] = [
    { id: 1, city: 'Szczecin', country: 'PL', latitude: 53.4289, longitude: 14.553 },
    { id: 2, city: 'Police', country: 'PL', latitude: 53.5521, longitude: 14.5718 },
    { id: 3, city: 'Berlin', country: 'DE', latitude: 52.52, longitude: 13.405 },
  ];

  private measurements: Record<number, Measurement[]> = {
    1: [
      { date: '2026-12-10', celsius: 2.5, precipitation: 1.2, windSpeed: 15 },
      { date: '2026-12-11', celsius: 3.1, precipitation: 0.0, windSpeed: 10 },
      { date: '2026-12-12', celsius: -0.4, precipitation: 2.8, windSpeed: 22 },
    ],
    2: [
      { date: '2026-12-10', celsius: 2.0, precipitation: 1.5, windSpeed: 18 },
      { date: '2026-12-11', celsius: 2.7, precipitation: 0.3, windSpeed: 12 },
    ],
    3: [
      { date: '2026-12-10', celsius: 4.2, precipitation: 0.0, windSpeed: 8 },
      { date: '2026-12-11', celsius: 5.0, precipitation: 0.6, windSpeed: 9 },
    ],
  };

  getLocations(): Observable<WeatherLocation[]> {
    return of(this.locations);
  }

  getLocation(id: number): Observable<WeatherLocation | undefined> {
    return of(this.locations.find(l => l.id === id));
  }

  getMeasurements(locationId: number): Observable<Measurement[]> {
    return of(this.measurements[locationId] ?? []);
  }
}
