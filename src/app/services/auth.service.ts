import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { LoginRequest, LoginResponse, RegisterRequest, ApiResponse } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly baseUrl = 'http://localhost:5229/api';
  private readonly TOKEN_KEY = 'token';

  private _token = signal<string | null>(localStorage.getItem(this.TOKEN_KEY));

  readonly isLoggedIn = computed(() => !!this._token());

  readonly currentRole = computed(() => {
    const token = this._token();
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      // JwtSecurityTokenHandler serializes ClaimTypes.Role → "role" (short form)
      return (payload['role'] as string)
        || (payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] as string)
        || null;
    } catch {
      return null;
    }
  });

  readonly isAdmin = computed(() => this.currentRole() === 'Admin');

  readonly currentUserName = computed(() => {
    const token = this._token();
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      // JwtSecurityTokenHandler serializes ClaimTypes.Name → "name" (short form)
      return (payload['name'] as string)
        || (payload['unique_name'] as string)
        || (payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] as string)
        || null;
    } catch {
      return null;
    }
  });

  getToken(): string | null {
    return this._token();
  }

  register(data: RegisterRequest): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/Auth/register`, data);
  }

  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/Auth/login`, data).pipe(
      tap(response => {
        if (response.token) {
          localStorage.setItem(this.TOKEN_KEY, response.token);
          this._token.set(response.token);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this._token.set(null);
    this.router.navigate(['/login']);
  }
}
