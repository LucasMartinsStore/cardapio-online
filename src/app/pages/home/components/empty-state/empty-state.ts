import { Component, input } from '@angular/core';

export type EmptyStateType = 'default' | 'search' | 'filter';

@Component({
  selector: 'app-empty-state',
  imports: [],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.scss',
})
export class EmptyState {
  readonly type = input<EmptyStateType>('default');
  readonly message = input<string>('');
  readonly suggestion = input<string>('');

  get displayMessage(): string {
    if (this.message()) {
      return this.message();
    }

    switch (this.type()) {
      case 'search':
        return 'Nenhum item encontrado para sua pesquisa.';
      case 'filter':
        return 'Nenhum item encontrado para esta categoria.';
      default:
        return 'Nenhum item disponível no momento.';
    }
  }

  get displaySuggestion(): string {
    if (this.suggestion()) {
      return this.suggestion();
    }

    switch (this.type()) {
      case 'search':
        return 'Tente usar palavras-chave diferentes ou verifique a ortografia';
      case 'filter':
        return 'Tente selecionar uma categoria diferente ou volte para "Todos"';
      default:
        return 'Volte mais tarde para ver novos itens';
    }
  }

  get cssClass(): string {
    return `no-items ${this.type()}-empty`;
  }
}
