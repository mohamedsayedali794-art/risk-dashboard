import { HttpClient } from '@angular/common/http';
import { computed, Injectable, Service, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
interface SessionUser {
  riskId: string;
  fullName: string;
  type: string;
}
@Injectable({
  providedIn: 'root',
})
export class Auth {
  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  private _user = signal<SessionUser | null>(this.readUser());

  user = this._user.asReadonly();
  riskId = computed(() => this._user()?.riskId ?? null);

  signin(data: any) {
    return this.http.post<any>(`${environment.baseUrl}RiskAuth/login`, data).pipe(
      tap((res) => {
        if (!res.isSuccess) return;
        const c = res.content;
        const user: SessionUser = { riskId: c.riskId, fullName: c.fullName, type: c.type };
        localStorage.setItem('user', JSON.stringify(user));
        this._user.set(user);
      }),
    );
  }

  private readUser(): SessionUser | null {
    try {
      return JSON.parse(localStorage.getItem('user') ?? 'null');
    } catch {
      return null;
    }
  }

  changePassword(data: any) {
    return this.http.post(`${environment.baseUrl}RiskAuth/change-password`, data, {});
  }

  signOut() {
    return this.http.post(`${environment.baseUrl}RiskAuth/Logout`, {});
  }
}
