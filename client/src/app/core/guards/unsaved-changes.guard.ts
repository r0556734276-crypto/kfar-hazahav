import { CanDeactivateFn } from '@angular/router';

//הממשק שצריך לממש עם הפונקציה שבודקת אם יש נתונים שלא נשמרו ולא ישמרו ביציאה
export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

//השומר ששומר ביציאה
export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) => {
  if (!component.hasUnsavedChanges()) {
    return true;
  }

  return confirm('הפרטים שהזנת יימחקו. לצאת בכל זאת?');
};
