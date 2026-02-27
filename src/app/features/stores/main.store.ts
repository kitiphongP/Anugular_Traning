import { Injectable } from "@angular/core";
import { GitHubUserVM } from "../models/githubVM.mode";
import { signal, computed } from "@angular/core";


@Injectable ({providedIn: 'root'})

export class MainStore {
    private readonly mainstate:GitHubUserVM = {
        username: "",
        name: "",
        email: "",
        repos: [],
        languages: {},
        updated_at: ""
    };
    private readonly DataSignal  = signal<GitHubUserVM>(this.mainstate);
    readonly getData = computed(() => this.DataSignal());

    private loading: boolean = false;
    private error: string | null = null;

    readonly isLoading = () => this.loading;
    readonly getError = () => this.error;

    setLoading(loading: boolean): void {
        this.loading = loading;
    }
    setError(error: string | null): void {
        this.error = error;
    }

    setData(data: GitHubUserVM): void {
        this.DataSignal.set(data);
    }
}