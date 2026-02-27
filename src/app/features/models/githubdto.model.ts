export interface Root {
  username: string
  name: string
  email: string
  repos: Repo[]
  languages: Record<string, number>
  updated_at: string
}

export interface Repo {
  name: string
  language: string
}