import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/user.model';
import { GameState } from '../models/game-state.model';

//הלוגיקה שמתקשרת עם השרת


export interface VillageResponse {
  state: GameState;
  version: number;
}

//כל פונקציה מחזירה OBSARABLE והבקשה נשלחת לשרת כשעושים לה SUBSCRIBE
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  /**  יצירת משתמשת וכפר חדש  */
  register(body: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/register', body);
  }

  /** כניסה */
  login(body: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>('/api/auth/login', body);
  }

  /**  הכפר של המשתמשת המחוברת */
  getVillage(): Observable<VillageResponse> {
    return this.http.get<VillageResponse>('/api/village');
  }

  /** שמירת הכפר. מחזיר את הגרסה החדשה */
  saveVillage(state: GameState, version: number): Observable<{ version: number }> {
    return this.http.put<{ version: number }>('/api/village', { state, version });
  }
}
