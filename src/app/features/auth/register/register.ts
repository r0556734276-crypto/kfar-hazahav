import { Component } from '@angular/core';
import { HasUnsavedChanges } from '../../../core/guards/unsaved-changes.guard';

@Component({
  selector: 'app-register',
  imports: [],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register implements HasUnsavedChanges {
  /** האם יש בטופס פרטים שלא נשמרו. בשלב 4: האם התחילו למלא את הטופס */
  hasUnsavedChanges(): boolean {
    return false;
  }
}