import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AdminService } from '../../../services/admin.service';
import { AdminVote } from '../../../models/vote.model';

@Component({
  selector: 'app-view-votes',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './view-votes.html',
  styleUrl: './view-votes.css'
})
export class ViewVotesComponent implements OnInit {
  private adminService = inject(AdminService);

  votes = signal<AdminVote[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadVotes();
  }

  loadVotes(): void {
    this.loading.set(true);
    this.adminService.getVotes().subscribe({
      next: (votes) => {
        this.votes.set(votes || []);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Failed to load votes.');
      }
    });
  }
}
