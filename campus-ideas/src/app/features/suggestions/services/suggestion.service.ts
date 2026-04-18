import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Suggestion } from '../../../models/suggestion';
import { Observable, catchError, map, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {
  private readonly apiUrl = 'http://localhost:8080/api/suggestions';

  private suggestions: Suggestion[] = [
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
    }
  ];

  constructor(private readonly http: HttpClient) {}

  getSuggestions(): Observable<Suggestion[]> {
    return this.http.get<Suggestion[]>(this.apiUrl).pipe(
      map((suggestions) => suggestions.map((suggestion) => this.normalizeSuggestion(suggestion))),
      catchError(() => of(this.suggestions))
    );
  }

  getFallbackSuggestions(): Suggestion[] {
    return this.suggestions.map((suggestion) => ({
      ...suggestion,
      date: new Date(suggestion.date)
    }));
  }

  getSuggestionById(id: number): Observable<Suggestion | undefined> {
    return this.http.get<Suggestion>(`${this.apiUrl}/${id}`).pipe(
      map((suggestion) => this.normalizeSuggestion(suggestion)),
      catchError(() => of(this.suggestions.find((suggestion) => suggestion.id === id)))
    );
  }

  addSuggestion(suggestion: Omit<Suggestion, 'id'>): Observable<Suggestion> {
    const localSuggestion = this.buildSuggestionWithId(suggestion);

    return this.http.post<Suggestion>(this.apiUrl, suggestion).pipe(
      map((savedSuggestion) => this.normalizeSuggestion(savedSuggestion)),
      catchError(() => {
        this.suggestions.push(localSuggestion);
        return of(localSuggestion);
      })
    );
  }

  updateSuggestion(id: number, suggestion: Omit<Suggestion, 'id'>): Observable<Suggestion | undefined> {
    return this.http.put<Suggestion>(`${this.apiUrl}/${id}`, suggestion).pipe(
      map((updatedSuggestion) => this.normalizeSuggestion(updatedSuggestion)),
      catchError(() => {
        const index = this.suggestions.findIndex((item) => item.id === id);
        if (index === -1) {
          return of(undefined);
        }

        const localSuggestion: Suggestion = {
          id,
          ...suggestion
        };

        this.suggestions[index] = localSuggestion;
        return of(localSuggestion);
      })
    );
  }

  deleteSuggestion(id: number): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      map(() => {
        this.suggestions = this.suggestions.filter((suggestion) => suggestion.id !== id);
        return true;
      }),
      catchError(() => {
        const initialLength = this.suggestions.length;
        this.suggestions = this.suggestions.filter((suggestion) => suggestion.id !== id);
        return of(this.suggestions.length !== initialLength);
      })
    );
  }

  private buildSuggestionWithId(suggestion: Omit<Suggestion, 'id'>): Suggestion {
    const nextId = this.suggestions.length > 0
      ? Math.max(...this.suggestions.map((item) => item.id)) + 1
      : 1;

    return {
      id: nextId,
      ...suggestion
    };
  }

  private normalizeSuggestion(suggestion: Suggestion): Suggestion {
    return {
      ...suggestion,
      date: new Date(suggestion.date)
    };
  }
}
