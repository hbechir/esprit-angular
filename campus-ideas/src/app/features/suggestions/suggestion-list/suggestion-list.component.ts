import { Component } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../services/suggestion.service';

@Component({
  selector: 'app-suggestion-list',
  templateUrl: './suggestion-list.component.html',
  styleUrl: './suggestion-list.component.css'
})
export class SuggestionListComponent {
  suggestions: Suggestion[] = [];
  searchTerm = '';
  selectedCategory = '';
  selectedStatus = '';

  constructor(private readonly suggestionService: SuggestionService) {
    this.suggestions = this.suggestionService.getFallbackSuggestions();
    this.loadSuggestions();
  }

  get categories(): string[] {
    return [...new Set(this.suggestions.map((suggestion) => suggestion.category))];
  }

  get statuses(): string[] {
    return [...new Set(this.suggestions.map((suggestion) => suggestion.status))];
  }

  get filteredSuggestions(): Suggestion[] {
    return this.suggestions.filter((suggestion) => {
      const keyword = this.searchTerm.trim().toLowerCase();
      const matchesKeyword = !keyword
        || suggestion.title.toLowerCase().includes(keyword)
        || suggestion.description.toLowerCase().includes(keyword)
        || suggestion.category.toLowerCase().includes(keyword);
      const matchesCategory = !this.selectedCategory || suggestion.category === this.selectedCategory;
      const matchesStatus = !this.selectedStatus || suggestion.status === this.selectedStatus;

      return matchesKeyword && matchesCategory && matchesStatus;
    });
  }

  private loadSuggestions(): void {
    this.suggestionService.getSuggestions().subscribe((suggestions) => {
      this.suggestions = suggestions;
    });
  }
}
