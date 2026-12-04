import { Service } from '@angular/core';

@Service()
export class RandomService {
  getRandom(max: number): number {
    return Math.floor(Math.random() * max) + 1;
  }
}


