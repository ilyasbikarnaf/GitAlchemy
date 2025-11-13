import { PotionType } from "@/types/github";
import {
  PotionHeader,
  PotionInfoCard,
  PotionStats,
} from "@/components/potions/PotionCommon";
import { CalendarIcon, CodeIcon, GithubIcon, Star } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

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

  const brewingDifficulty = (forks_count / (stargazers_count || 1)) * 100;

  const potency = Math.min(5, Math.max(1, Math.floor(stargazers_count / 5000)));

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-purple-200">{title}</h1>
        <p className="text-purple-300/70">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="md:col-span-1">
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
        <div className="md:col-span-2 space-y-6">
          <div
            className={`p-6 rounded-2xl border border-magic-purple/20 potion-${magicalType}`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold mb-4 text-transparent bg-linear-to-r from-magic-light-purple via-magic-purple to-magic-pink bg-clip-text">
                Respository Details
              </h2>
              <a
                href={`https://github.com/${owner.login}/${name}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-magic-pink hover:bg-magic-pink/80 transition-colors duration-300"
              >
                <GithubIcon className="h-4 w-4" /> View on Github
              </a>
            </div>
            <p className="text-foreground/80 mb-6">{description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <PotionInfoCard title="Organization">
                <div className="flex items-center gap-2">
                  <div className="relative overflow-hidden rounded-full ring-2 ring-purple-500/20 h-8 w-8">
                    <Image
                      src={owner.avatar_url}
                      fill
                      className="object-cover"
                      alt={owner.login}
                    />
                  </div>

                  <span>{owner.login}</span>
                </div>
              </PotionInfoCard>
              <PotionInfoCard title="Repository name">
                <span>{name}</span>
              </PotionInfoCard>

              <div className="mb-6 col-span-full">
                <PotionInfoCard title="Topics">
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2 ">
                      {topics.map((topic, idx) => (
                        <Badge
                          key={idx}
                          className="text-xs px-2 py-1 bg-magic-purple/15 text-white/80 hover:bg-magic-purple/25"
                        >
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </PotionInfoCard>
              </div>
            </div>
          </div>

          <div
            className={`p-6 rounded-2xl border border-magic-purple/20  potion-${magicalType}`}
          >
            <h3 className="text-xl font-semibold mb-4 text-transparent bg-linear-to-r from-magic-light-purple via-magic-purple to-magic-pink bg-clip-text">
              Magical Properties
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <PotionInfoCard title="Brewing Difficulty">
                <div className="flex items-center gap-2">
                  <div className="relative w-full h-2 bg-secondary/50 rounded-full overflow-hidden">
                    <div
                      className="absolute h-full bg-linear-to-r from-magic-purple to-magic-pink rounded-full"
                      style={{ width: `${brewingDifficulty}%` }}
                    ></div>
                  </div>

                  <span className="ml-2 text-sm">
                    {brewingDifficulty.toFixed(0)}%
                  </span>
                </div>
              </PotionInfoCard>
              <PotionInfoCard title="Potency">
                <div className="flex ">
                  {Array.from({ length: potency }).map((_, idx) => {
                    return (
                      <span key={idx} className="text-yellow-400">
                        <Star fill="currentColor" />
                      </span>
                    );
                  })}
                </div>
                {/* <span>{potency}</span> */}
              </PotionInfoCard>

              <div className="col-span-full text-sm">
                <PotionInfoCard title="Notes from the Alchemist">
                  <p className="italic">
                    &quot;This powerful brew contains the essence of open source
                    magic, harnessed from the contributions of developers
                    worldwide . Use it wisely to enhance your coding abilities
                    and bring your digital creations to life. &quot;
                  </p>
                </PotionInfoCard>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
