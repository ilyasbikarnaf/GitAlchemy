# 🧪 GitAlchemy: The Open Source Spirit Shop

GitAlchemy is a [Next.js](https://nextjs.org) application that transmutes popular GitHub repositories into powerful magical potions. By analyzing repository metadata (stars, topics, and activity), we brew unique elixirs that grant developers "superpowers" like rapid development and magical debugging.

---

## ✨ Features

- **The Alchemist's Grid:** Browse high-starred JavaScript repositories transformed into consumable potions.
- **Magical Filtering:** Sort your inventory by "Magical Type" to find exactly the brew your project needs.
- **Mystery Brews:** Use the "Mystery Potion" feature to fetch a random trending repository from the depths of the GitHub archives.
- **Deep Transmutation:** View individual "Potion Pages" where repository details are fully converted into alchemical stats.

---

## 🛠️ Tech Stack

| Layer       | Technology                                       |
| ----------- | ------------------------------------------------ |
| Framework   | Next.js 15 (App Router)                          |
| Data Source | GitHub REST API                                  |
| Styling     | Tailwind CSS with custom "Magic" color variables |
| Type Safety | TypeScript                                       |

---

## 🚀 Getting Started

### 1. The Ingredient List (Prerequisites)

To brew these potions, you need access to the GitHub archives. Create a `.env` file in the root directory and add your Personal Access Token:

```env
GITHUB_TOKEN=your_github_token_here
```

### 2. Light the Cauldron

Install the dependencies and run the development server:

```bash
npm install
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the shop in action.

---

## 🧬 How it Works: The Transmutation Logic

The core of the project lies in the `transformRepoToPotion` utility. It maps standard repository data to magical properties:

- **Topics → Ingredients** (limited to the top 3 for potency)
- **Index → Potion Effect & Magical Type** via a modulo operation against our ancient constant arrays
- **Stars → Rarity & Strength** of the brew

---

## 🗺️ Project Structure

```
@/lib/github        # The "Grimoire" — all API fetching logic
@/components/potions # UI components for the Grid, Info cards, and Filters
@/types/github      # TypeScript definitions for GithubRepo and PotionType
```

---

## 📖 Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) — learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) — an interactive Next.js tutorial.
- [Next.js GitHub Repository](https://github.com/vercel/next.js) — your feedback and contributions are welcome!

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

---

## 🚢 Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## 📜 License

This project is licensed under the **MIT License** — use its magic wisely.
