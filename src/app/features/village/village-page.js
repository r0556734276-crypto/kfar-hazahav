import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class VillagePage {
    static ɵfac = function VillagePage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VillagePage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VillagePage, selectors: [["app-village-page"]], decls: 2, vars: 0, template: function VillagePage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "p");
            i0.ɵɵtext(1, "village-page works!");
            i0.ɵɵdomElementEnd();
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VillagePage, [{
        type: Component,
        args: [{ imports: [], selector: 'app-village-page', template: "<p>village-page works!</p>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VillagePage, { className: "VillagePage", filePath: "src/app/features/village/village-page.ts", lineNumber: 9 }); })();
