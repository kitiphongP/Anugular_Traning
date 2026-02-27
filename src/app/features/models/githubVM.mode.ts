export interface GitHubUserVM {
    username: string;
    name: string;
    email: string;
    repos: GitHubRepositoryVM[];
    languages: Record<string, number>;
    updated_at: string;
}

export interface GitHubRepositoryVM {
    name: string;
    language: string;
}
