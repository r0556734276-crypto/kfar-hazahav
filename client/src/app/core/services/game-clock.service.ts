import { Injectable, OnDestroy, signal } from '@angular/core';
//:השעון של המשחק.

@Injectable({ providedIn: 'root' })
export class GameClockService implements OnDestroy {
  private readonly TICK_MS = 250;  //כל כמה מילישניות השעון מתקתק.
  private readonly _now = signal(Date.now());  //הערך הפנימי של השעון. כל כמה מילישניות הוא מתעדכן לערך הנוכחי של Date.now().

  /** השעה הנוכחית (מילישניות מ-1970). שאר הקוד רק קורא ממנו */
  readonly now = this._now.asReadonly();  //

  private readonly timerId = setInterval(() => this._now.set(Date.now()), this.TICK_MS);

  ngOnDestroy(): void {
    clearInterval(this.timerId);
  }
}
