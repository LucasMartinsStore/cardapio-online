import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Search } from 'lucide-angular';

@Component({
  selector: 'app-input-search',
  imports: [LucideAngularModule, FormsModule],
  templateUrl: './input-search.html',
  styleUrl: './input-search.scss',
})
export class InputSearch {
  searchTerm = model<string>();
  readonly search = Search;
}
