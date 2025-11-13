import PotionInfo from "@/components/potions/PotionInfo";
import { fetchPotion, fetchPotions } from "@/lib/github";
import { PotionType } from "@/types/github";

import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const potions = (await fetchPotions()).slice(0, 5) as PotionType[];

  return potions.map((potion) => ({
    slug: potion.full_name.replace("/", "__"),
  }));
}

export default async function PotionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [owner, repo] = (await params).slug.split("__");

  if (!owner || !repo) {
    notFound();
  }

  const potion = await fetchPotion(owner, repo);

  if (!potion) {
    notFound();
  }

  return <PotionInfo potion={potion} />;
}
