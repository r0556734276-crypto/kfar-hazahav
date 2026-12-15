import { Injectable, computed, signal } from '@angular/core';
import { User } from '../models/user.model';

/**
 * המשתמשת המחוברת.
 * גרסה ראשונה (שלב 3): רק מחזיקה את המשתמשת, בשביל ה-Guards.
 * בשלב 4: הרשמה וכניסה עם שמירה ב-localStorage.
 * בשלב 10: מעבר לשרת.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  /* ---------- מצב ---------- */
  /** המשתמשת המחוברת, או null כשאף אחת לא מחוברת */
  private readonly _user = signal<User | null>(null);
  readonly user = this._user.asReadonly();

  /** האם יש משתמשת מחוברת */
  readonly isLoggedIn = computed(() => this._user() !== null);

  /* ---------- פעולות (זמניות, לבדיקת ה-Guards) ---------- */

  /** מחברת משתמשת. בשלב 4 תקבל אימייל וסיסמה ותבדוק אותם */
  login(user: User): void {
    this._user.set(user);
  }

  /** מנתקת את המשתמשת */
  logout(): void {
    this._user.set(null);
  }
}
