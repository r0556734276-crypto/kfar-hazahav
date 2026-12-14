import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class Modal {
    static ɵfac = function Modal_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Modal)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Modal, selectors: [["app-modal"]], decls: 2, vars: 0, template: function Modal_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "p");
            i0.ɵɵtext(1, "modal works!");
            i0.ɵɵdomElementEnd();
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Modal, [{
        type: Component,
        args: [{ imports: [], selector: 'app-modal', template: "<p>modal works!</p>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Modal, { className: "Modal", filePath: "src/app/shared/ui/modal.ts", lineNumber: 9 }); })();
