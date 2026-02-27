import { Component } from "@angular/core";

@Component({
    selector: "app-main-top-section",
    template: `
        <div class="main-top-section flex flex-row items-center justify-center bg-gray-900 text-white py-8">
            <h1 class="main-top-section__title">Welcome to our website!</h1>
            <p class="main-top-section__description">Discover our amazing products and services.</p>
        </div>
    `,
})
export class MainTopSectionComponent {

}