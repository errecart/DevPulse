export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  followers: number;
  following: number;
  public_repos: number;
}

export interface GitHubRepo {
  name: string;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}
