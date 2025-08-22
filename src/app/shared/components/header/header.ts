import { Component } from '@angular/core';

import { LucideAngularModule, ShoppingBag } from 'lucide-angular';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly shoppingBag = ShoppingBag;
}
