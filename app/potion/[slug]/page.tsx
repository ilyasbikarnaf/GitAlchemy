import PotionInfo from "@/components/potions/PotionInfo";
import { fetchPotion } from "@/lib/github";

import { notFound } from "next/navigation";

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
