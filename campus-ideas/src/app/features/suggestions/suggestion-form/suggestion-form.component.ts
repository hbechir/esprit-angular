import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent {
  categories: string[] = [
    'Infrastructure et batiments',
    'Technologie et services numeriques',
    'Restauration et cafeteria',
    'Hygiene et environnement',
    'Transport et mobilite',
    'Activites et evenements',
    'Securite',
    'Communication interne',
    'Accessibilite',
    'Autre'
  ];

  readonly today = new Date();
  readonly defaultStatus = 'en attente';

  suggestionForm;

  constructor(
    private readonly fb: FormBuilder,
    private readonly suggestionService: SuggestionService,
    private readonly router: Router
  ) {
    this.suggestionForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.pattern(/^[A-Z][a-zA-Z]*$/)]],
      description: ['', [Validators.required, Validators.minLength(30)]],
      category: ['', [Validators.required]],
      date: [{ value: this.today.toISOString().slice(0, 10), disabled: true }],
      status: [{ value: this.defaultStatus, disabled: true }]
    });
  }

  get titleControl() {
    return this.suggestionForm.get('title');
  }

  get descriptionControl() {
    return this.suggestionForm.get('description');
  }

  get categoryControl() {
    return this.suggestionForm.get('category');
  }

  onSubmit(): void {
    if (this.suggestionForm.invalid) {
      this.suggestionForm.markAllAsTouched();
      return;
    }

    const { title, description, category } = this.suggestionForm.getRawValue();

    const payload: Omit<Suggestion, 'id'> = {
      title: title ?? '',
      description: description ?? '',
      category: category ?? '',
      date: this.today,
      status: this.defaultStatus,
      nbLikes: 0
    };

    this.suggestionService.addSuggestion(payload).subscribe(() => {
      this.router.navigate(['/suggestions']);
    });
  }
}
