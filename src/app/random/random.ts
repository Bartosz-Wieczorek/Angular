import { Component, computed, inject, input, signal } from '@angular/core';
import { RandomService } from '../random.service';

@Component({
  imports: [],
  selector: 'app-random',
  styleUrl: './random.css',
  templateUrl: './random.html',
})
export class Random {
  private randomService = inject(RandomService);

  max = input<number>(10);
  value = signal<number | null>(null);

  isLow = computed(() => {
    const v = this.value();
    return v !== null && v <= 0.5 * this.max();
  });

  generate(): void {
    this.value.set(this.randomService.getRandom(this.max()));
  }
}


