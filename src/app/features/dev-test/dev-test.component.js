/*
 * קומפוננטת בדיקה זמנית לשלב 2.
 * מציגה את מצב המשחק ומפעילה פקודות, רק דרך actions.run().
 * למחוק בשלב 13 (או כשמסך הכפר האמיתי מוכן).
 */
import { Component, computed, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { GameActionsService } from '../../core/services/game-actions.service';
import { GameStateService } from '../../core/services/game-state.service';
import { InventoryService } from '../../core/services/inventory.service';
import { FieldService } from '../../core/services/field.service';
import { ProductionService } from '../../core/services/production.service';
import { OrdersService } from '../../core/services/orders.service';
import { ToastService } from '../../core/services/toast.service';
import { BUILDINGS, CROPS, ITEMS } from '../../core/data/game-config';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.id;
function DevTestComponent_For_12_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "button", 2);
    i0.ɵɵdomListener("click", function DevTestComponent_For_12_Conditional_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const row_r2 = i0.ɵɵnextContext().$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.run({ type: "sell", item: row_r2.id, qty: 1 })); });
    i0.ɵɵtext(1, "\u05DE\u05DB\u05D9\u05E8\u05EA 1");
    i0.ɵɵdomElementEnd();
} }
function DevTestComponent_For_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "li");
    i0.ɵɵtext(1);
    i0.ɵɵconditionalCreate(2, DevTestComponent_For_12_Conditional_2_Template, 2, 0, "button");
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const row_r2 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" ", row_r2.name, ": ", row_r2.qty, " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(row_r2.canSell ? 2 : -1);
} }
function DevTestComponent_For_17_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "div", 0)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵdomElementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵdomElementStart(4, "button", 2);
    i0.ɵɵdomListener("click", function DevTestComponent_For_17_Template_button_click_4_listener() { const crop_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.run({ type: "harvestAll", crop: crop_r5 })); });
    i0.ɵɵtext(5, "\u05E7\u05E6\u05D9\u05E8 \u05D4\u05DB\u05DC");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(6, "button", 2);
    i0.ɵɵdomListener("click", function DevTestComponent_For_17_Template_button_click_6_listener() { const crop_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.run({ type: "sowAll", crop: crop_r5 })); });
    i0.ɵɵtext(7, "\u05D6\u05E8\u05D9\u05E2\u05D4 \u05D1\u05DB\u05DC \u05D4\u05E4\u05E0\u05D5\u05D9\u05D5\u05EA");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(8, "button", 2);
    i0.ɵɵdomListener("click", function DevTestComponent_For_17_Template_button_click_8_listener() { const crop_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.run({ type: "buy", item: ctx_r2.crops[crop_r5].seed, qty: 5 })); });
    i0.ɵɵtext(9, "\u05E7\u05E0\u05D9\u05D9\u05EA 5 \u05D6\u05E8\u05E2\u05D9\u05DD");
    i0.ɵɵdomElementEnd()();
} if (rf & 2) {
    const crop_r5 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.crops[crop_r5].name);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u05D1\u05E9\u05DC\u05D5\u05EA: ", ctx_r2.field.ripeCount()[crop_r5], " ");
} }
function DevTestComponent_For_22_For_5_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "button", 2);
    i0.ɵɵdomListener("click", function DevTestComponent_For_22_For_5_Template_button_click_0_listener() { const $index_r8 = i0.ɵɵrestoreView(_r7).$index; const building_r9 = i0.ɵɵnextContext().$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.run({ type: "make", building: building_r9, recipe: $index_r8 })); });
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const recipe_r10 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u05D4\u05DB\u05E0\u05EA ", ctx_r2.items[recipe_r10.output].name, " ");
} }
function DevTestComponent_For_22_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "div", 0)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵdomElementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵrepeaterCreate(4, DevTestComponent_For_22_For_5_Template, 2, 1, "button", null, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵdomElementStart(6, "button", 2);
    i0.ɵɵdomListener("click", function DevTestComponent_For_22_Template_button_click_6_listener() { const building_r9 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.run({ type: "collect", building: building_r9 })); });
    i0.ɵɵtext(7, "\u05D0\u05D9\u05E1\u05D5\u05E3");
    i0.ɵɵdomElementEnd()();
} if (rf & 2) {
    const building_r9 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.buildings[building_r9].name);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" \u05D1\u05EA\u05D5\u05E8: ", ctx_r2.production.jobs()[building_r9].length, " \u00B7 \u05DE\u05D5\u05DB\u05E0\u05D9\u05DD: ", ctx_r2.production.readyJobs()[building_r9], " ");
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r2.buildings[building_r9].recipes);
} }
function DevTestComponent_For_27_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "div", 0)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵdomElementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵdomElementStart(4, "button", 3);
    i0.ɵɵdomListener("click", function DevTestComponent_For_27_Template_button_click_4_listener() { const order_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.run({ type: "ship", orderId: order_r12.id })); });
    i0.ɵɵtext(5, " \u05E9\u05DC\u05D9\u05D7\u05D4 \u05D1\u05DE\u05E9\u05D0\u05D9\u05EA ");
    i0.ɵɵdomElementEnd()();
} if (rf & 2) {
    const order_r12 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(order_r12.customer);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" ", ctx_r2.orderText(order_r12), " \u00B7 ", order_r12.coins, " \u05DE\u05D8\u05D1\u05E2\u05D5\u05EA ");
    i0.ɵɵadvance();
    i0.ɵɵdomProperty("disabled", !ctx_r2.orders.shippable().includes(order_r12.id));
} }
function DevTestComponent_ForEmpty_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "p");
    i0.ɵɵtext(1, "\u05DB\u05DC \u05D4\u05D4\u05D6\u05DE\u05E0\u05D5\u05EA \u05D4\u05D5\u05E9\u05DC\u05DE\u05D5!");
    i0.ɵɵdomElementEnd();
} }
function DevTestComponent_Conditional_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "json");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "json");
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const last_r13 = ctx;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", last_r13.result.ok ? "\u2713" : "\u2717", " ", last_r13.result.message);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("\u05E4\u05E7\u05D5\u05D3\u05D4: ", i0.ɵɵpipeBind1(4, 4, last_r13.command));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05D1\u05DE\u05DC\u05D0\u05D9: ", i0.ɵɵpipeBind1(7, 6, last_r13.result.changes));
} }
function DevTestComponent_Conditional_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "p");
    i0.ɵɵtext(1, "\u05E2\u05D5\u05D3 \u05DC\u05D0 \u05D4\u05D5\u05E4\u05E2\u05DC\u05D4 \u05E4\u05E7\u05D5\u05D3\u05D4");
    i0.ɵɵdomElementEnd();
} }
function DevTestComponent_For_38_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵdomElementStart(2, "button", 2);
    i0.ɵɵdomListener("click", function DevTestComponent_For_38_Template_button_click_2_listener() { const t_r15 = i0.ɵɵrestoreView(_r14).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.toast.dismiss(t_r15.id)); });
    i0.ɵɵtext(3, "\u2715");
    i0.ɵɵdomElementEnd()();
} if (rf & 2) {
    const t_r15 = ctx.$implicit;
    i0.ɵɵclassMap(t_r15.kind);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", t_r15.text, " ");
} }
export class DevTestComponent {
    /* ---------- Services ---------- */
    actions = inject(GameActionsService);
    inventory = inject(InventoryService);
    field = inject(FieldService);
    production = inject(ProductionService);
    orders = inject(OrdersService);
    toast = inject(ToastService);
    gameState = inject(GameStateService);
    /* ---------- נתונים קבועים לתבנית ---------- */
    crops = CROPS;
    buildings = BUILDINGS;
    items = ITEMS;
    cropIds = Object.keys(CROPS);
    buildingIds = Object.keys(BUILDINGS);
    /** שורות המחסן: רק פריטים שיש מהם, עם שם ואפשרות מכירה */
    inventoryRows = computed(() => Object.entries(this.inventory.items())
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => ({
        id,
        qty,
        name: ITEMS[id].name,
        canSell: ITEMS[id].price !== undefined
    })), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "inventoryRows" }] : /* istanbul ignore next */ []));
    /** טוען כפר חדש כשהקומפוננטה נוצרת */
    ngOnInit() {
        this.gameState.start();
    }
    /** כל כפתור עובר דרך כאן, ומכאן רק ל-actions.run */
    run(command) {
        this.actions.run(command);
    }
    /** טקסט קצר של הפריטים בהזמנה, למשל "2 חטיף בוטנים" */
    orderText(order) {
        return Object.entries(order.items)
            .map(([id, qty]) => `${qty} ${ITEMS[id].name}`)
            .join(', ');
    }
    static ɵfac = function DevTestComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || DevTestComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: DevTestComponent, selectors: [["app-dev-test"]], decls: 39, vars: 7, consts: [[1, "row"], [3, "class"], [3, "click"], [3, "click", "disabled"]], template: function DevTestComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "h1");
            i0.ɵɵtext(1, "\u05D1\u05D3\u05D9\u05E7\u05EA \u05DC\u05D5\u05D2\u05D9\u05E7\u05D4: \u05E9\u05DC\u05D1 2");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(2, "section")(3, "h2");
            i0.ɵɵtext(4, "\u05DE\u05E6\u05D1");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(5, "p");
            i0.ɵɵtext(6);
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(7, "section")(8, "h2");
            i0.ɵɵtext(9);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(10, "ul");
            i0.ɵɵrepeaterCreate(11, DevTestComponent_For_12_Template, 3, 3, "li", null, _forTrack0);
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(13, "section")(14, "h2");
            i0.ɵɵtext(15, "\u05E9\u05D3\u05D5\u05EA");
            i0.ɵɵdomElementEnd();
            i0.ɵɵrepeaterCreate(16, DevTestComponent_For_17_Template, 10, 2, "div", 0, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(18, "section")(19, "h2");
            i0.ɵɵtext(20, "\u05DE\u05D1\u05E0\u05D9\u05DD");
            i0.ɵɵdomElementEnd();
            i0.ɵɵrepeaterCreate(21, DevTestComponent_For_22_Template, 8, 3, "div", 0, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(23, "section")(24, "h2");
            i0.ɵɵtext(25, "\u05D4\u05D6\u05DE\u05E0\u05D5\u05EA");
            i0.ɵɵdomElementEnd();
            i0.ɵɵrepeaterCreate(26, DevTestComponent_For_27_Template, 6, 4, "div", 0, _forTrack0, false, DevTestComponent_ForEmpty_28_Template, 2, 0, "p");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(29, "section")(30, "h2");
            i0.ɵɵtext(31, "\u05E4\u05E7\u05D5\u05D3\u05D4 \u05D0\u05D7\u05E8\u05D5\u05E0\u05D4");
            i0.ɵɵdomElementEnd();
            i0.ɵɵconditionalCreate(32, DevTestComponent_Conditional_32_Template, 8, 8)(33, DevTestComponent_Conditional_33_Template, 2, 0, "p");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(34, "section")(35, "h2");
            i0.ɵɵtext(36, "\u05D4\u05D5\u05D3\u05E2\u05D5\u05EA");
            i0.ɵɵdomElementEnd();
            i0.ɵɵrepeaterCreate(37, DevTestComponent_For_38_Template, 4, 3, "p", 1, _forTrack0);
            i0.ɵɵdomElementEnd();
        } if (rf & 2) {
            let tmp_6_0;
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate4(" \u05DE\u05D8\u05D1\u05E2\u05D5\u05EA: ", ctx.inventory.coins(), " \u00B7 \u05E8\u05DE\u05D4: ", ctx.inventory.level(), " \u00B7 \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF: ", ctx.inventory.xp(), " / ", ctx.inventory.xpToNextLevel(), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1("\u05DE\u05D7\u05E1\u05DF (", ctx.inventory.totalItems(), " \u05E4\u05E8\u05D9\u05D8\u05D9\u05DD)");
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.inventoryRows());
            i0.ɵɵadvance(5);
            i0.ɵɵrepeater(ctx.cropIds);
            i0.ɵɵadvance(5);
            i0.ɵɵrepeater(ctx.buildingIds);
            i0.ɵɵadvance(5);
            i0.ɵɵrepeater(ctx.orders.orders());
            i0.ɵɵadvance(6);
            i0.ɵɵconditional((tmp_6_0 = ctx.actions.lastAction()) ? 32 : 33, tmp_6_0);
            i0.ɵɵadvance(5);
            i0.ɵɵrepeater(ctx.toast.toasts());
        } }, dependencies: [JsonPipe], styles: ["[_nghost-%COMP%] { display: block; padding: 16px; font-family: sans-serif; }\n    section[_ngcontent-%COMP%] { border: 1px solid #ccc; border-radius: 8px; padding: 8px 12px; margin-bottom: 12px; }\n    .row[_ngcontent-%COMP%] { margin: 6px 0; }\n    button[_ngcontent-%COMP%] { margin-inline-start: 6px; }\n    .error[_ngcontent-%COMP%] { color: #b3261e; }\n    .success[_ngcontent-%COMP%] { color: #2f6b3b; }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DevTestComponent, [{
        type: Component,
        args: [{ selector: 'app-dev-test', imports: [JsonPipe], template: `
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
  `, styles: ["\n    :host { display: block; padding: 16px; font-family: sans-serif; }\n    section { border: 1px solid #ccc; border-radius: 8px; padding: 8px 12px; margin-bottom: 12px; }\n    .row { margin: 6px 0; }\n    button { margin-inline-start: 6px; }\n    .error { color: #b3261e; }\n    .success { color: #2f6b3b; }\n  "] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(DevTestComponent, { className: "DevTestComponent", filePath: "src/app/features/dev-test/dev-test.component.ts", lineNumber: 135 }); })();
