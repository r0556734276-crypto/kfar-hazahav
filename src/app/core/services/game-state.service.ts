import { Injectable, inject, signal } from '@angular/core';
import { OrdersService } from './orders.service';
import { ProductionService } from './production.service';
import { FieldService } from './field.service';
import { InventoryService } from './inventory.service';
import { GameClockService } from './game-clock.service';
import { GameState, Stats } from '../models/game-state.model';
import { CropId } from '../models/crop.model';
import { BuildingId } from '../models/building.model';
import initialVillage from '../../../assets/data/initial-village.json';

/** שמות המונים בסטטיסטיקה: כל השדות של Stats חוץ מ-revenueByDay */
type StatCounter = Exclude<keyof Stats, 'revenueByDay'>;

/**
 * מאחד את המצב של כל ה-Services ל-GameState אחד (snapshot),
 * ומחלק GameState שמור בחזרה לכל ה-Services (load).
 * מחזיק גם את הסטטיסטיקה, ואת שדות הטיימר של ההזמנות עד שלב 8.
 */
@Injectable({ providedIn: 'root' })
export class GameStateService {
  /* ---------- תלויות ---------- */
  private readonly orders = inject(OrdersService);
  private readonly products = inject(ProductionService);
  private readonly field = inject(FieldService);
  private readonly inventory = inject(InventoryService);
  private readonly clock = inject(GameClockService);

  /* ---------- סטטיסטיקה ---------- */
  private readonly _stats = signal<Stats>({
    sown: 0, harvested: 0, produced: 0, sold: 0, delivered: 0, revenueByDay: {}
  });
  readonly stats = this._stats.asReadonly();

  /* ---------- טיימר ההזמנות: נשמר כמו שהוא עד שלב 8 ---------- */
  private nextOrderAt: number | null = null;
  private ordersPaused = false;
  private pausedLeftMs = 0;

  /* ---------- שמירה וטעינה ---------- */

  /** בונה אובייקט GameState לפי המודל. כל שדה מגיע מה-Service שלו */
  snapshot(): GameState {
    return {
      coins: this.inventory.coins(),
      level: this.inventory.level(),
      xp: this.inventory.xp(),
      inventory: this.inventory.items(),
      plots: this.field.plots(),
      jobs: this.products.jobs(),
      orders: this.orders.orders(),
      nextOrderAt: this.nextOrderAt,
      ordersPaused: this.ordersPaused,
      pausedLeftMs: this.pausedLeftMs,
      stats: this._stats()
    };
  }

  /** מחלק את המצב השמור: כל Service מקבל את החלק שלו */
  load(state: GameState): void {
    this.inventory.load(state);          // לוקח רק coins, level, xp, inventory (בזכות Pick)
    this.field.load(state.plots);
    this.products.load(state.jobs);
    this.orders.load(state.orders);
    this._stats.set(structuredClone(state.stats));
    this.nextOrderAt = state.nextOrderAt;
    this.ordersPaused = state.ordersPaused;
    this.pausedLeftMs = state.pausedLeftMs;
  }

  /**
   * כפר חדש עם זמנים אמיתיים.
   * ב-initial-village.json הזמנים יחסיים (-30000 = לפני 30 שניות),
   * וכאן מוסיפים להם את השעה הנוכחית.
   */
  newVillage(): GameState {
    const now = this.clock.now();
    // עותק עמוק, כדי לא לשנות את ה-JSON המקורי
    const state: GameState = structuredClone(initialVillage);

    for (const crop of Object.keys(state.plots) as CropId[]) {
      state.plots[crop] = state.plots[crop].map(sownAt => (sownAt === null ? null : sownAt + now));
    }

    for (const building of Object.keys(state.jobs) as BuildingId[]) {
      state.jobs[building] = state.jobs[building].map(job => ({
        ...job,
        startedAt: job.startedAt + now,
        finishesAt: job.finishesAt + now
      }));
    }

    if (state.nextOrderAt !== null) {
      state.nextOrderAt += now;
    }

    return state;
  }

  /** שומרת את הכפר. בשלב 10 תשלח את snapshot() לשרת (PUT /api/village) */
  save(): void {
    // שלב 10
  }

  /** מתחילה את המשחק: טוענת כפר חדש. בשלב 10 תבקש את הכפר מהשרת (GET /api/village) */
  start(): void {
    this.load(this.newVillage());
  }

  /* ---------- סטטיסטיקה ---------- */

  /** מוסיף למונה לפי שם. למשל recordStat('harvested', 2) */
  recordStat(key: StatCounter, amount = 1): void {
    this._stats.update(stats => ({ ...stats, [key]: stats[key] + amount }));
  }

  /** מוסיף הכנסה ליום הנוכחי (מפתח בפורמט YYYY-MM-DD, לפי השעון המקומי) */
  addRevenue(coins: number): void {
    const day = new Date(this.clock.now()).toLocaleDateString('en-CA');
    this._stats.update(stats => ({
      ...stats,
      revenueByDay: { ...stats.revenueByDay, [day]: (stats.revenueByDay[day] ?? 0) + coins }
    }));
  }
}
