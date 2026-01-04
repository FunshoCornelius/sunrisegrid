import Image from "next/image";
import Icon from "@/app/icon.png";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  isLight?: boolean;
}

export function Logo({ className, isLight = false }: LogoProps) {
  return (
    <span
      className={cn(
        "flex items-center gap-3 text-2xl font-semibold transition-colors duration-300",
        className,
      )}
    >
      <span className="w-10 relative inline-block">
        <Image src={Icon} alt="Sunrise Grid Logo" className="w-full" />
      </span>
      <span
        className={cn(
          "transition-colors duration-300",
          isLight ? "text-white" : "text-foreground",
        )}
      >
        Sunrisegrid
      </span>
    </span>
  );
}
