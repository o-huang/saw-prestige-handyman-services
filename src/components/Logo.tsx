import { Hammer } from "lucide-react";
import { cn } from "@/lib/utils";

export const Logo = ({ light }: { light?: boolean }) => (
  <span className="flex items-center gap-3">
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
      <Hammer aria-hidden="true" className="h-6 w-6" />
    </span>
    <span
      className={cn(
        "flex flex-col font-heading leading-none",
        light ? "text-white" : "text-primary",
      )}
    >
      <span className="text-xl font-bold uppercase tracking-wide">
        Prestige
      </span>
      <span className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em]">
        Handyman Services
      </span>
    </span>
  </span>
);
