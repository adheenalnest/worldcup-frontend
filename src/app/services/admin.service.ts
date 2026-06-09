import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdminUser, AdminVote, VoteResult } from '../models/vote.model';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:5229/api';

  getUsers(): Observable<AdminUser[]> {
    return this.http.get<AdminUser[]>(`${this.baseUrl}/Admin/users`);
  }

  getVotes(): Observable<AdminVote[]> {
    return this.http.get<AdminVote[]>(`${this.baseUrl}/Admin/votes`);
  }

  getResultsDashboard(): Observable<VoteResult[]> {
    return this.http.get<VoteResult[]>(`${this.baseUrl}/Admin/results-dashboard`);
  }

  revealResults(): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/Admin/reveal-results`, {});
  }

  hideResults(): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/Admin/hide-results`, {});
  }
}
