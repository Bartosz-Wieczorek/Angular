import { Observable } from 'rxjs';
import { Measurement, WeatherLocation } from './weather.models';

export abstract class WeatherService {
  abstract getLocations(): Observable<WeatherLocation[]>;
  abstract getLocation(id: number): Observable<WeatherLocation | undefined>;
  abstract getMeasurements(locationId: number): Observable<Measurement[]>;
}
