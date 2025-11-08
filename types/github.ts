export type GithubRepo = {
  name: string;
  id: number;
  full_name: string;
  description: string;
  forks_count: number;
  stargazers_count: number;
  topics: string[];
  owner: {
    id: number;
    login: string;
    avatar_url: string;
  };
  language: string;
  updated_at: string;
};

export type MagicalType = "fire" | "ice" | "electric" | "all";

export interface PotionType extends GithubRepo {
  potionEffect: string;
  magicalType: MagicalType;
}
