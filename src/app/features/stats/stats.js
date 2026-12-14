import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class Stats {
    static ɵfac = function Stats_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Stats)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Stats, selectors: [["app-stats"]], decls: 2, vars: 0, template: function Stats_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "p");
            i0.ɵɵtext(1, "stats works!");
            i0.ɵɵdomElementEnd();
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Stats, [{
        type: Component,
        args: [{ imports: [], selector: 'app-stats', template: "<p>stats works!</p>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Stats, { className: "Stats", filePath: "src/app/features/stats/stats.ts", lineNumber: 9 }); })();
