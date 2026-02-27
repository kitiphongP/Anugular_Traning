import { Component,inject } from "@angular/core";
import { MainTopSectionComponent } from "../component/main-top-section.component";
import { MainService } from "../service/main.service";
import { MainStore } from "../stores/main.store";

@Component({
    selector: "app-main",
    imports: [MainTopSectionComponent],
    template: `
        
        <div class="container h-screen flex flex-col bg-gray-900 text-white">
            <app-main-top-section></app-main-top-section>
            <div class="flex flex-col justify-center items-center">
                <h1 class="title text-5xl my-4 ">Welcome to the Main Page</h1>
                <p class="subtitle text-xl">{{ store.getData().username }}</p>
            </div>
            
        </div>
    `
})
export class MainComponent {
    readonly store = inject(MainStore);
    readonly service = inject(MainService);
    readonly isLoading = this.store.isLoading;

    loadData(): void {
        this.service.getData().subscribe();
    }
    ngOnInit(): void {
        this.loadData();
    }
}