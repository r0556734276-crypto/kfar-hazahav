// מצב המשחק: כל מה שמשתנה במהלך המשחק ושצריך להישמר בשרת.
// ה-GameState מכיל רק את מה ששייך לכפר של שחקנית מסוימת:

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
  sown: number;  //כמה חלקות נזרעו בסך הכל
  harvested: number;  //כמה יחידות נקצרו בסך הכל
  produced: number; //כמה יחידות יוצרו במבנים בסך הכל
  sold: number; //כמה פריטים נמכרו בשוק בסך הכל
  delivered: number; //כמה הזמנות סופקו בסך הכל
  revenueByDay: Record<string, number>;  //מפתח: תאריך, ערך: הכנסות באותו יום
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