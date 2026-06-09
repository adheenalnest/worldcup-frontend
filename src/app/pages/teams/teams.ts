import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { TeamService } from '../../services/team.service';
import { VoteService } from '../../services/vote.service';
import { AuthService } from '../../services/auth.service';
import { Team } from '../../models/team.model';
import { MyVote } from '../../models/vote.model';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [],
  templateUrl: './teams.html',
  styleUrl: './teams.css'
})
export class TeamsComponent implements OnInit {
  private teamService = inject(TeamService);
  private voteService = inject(VoteService);
  authService = inject(AuthService);

  teams = signal<Team[]>([]);
  myVote = signal<MyVote | null>(null);
  loading = signal(true);
  voteLoading = signal<number | null>(null);
  errorMessage = signal('');
  successMessage = signal('');

  isAdmin = computed(() => this.authService.isAdmin());

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading.set(true);
    this.teamService.getTeams().subscribe({
      next: (teams) => {
        this.teams.set(teams || []);
        if (this.isAdmin()) {
          this.loading.set(false);
        } else {
          this.loadMyVote();
        }
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Failed to load teams. Please try again.');
      }
    });
  }

  loadMyVote(): void {
    this.voteService.getMyVote().subscribe({
      next: (vote) => {
        this.myVote.set(vote || null);
        this.loading.set(false);
      },
      error: () => {
        this.myVote.set(null);
        this.loading.set(false);
      }
    });
  }

  vote(teamId: number): void {
    if (this.myVote() || this.isAdmin()) return;
    this.voteLoading.set(teamId);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.voteService.castVote({ teamId }).subscribe({
      next: (res) => {
        this.voteLoading.set(null);
        this.successMessage.set(res.message || 'Your vote has been cast!');
        this.loadMyVote();
        setTimeout(() => this.successMessage.set(''), 4000);
      },
      error: (err) => {
        this.voteLoading.set(null);
        const msg = err?.error?.message || 'Failed to cast vote. Please try again.';
        this.errorMessage.set(typeof msg === 'string' ? msg : 'Failed to cast vote.');
        setTimeout(() => this.errorMessage.set(''), 4000);
      }
    });
  }

  isVotedTeam(teamId: number): boolean {
    return this.myVote()?.teamId === teamId;
  }
}
