import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class ItemIcon {
    static ɵfac = function ItemIcon_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ItemIcon)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ItemIcon, selectors: [["app-item-icon"]], decls: 2, vars: 0, template: function ItemIcon_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "p");
            i0.ɵɵtext(1, "item-icon works!");
            i0.ɵɵdomElementEnd();
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ItemIcon, [{
        type: Component,
        args: [{ imports: [], selector: 'app-item-icon', template: "<p>item-icon works!</p>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ItemIcon, { className: "ItemIcon", filePath: "src/app/shared/ui/item-icon.ts", lineNumber: 9 }); })();
