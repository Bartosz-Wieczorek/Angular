import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { WeatherService } from '../weather.service';
import { WeatherLocation } from '../weather.models';

@Component({
  selector: 'app-locations',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatListModule, MatIconModule, MatButtonToggleModule],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.css'
})
export class LocationsComponent implements OnInit {
  private weatherService = inject(WeatherService);

  locations = signal<WeatherLocation[]>([]);
  variant = signal<number>(1);

  ngOnInit(): void {
    this.weatherService.getLocations().subscribe(data => this.locations.set(data));
  }
}
