import { Component } from '@angular/core';
import { InputSearch } from './components/input-search/input-search';
import { FilterMenu } from './components/filter-menu/filter-menu';
import { CardItem } from './components/card-item/card-item';
import { EmptyState } from './components/empty-state/empty-state';
import { MenuItem } from './interfaces/menu-items';
import { CategoryType } from '../../shared/enum/category-type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [InputSearch, FilterMenu, CardItem, EmptyState, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  selectedCategory: string | null = null;

  menuItems: MenuItem[] = [
    {
      id: 1,
      title: 'Bruschetta Italiana',
      description:
        'Pão artesanal tostado com tomate fresco, manjericão e azeite extra virgem',
      price: 18.9,
      imageUrl:
        'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop',
      category: CategoryType.STARTER,
    },
    {
      id: 2,
      title: 'Tiramisu Clássico',
      description:
        'Sobremesa italiana tradicional com café espresso, mascarpone e cacau',
      price: 24.9,
      imageUrl:
        'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
      category: CategoryType.DESSERT,
    },
    {
      id: 3,
      title: 'Suco Natural de Laranja',
      description: 'Suco fresco espremido na hora com laranjas selecionadas',
      price: 12.9,
      imageUrl:
        'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop',
      category: CategoryType.DRINK,
    },
  ];

  onFilterChanged(category: string | null) {
    this.selectedCategory = category;
    console.log('Categoria selecionada:', category);
  }

  onAddToCart(item: MenuItem) {
    console.log('Item adicionado ao carrinho:', item);
  }

  get filteredItems(): MenuItem[] {
    if (!this.selectedCategory) {
      return this.menuItems;
    }
    return this.menuItems.filter(
      (item) => item.category === this.selectedCategory
    );
  }
}
