import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class ToastHost {
    static ɵfac = function ToastHost_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ToastHost)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ToastHost, selectors: [["app-toast-host"]], decls: 2, vars: 0, template: function ToastHost_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "p");
            i0.ɵɵtext(1, "toast-host works!");
            i0.ɵɵdomElementEnd();
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ToastHost, [{
        type: Component,
        args: [{ imports: [], selector: 'app-toast-host', template: "<p>toast-host works!</p>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ToastHost, { className: "ToastHost", filePath: "src/app/shared/ui/toast-host.ts", lineNumber: 9 }); })();
