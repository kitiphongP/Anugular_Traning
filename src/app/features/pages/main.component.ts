import { Component } from "@angular/core";

@Component({
    selector: "app-main",
    imports: [],
    template: `
        <div class="container h-screen flex flex-col items-center justify-center w-screen bg-gray-900 text-white">
            <h1 class="title text-5xl my-4 ">Welcome to the Main Page</h1>
            <p class="subtitle text-xl">This is the main content of the application.</p>
        </div>
    `
})
export class MainComponent {}