import { Card, CardHeader, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { formatNumber, getMagicalType } from "@/utils";
import { PackageIcon, StarIcon } from "lucide-react";
import { Badge } from "../ui/badge";
import { PotionType } from "@/types/github";
import Link from "next/link";

export default function PotionsCard({
  name,
  description,
  topics,
  owner: { login, avatar_url },
  magicalType,
  potionEffect,
  stargazers_count,
  forks_count,
  full_name,
}: PotionType) {
  return (
    <Link href={`/potion/${full_name.replace("/", "__")}`}>
      <Card
        className={`potion-card relative group h-full cursor-pointer transition-all duration-300 potion-${magicalType}`}
      >
        <div className="absolute right-4 top-4 z-10">
          {getMagicalType(magicalType)}
        </div>
        <CardHeader className="p-6 pb-0">
          <div className="flex items-center mb-2">
            <div className="w-10 h-10 rounded-full flex items-center justify-center mr-3 bg-secondary/50">
              <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-purple-500/20">
                <Image
                  src={avatar_url}
                  fill
                  alt={login}
                  className="object-cover"
                />
              </div>
            </div>

            <div className="">
              <h3 className="font-bold text-lg">{name}</h3>
              <p className="text-xs text-muted-foreground">{login}</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6 pt-3">
          <p className="text-sm text-foreground/70 mt-3 mb-4 line-clamp-1 h-15 overflow-hidden text-ellipsis">
            {description}
          </p>
          <div className="mb-4">
            <p className="text-sm flex items-center gap-1.5 mb-1 text-magic-light-purple">
              <span>✨</span> Effect: {potionEffect}
            </p>

            <div className="flex items-center justify-between text-xs text-muted-foregrounds">
              <div className="flex gap-1 items-center">
                <StarIcon className="w-3.5 h-3.5 text-yellow-400" />
                <span>{formatNumber(stargazers_count)}</span>
              </div>

              <div className="flex gap-1 items-center">
                <PackageIcon className="w-3.5 h-3.5 text-blue-400" />

                <span>{formatNumber(forks_count)}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {topics.map((topic, idx) => (
              <Badge
                key={idx}
                className="text-xs px-2 py-1 bg-magic-purple/15 text-white/80 hover:bg-magic-purple/25"
              >
                {topic}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
