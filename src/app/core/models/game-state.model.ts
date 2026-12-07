/**
 * game-state.model.ts
 * -------------------------------------------------------------
 * מצב המשחק: כל מה שמשתנה במהלך המשחק ושצריך להישמר בשרת.
 *
 * ההבדל החשוב: ההגדרות (פריטים, מתכונים, שדות) קבועות ויושבות ב-game-config.ts.
 * ה-GameState מכיל רק את מה ששייך לכפר של שחקנית מסוימת:
 * כמה יש לה, מה נזרע, מה בייצור.
 */

import { BuildingId } from './building.model';
import { CropId } from './crop.model';
import { Inventory } from './item.model';
import { ProductionJob } from './job.model';
import { Order } from './order.model';

/**
 * חלקה אחת: שעת הזריעה (מילישניות מ-1970), או null כשהיא פנויה.
 * מתוך שעת הזריעה ומזמן הגידול של השדה מחשבים את שלב הגידול.
 */
export type Plot = number | null;

/** מונים לסטטיסטיקה ולהישגים */
export interface Stats {
  /** כמה חלקות נזרעו בסך הכל */
  sown: number;

  /** כמה יחידות נקצרו בסך הכל */
  harvested: number;

  /** כמה יחידות יוצרו במבנים בסך הכל */
  produced: number;

  /** כמה פריטים נמכרו בשוק בסך הכל */
  sold: number;

  /** כמה הזמנות סופקו בסך הכל */
  delivered: number;

  /**
   * הכנסות לפי יום, למשל { "2026-12-07": 340 }.
   * המפתח הוא תאריך בפורמט YYYY-MM-DD.
   * משמש לגרף ההכנסות בדף הסטטיסטיקה.
   */
  revenueByDay: Record<string, number>;
}

/** המצב המלא של כפר אחד */
export interface GameState {
  coins: number;         //מטבעות
  level: number;         //הרמה הנוכחית
  xp: number;            //נקודות נסיון ברמה הנוכחית
  inventory: Inventory;  //כמות הפריטים במחסן
  plots: Record<CropId, Plot[]>;  //חלקות שדה
  jobs: Record<BuildingId, ProductionJob[]>;  //תורי הייצור
  orders: Order[];        //ההזמנות הפתוחות
  nextOrderAt: number | null;  //מתי תגיע ההזמנה הבאה
  ordersPaused: boolean;  //האם קבלת ההזמנות מושהית
  pausedLeftMs: number;   //כמה מילישניות נשארו לספירה ברגע ההשהיה
  stats: Stats;
}