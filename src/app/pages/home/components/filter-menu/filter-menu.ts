import { Component, EventEmitter, output, Output, signal } from '@angular/core';
import { CategoryType } from '../../../../shared/enum/category-type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-filter-menu',
  imports: [CommonModule],
  templateUrl: './filter-menu.html',
  styleUrl: './filter-menu.scss',
})
export class FilterMenu {
  readonly filterChanged = output<string | null>();

  categories = [
    { label: 'Todos', value: null },
    { label: 'Entradas', value: CategoryType.STARTER },
    { label: 'Sobremesas', value: CategoryType.DESSERT },
    { label: 'Bebidas', value: CategoryType.DRINK },
  ];

  readonly selectedCategory = signal<string | null>(null);

  onCategorySelect(categoryValue: string | null) {
    this.selectedCategory.set(categoryValue);
    this.filterChanged.emit(categoryValue);
  }
}
