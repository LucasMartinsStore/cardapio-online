import { Component, input, output } from '@angular/core';
import { MenuItem } from '../../interfaces/menu-items';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-item',
  imports: [CommonModule],
  templateUrl: './card-item.html',
  styleUrl: './card-item.scss',
})
export class CardItem {
  readonly menuItem = input.required<MenuItem>();
  readonly addToCart = output<MenuItem>();

  onAddToCart() {
    this.addToCart.emit(this.menuItem());
  }
}
