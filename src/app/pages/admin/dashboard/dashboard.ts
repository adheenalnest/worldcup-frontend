import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { TeamService } from '../../../services/team.service';
import { VoteService } from '../../../services/vote.service';
import { VoteResult } from '../../../models/vote.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  private adminService = inject(AdminService);
  private teamService = inject(TeamService);
  private voteService = inject(VoteService);

  totalTeams = signal(0);
  totalUsers = signal(0);
  totalVotes = signal(0);
  results = signal<VoteResult[]>([]);
  resultsHidden = signal(true);
  loading = signal(true);
  revealLoading = signal(false);
  statusMessage = signal('');
  statusType = signal<'success' | 'error'>('success');

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading.set(true);

    this.teamService.getTeams().subscribe({
      next: (teams) => this.totalTeams.set((teams || []).length),
      error: () => {}
    });

    this.adminService.getUsers().subscribe({
      next: (users) => this.totalUsers.set((users || []).length),
      error: () => {}
    });

    this.adminService.getVotes().subscribe({
      next: (votes) => {
        this.totalVotes.set((votes || []).length);
        this.loading.set(false);
      },
      error: () => { this.loading.set(false); }
    });

    this.adminService.getResultsDashboard().subscribe({
      next: (results) => {
        const sorted = (results || []).sort((a, b) => b.voteCount - a.voteCount);
        this.results.set(sorted);
      },
      error: () => {}
    });

    this.voteService.getResults().subscribe({
      next: () => this.resultsHidden.set(false),
      error: (err) => {
        if (err.status === 403) {
          this.resultsHidden.set(true);
        }
      }
    });
  }

  toggleReveal(): void {
    this.revealLoading.set(true);
    this.statusMessage.set('');

    const action$ = this.resultsHidden()
      ? this.adminService.revealResults()
      : this.adminService.hideResults();

    action$.subscribe({
      next: (res) => {
        this.revealLoading.set(false);
        this.resultsHidden.update(v => !v);
        this.statusMessage.set(res.message || (this.resultsHidden() ? 'Results hidden.' : 'Results revealed!'));
        this.statusType.set('success');
        setTimeout(() => this.statusMessage.set(''), 3500);
      },
      error: (err) => {
        this.revealLoading.set(false);
        this.statusMessage.set(err?.error?.message || 'Action failed.');
        this.statusType.set('error');
        setTimeout(() => this.statusMessage.set(''), 3500);
      }
    });
  }

  getBarWidth(voteCount: number): number {
    const max = Math.max(...this.results().map(r => r.voteCount), 1);
    return Math.round((voteCount / max) * 100);
  }
}
