import { Component } from '@angular/core';
import { InputSearch } from './components/input-search/input-search';
import { FilterMenu } from './components/filter-menu/filter-menu';

@Component({
  selector: 'app-home',
  imports: [InputSearch, FilterMenu],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  selectedCategory: string | null = null;

  onFilterChanged(category: string | null) {
    this.selectedCategory = category;
    console.log('Categoria selecionada:', category);
    // Aqui você pode implementar a lógica de filtro dos itens do menu
  }
}
