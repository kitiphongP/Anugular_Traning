import { Root } from "../models/githubdto.model"; 
import { GitHubUserVM } from "../models/githubVM.mode";

export class MainMapper {
    static mapGithubDtoToRoot(dto: Root): GitHubUserVM {
        return {
            username: dto.username,
            name: dto.name,
            email: dto.email,
            repos: dto.repos.map((repo: any) => ({
                name: repo.name,
                language: repo.language
            })),
            languages: dto.languages,
            updated_at: dto.updated_at
        };
    }
}