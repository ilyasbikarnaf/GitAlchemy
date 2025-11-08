import { GithubRepo } from "@/types/github";
import { MAGICAL_TYPES } from "@/utils/constants";

const GITHUB_API_URL = "https://api.github.com";

const POTION_EFFECTS = [
  "Grants the power of rapid development",
  "Enhances code clarity and maintainability",
  "Boosts performance and efficiency",
  "Provides magical debugging abilities",
  "Unlocks the secrets of clean architecture",
];

const transformRepoPotion = (repo: GithubRepo, index: number) => ({
  ...repo,
  topics: repo.topics.slice(0, 3),
  potionEffect: POTION_EFFECTS[index % POTION_EFFECTS.length],
  magicalType: MAGICAL_TYPES[index % MAGICAL_TYPES.length].id,
});

export async function fetchPotions() {
  const url = `${GITHUB_API_URL}/search/repositories?q=topic:javascript+stars:>5000&sort=stars&order=desc`;

  const github_token = process.env.GITHUB_TOKEN;

  const headers = {
    Accept: "application/vnd.github+json",
    ...(github_token && {
      Authorization: `Bearer ${github_token}`,
    }),
  };

  try {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`Failed to fetch potions`);
    }

    const data = await response.json();

    return data.items.map((potion: GithubRepo, idx: number) =>
      transformRepoPotion(potion, idx)
    );
  } catch (error) {
    console.error("Failed to fetch potions", (error as Error).message);
  }
}
