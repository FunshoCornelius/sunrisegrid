import Image from "next/image";
import Icon from "@/app/icon.png";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-3 text-2xl font-semibold",
        className
      )}
    >
      <span className="w-10 relative inline-block">
        <Image src={Icon} alt="Sunrise Grid Logo" className="w-full" />
      </span>
      <span>Sunrisegrid</span>
    </span>
  );
}
