import { Component } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent {
  searchTerm = '';
  favoriteSuggestions: Suggestion[] = [];

  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journee team building',
      description: "Suggestion pour organiser une journee de team building pour renforcer les liens entre les membres de l'equipe.",
      category: 'Evenements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Ameliorer le systeme de reservation',
      description: 'Proposition pour ameliorer la gestion des reservations en ligne avec un systeme de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0

    },
    {
      id: 3,
      title: 'Creer un systeme de recompenses',
      description: "Mise en place d'un programme de recompenses pour motiver les employes et reconnaitre leurs efforts.",
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: "Moderniser l'interface utilisateur",
      description: "Refonte complete de l'interface utilisateur pour une meilleure experience utilisateur.",
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0
    },
  ];

  get filteredSuggestions(): Suggestion[] {
    if (!this.searchTerm.trim()) {
      return this.suggestions;
    }

    const keyword = this.searchTerm.toLowerCase();
    return this.suggestions.filter(
      (suggestion) => suggestion.title.toLowerCase().includes(keyword)
        || suggestion.category.toLowerCase().includes(keyword)
    );
  }

  likeSuggestion(suggestion: Suggestion): void {
    suggestion.nbLikes++;
  }

  addToFavorites(suggestion: Suggestion): void {
    const isFavorite = this.favoriteSuggestions.some((item) => item.id === suggestion.id);
    if (!isFavorite) {
      this.favoriteSuggestions.push(suggestion);
    }
  }
}
