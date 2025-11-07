import { SparklesIcon } from "lucide-react";
import Link from "next/link";

export default function Navigation() {
  return (
    <header className="container mx-auto py-4 flex justify-between items-center">
      <Link href="/" className="flex gap-x-2 items-center">
        <SparklesIcon className="w-6 h-6 text-magic-purple" />
        <span className="font-bold text-xl text-magic-purple">Spirit shop</span>
      </Link>

      <Link
        href="/mystery-potion"
        className="px-2 py-4 rounded-lg bg-secondary text-foreground hover:bg-secondary/80 transition-colors"
      >
        Mystery Potion 🔥
      </Link>
    </header>
  );
}
