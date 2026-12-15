import { Injectable, computed, inject, signal } from '@angular/core';
import { BuildingId } from '../models/building.model';
import { ProductionJob } from '../models/job.model';
import { BUILDINGS, GAME_RULES } from '../data/game-config';
import { GameClockService } from './game-clock.service';
import { InventoryService } from './inventory.service';

type Jobs = Record<BuildingId, ProductionJob[]>;
const BUILDING_IDS = Object.keys(BUILDINGS) as BuildingId[];

@Injectable({ providedIn: 'root' })
export class ProductionService {
  private readonly clock = inject(GameClockService);
  private readonly inventory = inject(InventoryService);

  private readonly _jobs = signal<Jobs>({
    mill: [], bakery: [], dairy: [], factory: [], barn: [], goats: [], coop: []
  });
  readonly jobs = this._jobs.asReadonly();

  /** TODO 1: כמה עבודות מוכנות לאיסוף יש בכל מבנה */
  readonly readyJobs = computed(() => {
    // דומה מאוד ל-ripeCount ב-FieldService
  });

  /**
   * TODO 2: מוסיף עבודה לתור של מבנה.
   * מחזיר true אם הצליח, false אם התור מלא או שחסרים חומרי גלם.
   */
  make(building: BuildingId, recipeIndex: number): boolean {
    return false; // זמני: להחליף בקוד האמיתי
  }

  /**
   * TODO 3: אוסף את כל העבודות המוכנות במבנה.
   * מוסיף את המוצרים למחסן ומוציא את העבודות מהתור.
   * מחזיר כמה עבודות נאספו (כל עבודה שווה 3 נקודות ניסיון).
   */
  collect(building: BuildingId): number {
    return 0; // זמני: להחליף בקוד האמיתי
  }

  load(jobs: Jobs): void {
    const copy = {} as Jobs;
    for (const b of BUILDING_IDS) {
      copy[b] = [...jobs[b]];
    }
    this._jobs.set(copy);
  }
}
