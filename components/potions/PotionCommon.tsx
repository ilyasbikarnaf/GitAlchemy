import { cn } from "@/lib/utils";
import { formatNumber } from "@/utils";
import { PackageIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import { ReactNode } from "react";

interface PotionHeaderProps {
  name: string;
  owner: { login: string; avatar_url: string };
  size?: "small" | "medium";
}

interface PotionInfoCardProps {
  title: string;
  children?: ReactNode;
}

interface PotionStatsProps {
  forks: number;
  stars: number;
  classNames?: string;
}

export function PotionHeader({
  name,
  owner: { login, avatar_url },
  size = "small",
}: PotionHeaderProps) {
  return (
    <div
      className={cn("flex items-center", size === "medium" ? " mb-6" : "mb-2")}
    >
      <div
        className={cn(
          "rounded-full flex items-center justify-center bg-secondary/50",
          size === "medium" ? "w-12 h-12 mr-4" : "w-10 h-10 mr-3"
        )}
      >
        <div
          className={cn(
            "relative rounded-full overflow-hidden ring-2 ring-purple-500/20",
            size === "medium" ? "w-12 h-12" : "w-10 h-10"
          )}
        >
          <Image src={avatar_url} fill alt={login} className="object-cover" />
        </div>
      </div>

      <div className="">
        <h3
          className={cn(
            "font-bold",
            size === "medium" ? "text-xl" : "text-base"
          )}
        >
          {name}
        </h3>
        <p className="text-muted-foreground text-sm">{login}</p>
      </div>
    </div>
  );
}

export function PotionInfoCard({ title, children }: PotionInfoCardProps) {
  return (
    <div className="p-4 rounded-lg bg-background/40 border border-magic-purple/10">
      <h4 className="text-sm font-medium text-magic-light-purple mb-2">
        {title}
      </h4>
      <p>{children}</p>
    </div>
  );
}

export function PotionStats({ stars, forks, classNames }: PotionStatsProps) {
  return (
    <div className={cn("flex justify-between", classNames)}>
      <div className="flex gap-1 items-center">
        <StarIcon className="w-3.5 h-3.5 text-yellow-400" />
        <span>{formatNumber(stars)}</span>
      </div>

      <div className="flex gap-1 items-center">
        <PackageIcon className="w-3.5 h-3.5 text-blue-400" />

        <span>{formatNumber(forks)}</span>
      </div>
    </div>
  );
}
