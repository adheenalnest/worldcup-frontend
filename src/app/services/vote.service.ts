import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VoteRequest, MyVote, VoteResult } from '../models/vote.model';

@Injectable({ providedIn: 'root' })
export class VoteService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:5229/api';

  castVote(data: VoteRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/Vote`, data);
  }

  getMyVote(): Observable<MyVote> {
    return this.http.get<MyVote>(`${this.baseUrl}/Vote/my-vote`);
  }

  getResults(): Observable<VoteResult[]> {
    return this.http.get<VoteResult[]>(`${this.baseUrl}/Vote/results`);
  }
}
