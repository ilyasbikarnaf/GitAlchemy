import { PotionType } from "@/types/github";
import {
  PotionHeader,
  PotionInfoCard,
  PotionStats,
} from "@/components/potions/PotionCommon";
import { CalendarIcon, CodeIcon } from "lucide-react";

interface PotionInfoProps {
  potion: PotionType;
}

export default function PotionInfo({ potion }: PotionInfoProps) {
  const title = "Potion Details";
  const subtitle = "Discover the magical properties of this enchanted brew";

  const {
    stargazers_count,
    name,
    owner,
    description,
    potionEffect,
    language,
    updated_at,
    forks_count,
    topics,
    magicalType,
  } = potion;

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-purple-200">{title}</h1>
        <p className="text-purple-300/70">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="md:col-span-1 col-span-3">
          <div
            className={`p-6 rounded-2xl border border-magic-purple/20 h-full potion-${magicalType}`}
          >
            <PotionHeader name={name} owner={owner} size="medium" />

            <div className="space-y-4">
              <PotionInfoCard title="Effect">
                <p>{potionEffect}</p>
              </PotionInfoCard>

              <PotionInfoCard title="Github Stats">
                <PotionStats stars={stargazers_count} forks={forks_count} />
              </PotionInfoCard>

              <PotionInfoCard title="Language">
                <div className="flex  items-center gap-2">
                  <CodeIcon className="text-green-400 h-4 w-4" />
                  <span>{language}</span>
                </div>
              </PotionInfoCard>

              <PotionInfoCard title="Updated">
                <div className="flex  items-center gap-2">
                  <CalendarIcon className="text-purple-400 h-4 w-4" />
                  <span>
                    {new Date(updated_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      day: "numeric",
                      month: "long",
                    })}
                  </span>
                </div>
              </PotionInfoCard>
            </div>
          </div>
        </div>

        {/* Right Column */}
      </div>
    </main>
  );
}
