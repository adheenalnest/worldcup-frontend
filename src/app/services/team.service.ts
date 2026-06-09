import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Team, CreateTeamRequest, UpdateTeamRequest } from '../models/team.model';

@Injectable({ providedIn: 'root' })
export class TeamService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:5229/api';

  getTeams(): Observable<Team[]> {
    return this.http.get<Team[]>(`${this.baseUrl}/Team`);
  }

  createTeam(data: CreateTeamRequest): Observable<{ message: string; team: Team }> {
    return this.http.post<{ message: string; team: Team }>(`${this.baseUrl}/Team`, data);
  }

  updateTeam(id: number, data: UpdateTeamRequest): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.baseUrl}/Team/${id}`, data);
  }

  deleteTeam(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/Team/${id}`);
  }
}
