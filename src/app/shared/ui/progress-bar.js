import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class ProgressBar {
    static ɵfac = function ProgressBar_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ProgressBar)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ProgressBar, selectors: [["app-progress-bar"]], decls: 2, vars: 0, template: function ProgressBar_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "p");
            i0.ɵɵtext(1, "progress-bar works!");
            i0.ɵɵdomElementEnd();
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ProgressBar, [{
        type: Component,
        args: [{ imports: [], selector: 'app-progress-bar', template: "<p>progress-bar works!</p>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ProgressBar, { className: "ProgressBar", filePath: "src/app/shared/ui/progress-bar.ts", lineNumber: 9 }); })();
