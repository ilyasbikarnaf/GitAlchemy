import { PotionType } from "@/types/github";
import PotionsCard from "./PotionsCard";

interface PotionsGridProps {
  potions: PotionType[];
}

export default function PotionsGrid({ potions }: PotionsGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {potions.map((potion, idx) => {
        return <PotionsCard {...potion} key={`${potion.id}-${idx}`} />;
      })}
    </div>
  );
}
