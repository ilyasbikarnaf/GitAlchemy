import { GithubRepo, MagicalType } from "@/types/github";
import { MAGICAL_TYPES } from "@/utils/constants";

const GITHUB_API_URL = "https://api.github.com";

const POTION_EFFECTS = [
  "Grants the power of rapid development",
  "Enhances code clarity and maintainability",
  "Boosts performance and efficiency",
  "Provides magical debugging abilities",
  "Unlocks the secrets of clean architecture",
];

const transformRepoToPotion = (repo: GithubRepo, index: number) => ({
  ...repo,
  topics: repo.topics.slice(0, 3),
  potionEffect: POTION_EFFECTS[index % POTION_EFFECTS.length],
  magicalType: MAGICAL_TYPES[index % MAGICAL_TYPES.length].id as MagicalType,
});

export async function fetchPotions() {
  if (!GITHUB_API_URL) return null;

  const url = `${GITHUB_API_URL}/search/repositories?q=topic:javascript+stars:>5000&sort=stars&order=desc`;

  const github_token = process.env.GITHUB_TOKEN;

  const headers = {
    Accept: "application/vnd.github+json",
    ...(github_token && {
      Authorization: `Bearer ${github_token}`,
    }),
  };

  try {
    const response = await fetch(url, { cache: "force-cache", headers });
    if (!response.ok) {
      throw new Error(`Failed to fetch potions`);
    }

    const data = await response.json();

    return data.items.map((potion: GithubRepo, idx: number) =>
      transformRepoToPotion(potion, idx),
    );
  } catch (error) {
    console.error("Failed to fetch potions", (error as Error).message);
    return null;
  }
}

export async function fetchPotion(owner: string, repo: string) {
  // 1. ADD THIS GUARD: If either is missing, return null immediately
  if (!owner || !repo || owner === "undefined" || repo === "undefined") {
    console.error("fetchPotion called with missing owner or repo");
    return null;
  }

  const url = `${GITHUB_API_URL}/repos/${owner}/${repo}`;
  const github_token = process.env.GITHUB_TOKEN;

  const headers = {
    Accept: "application/vnd.github+json",
    ...(github_token && {
      Authorization: `Bearer ${github_token}`,
    }),
  };

  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 },
      headers,
    });

    if (!response.ok) {
      // Avoid throwing generic errors during build if possible
      return null;
    }

    const data = await response.json();

    // 2. Extra safety: Ensure data has topics before transforming
    if (!data || !data.full_name) return null;

    return transformRepoToPotion(data, 0);
  } catch (error) {
    console.error("Failed to fetch potion", (error as Error).message);
    return null;
  }
}

export async function fetchRandomTrendingPotion() {
  const url = `${GITHUB_API_URL}/search/repositories?q=topic:javascript+stars:>7000&sort=stars&order=desc`;

  const github_token = process.env.GITHUB_TOKEN;

  const headers = {
    Accept: "application/vnd.github+json",
    ...(github_token && {
      Authorization: `Bearer ${github_token}`,
    }),
  };

  try {
    const response = await fetch(url, { cache: "no-store", headers });
    if (!response.ok) {
      throw new Error(`Failed to fetch potions`);
    }

    const data = await response.json();
    const randomIdx = Math.floor(Math.random() * data.items.length);

    return transformRepoToPotion(data.items[randomIdx], 1);
  } catch (error) {
    if (
      error instanceof Error &&
      "digest" in error &&
      error.digest === "DYNAMIC_SERVER_USAGE"
    ) {
      throw error;
    }
    console.error("Failed to fetch potions", (error as Error).message);
    return null;
  }
}
