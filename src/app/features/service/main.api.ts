import { Injectable,inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable,map } from "rxjs";

import { Root } from "../models/githubdto.model";

@Injectable({
    providedIn: "root"
})
export class MainApiService {
    private http = inject(HttpClient);

    getData(): Observable<Root> {
        const url = `/api/github/languages?username=kitiphongP`;
        return this.http
            .get<Root>(url)
            .pipe(
                map((response: Root) => {
                    return response;
                })
            );
    }   
}