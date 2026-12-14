import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DevTestComponent } from './features/dev-test/dev-test.component';
import * as i0 from "@angular/core";
export class App {
    title = signal('client', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    static ɵfac = function App_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || App)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: App, selectors: [["app-root"]], decls: 3, vars: 0, template: function App_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "p");
            i0.ɵɵtext(1, "hello to kfar hazahav!");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(2, "app-dev-test");
        } }, dependencies: [DevTestComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(App, [{
        type: Component,
        args: [{ imports: [RouterOutlet, DevTestComponent], selector: 'app-root', template: "<p>hello to kfar hazahav!</p>\r\n<app-dev-test></app-dev-test>" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 11 }); })();
