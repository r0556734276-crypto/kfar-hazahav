import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class Landing {
    static ɵfac = function Landing_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Landing)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Landing, selectors: [["app-landing"]], decls: 2, vars: 0, template: function Landing_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "p");
            i0.ɵɵtext(1, "landing works!");
            i0.ɵɵdomElementEnd();
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Landing, [{
        type: Component,
        args: [{ imports: [], selector: 'app-landing', template: "<p>landing works!</p>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Landing, { className: "Landing", filePath: "src/app/features/landing/landing.ts", lineNumber: 9 }); })();
