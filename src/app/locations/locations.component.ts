import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WeatherService } from '../weather.service';
import { WeatherLocation } from '../weather.models';

@Component({
  selector: 'app-locations',
  imports: [RouterLink],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.css'
})
export class LocationsComponent implements OnInit {
  private weatherService = inject(WeatherService);

  locations = signal<WeatherLocation[]>([]);

  ngOnInit(): void {
    this.weatherService.getLocations().subscribe(data => this.locations.set(data));
  }
}
