import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-list',
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List {
  items = signal<string[]>([]);

  add(input: HTMLInputElement): void {
    const text = input.value.trim();
    if (text === '') {
      return;
    }
    this.items.update(items => [...items, text]);
    input.value = '';
  }

  remove(index: number): void {
    this.items.update(items => items.filter((_, i) => i !== index));
  }
}



