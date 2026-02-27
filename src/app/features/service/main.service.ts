import { Injectable,inject } from "@angular/core";
import { Observable, catchError, finalize, map, tap, throwError } from "rxjs";
import { GitHubUserVM } from "../models/githubVM.mode";
import { MainStore } from "../stores/main.store";
import { MainApiService } from "./main.api";
import { MainMapper } from "../mappers/main.mapper";

@Injectable ({ providedIn: "root" })

export class MainService {
    private api = inject(MainApiService);
    private store = inject(MainStore);

    getData():Observable<GitHubUserVM> {
        this.store.setLoading(true);
        this.store.setError(null);

        return this.api.getData().pipe(
            map((res) => {
                return MainMapper.mapGithubDtoToRoot(res);
            }),
            tap((user) => {
                this.store.setData(user);
            }),
            catchError((error) => {
                this.store.setError("โหลดข้อมูลไม่สำเร็จ");
                return throwError(() => error);
            }),
            finalize(() => {
                this.store.setLoading(false);
            })
        );
    }

}