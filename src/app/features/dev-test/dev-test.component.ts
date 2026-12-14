/*
 * קומפוננטת בדיקה זמנית לשלב 2.
 * מציגה את מצב המשחק ומפעילה פקודות, רק דרך actions.run().
 * למחוק בשלב 13 (או כשמסך הכפר האמיתי מוכן).
 */
import { Component, OnInit, computed, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { GameActionsService } from '../../core/services/game-actions.service';
import { GameStateService } from '../../core/services/game-state.service';
import { InventoryService } from '../../core/services/inventory.service';
import { FieldService } from '../../core/services/field.service';
import { ProductionService } from '../../core/services/production.service';
import { OrdersService } from '../../core/services/orders.service';
import { ToastService } from '../../core/services/toast.service';
import { GameCommand } from '../../core/models/action.model';
import { CropId } from '../../core/models/crop.model';
import { BuildingId } from '../../core/models/building.model';
import { ItemId } from '../../core/models/item.model';
import { Order } from '../../core/models/order.model';
import { BUILDINGS, CROPS, ITEMS } from '../../core/data/game-config';

@Component({
  selector: 'app-dev-test',
  imports: [JsonPipe],
  template: `
    <h1>בדיקת לוגיקה: שלב 2</h1>

    <!-- מצב כללי -->
    <section>
      <h2>מצב</h2>
      <p>
        מטבעות: {{ inventory.coins() }} ·
        רמה: {{ inventory.level() }} ·
        ניסיון: {{ inventory.xp() }} / {{ inventory.xpToNextLevel() }}
      </p>
    </section>

    <!-- מלאי -->
    <section>
      <h2>מחסן ({{ inventory.totalItems() }} פריטים)</h2>
      <ul>
        @for (row of inventoryRows(); track row.id) {
          <li>
            {{ row.name }}: {{ row.qty }}
            @if (row.canSell) {
              <button (click)="run({ type: 'sell', item: row.id, qty: 1 })">מכירת 1</button>
            }
          </li>
        }
      </ul>
    </section>

    <!-- שדות -->
    <section>
      <h2>שדות</h2>
      @for (crop of cropIds; track crop) {
        <div class="row">
          <strong>{{ crops[crop].name }}</strong>
          בשלות: {{ field.ripeCount()[crop] }}
          <button (click)="run({ type: 'harvestAll', crop })">קציר הכל</button>
          <button (click)="run({ type: 'sowAll', crop })">זריעה בכל הפנויות</button>
          <button (click)="run({ type: 'buy', item: crops[crop].seed, qty: 5 })">קניית 5 זרעים</button>
        </div>
      }
    </section>

    <!-- מבנים -->
    <section>
      <h2>מבנים</h2>
      @for (building of buildingIds; track building) {
        <div class="row">
          <strong>{{ buildings[building].name }}</strong>
          בתור: {{ production.jobs()[building].length }} ·
          מוכנים: {{ production.readyJobs()[building] }}
          @for (recipe of buildings[building].recipes; track $index) {
            <button (click)="run({ type: 'make', building, recipe: $index })">
              הכנת {{ items[recipe.output].name }}
            </button>
          }
          <button (click)="run({ type: 'collect', building })">איסוף</button>
        </div>
      }
    </section>

    <!-- הזמנות -->
    <section>
      <h2>הזמנות</h2>
      @for (order of orders.orders(); track order.id) {
        <div class="row">
          <strong>{{ order.customer }}</strong>
          {{ orderText(order) }} · {{ order.coins }} מטבעות
          <button
            [disabled]="!orders.shippable().includes(order.id)"
            (click)="run({ type: 'ship', orderId: order.id })">
            שליחה במשאית
          </button>
        </div>
      } @empty {
        <p>כל ההזמנות הושלמו!</p>
      }
    </section>

    <!-- תוצאה אחרונה -->
    <section>
      <h2>פקודה אחרונה</h2>
      @if (actions.lastAction(); as last) {
        <p>{{ last.result.ok ? '✓' : '✗' }} {{ last.result.message }}</p>
        <p>פקודה: {{ last.command | json }}</p>
        <p>שינויים במלאי: {{ last.result.changes | json }}</p>
      } @else {
        <p>עוד לא הופעלה פקודה</p>
      }
    </section>

    <!-- הודעות -->
    <section>
      <h2>הודעות</h2>
      @for (t of toast.toasts(); track t.id) {
        <p [class]="t.kind">
          {{ t.text }}
          <button (click)="toast.dismiss(t.id)">✕</button>
        </p>
      }
    </section>
  `,
  styles: `
    :host { display: block; padding: 16px; font-family: sans-serif; }
    section { border: 1px solid #ccc; border-radius: 8px; padding: 8px 12px; margin-bottom: 12px; }
    .row { margin: 6px 0; }
    button { margin-inline-start: 6px; }
    .error { color: #b3261e; }
    .success { color: #2f6b3b; }
  `
})
export class DevTestComponent implements OnInit {
  /* ---------- Services ---------- */
  readonly actions = inject(GameActionsService);
  readonly inventory = inject(InventoryService);
  readonly field = inject(FieldService);
  readonly production = inject(ProductionService);
  readonly orders = inject(OrdersService);
  readonly toast = inject(ToastService);
  private readonly gameState = inject(GameStateService);

  /* ---------- נתונים קבועים לתבנית ---------- */
  readonly crops = CROPS;
  readonly buildings = BUILDINGS;
  readonly items = ITEMS;
  readonly cropIds = Object.keys(CROPS) as CropId[];
  readonly buildingIds = Object.keys(BUILDINGS) as BuildingId[];

  /** שורות המחסן: רק פריטים שיש מהם, עם שם ואפשרות מכירה */
  readonly inventoryRows = computed(() =>
    (Object.entries(this.inventory.items()) as [ItemId, number][])
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => ({
        id,
        qty,
        name: ITEMS[id].name,
        canSell: ITEMS[id].price !== undefined
      }))
  );

  /** טוען כפר חדש כשהקומפוננטה נוצרת */
  ngOnInit(): void {
    this.gameState.start();
  }

  /** כל כפתור עובר דרך כאן, ומכאן רק ל-actions.run */
  run(command: GameCommand): void {
    this.actions.run(command);
  }

  /** טקסט קצר של הפריטים בהזמנה, למשל "2 חטיף בוטנים" */
  orderText(order: Order): string {
    return (Object.entries(order.items) as [ItemId, number][])
      .map(([id, qty]) => `${qty} ${ITEMS[id].name}`)
      .join(', ');
  }
}
