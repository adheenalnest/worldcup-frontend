import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { VoteService } from '../../services/vote.service';
import { VoteResult } from '../../models/vote.model';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [],
  templateUrl: './results.html',
  styleUrl: './results.css'
})
export class ResultsComponent implements OnInit {
  private voteService = inject(VoteService);

  results = signal<VoteResult[]>([]);
  loading = signal(true);
  hidden = signal(false);
  errorMessage = signal('');

  sortedResults = computed(() => {
    return [...this.results()].sort((a, b) => b.voteCount - a.voteCount);
  });

  totalVotes = computed(() => {
    return this.results().reduce((sum, r) => sum + r.voteCount, 0);
  });

  ngOnInit(): void {
    this.loadResults();
  }

  loadResults(): void {
    this.loading.set(true);
    this.hidden.set(false);
    this.errorMessage.set('');

    this.voteService.getResults().subscribe({
      next: (results) => {
        this.results.set(results || []);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        if (err.status === 403) {
          this.hidden.set(true);
        } else {
          this.errorMessage.set('Failed to load results. Please try again.');
        }
      }
    });
  }

  getBarWidth(voteCount: number): number {
    const max = this.totalVotes();
    if (max === 0) return 0;
    return Math.round((voteCount / max) * 100);
  }

}
