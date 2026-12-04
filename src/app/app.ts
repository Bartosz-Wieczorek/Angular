import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Random } from './random/random';
import { List } from './list/list';

@Component({
  imports: [Random, List],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  message: string = 'lab11 angular';
}




